import { cache } from "react";
import { getSupabase } from "./supabase";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string | null;
  youtube_url: string;
  published_at: string;
  artist: string;
  genre: string;
  plays: number;
};

type PostRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string | null;
  youtube_url: string;
  published_at: string;
  artist?: string | null;
  genre?: string | null;
  plays?: number | null;
};

const baseColumns = "id, slug, title, excerpt, body, youtube_url, published_at";
const extraColumns = `${baseColumns}, artist, genre, plays`;

export type PostResult<T> = {
  configured: boolean;
  data: T;
  error: string | null;
};

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const oembed = cache(async (url: string) => {
  const endpoint = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`;
  const res = await fetch(endpoint, { next: { revalidate: 86400 } });
  if (!res.ok) return null;
  return (await res.json()) as { title?: string; author_name?: string };
});

function inferGenre(title: string, author: string): string {
  const blob = `${title} ${author}`;
  if (/thánh ca|thanh ca|linh mục|\blm\.|graceful sounds/i.test(blob)) {
    return "Thánh ca";
  }
  return "";
}

async function normalize(row: PostRow): Promise<Post> {
  let artist = row.artist?.trim() ?? "";
  let genre = row.genre?.trim() ?? "";
  if (!artist || !genre) {
    const meta = await oembed(row.youtube_url);
    const videoTitle = meta?.title ?? "";
    const channel = meta?.author_name?.trim() ?? "";
    if (!artist) artist = channel;
    if (!genre) genre = inferGenre(`${row.title} ${videoTitle}`, channel);
  }
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body,
    youtube_url: row.youtube_url,
    published_at: row.published_at,
    artist,
    genre,
    plays: row.plays ?? 0,
  };
}

async function queryPosts(filterSlug?: string): Promise<PostResult<PostRow[]>> {
  const db = getSupabase();
  if (!db) return { configured: false, data: [], error: null };

  const run = (columns: string) => {
    let query = db
      .from("posts")
      .select(columns)
      .not("published_at", "is", null)
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false });
    if (filterSlug) query = query.eq("slug", filterSlug);
    return query;
  };

  const extra = await run(extraColumns);
  if (!extra.error) {
    return { configured: true, data: (extra.data ?? []) as PostRow[], error: null };
  }
  const plain = await run(baseColumns);
  if (plain.error) {
    return { configured: true, data: [], error: plain.error.message };
  }
  return { configured: true, data: (plain.data ?? []) as PostRow[], error: null };
}

export const listPosts = cache(async (): Promise<PostResult<Post[]>> => {
  const loaded = await queryPosts();
  if (!loaded.configured || loaded.error) {
    return { configured: loaded.configured, data: [], error: loaded.error };
  }
  const data = await Promise.all(loaded.data.map((row) => normalize(row)));
  return { configured: true, data, error: null };
});

export function postPath(post: Pick<Post, "id" | "slug">): string {
  const slug = post.slug.trim();
  return `/bai-viet/${encodeURIComponent(slug || post.id)}`;
}

export function topPosts(posts: Post[], limit = 10): Post[] {
  return [...posts]
    .sort(
      (a, b) =>
        b.plays - a.plays || b.published_at.localeCompare(a.published_at),
    )
    .slice(0, limit);
}

export type NamedCount = { slug: string; name: string; count: number };

function groupBy(posts: Post[], pick: (post: Post) => string): NamedCount[] {
  const map = new Map<string, NamedCount>();
  for (const post of posts) {
    const name = pick(post).trim();
    if (!name) continue;
    const slug = slugify(name);
    const current = map.get(slug) ?? { slug, name, count: 0 };
    current.count += 1;
    map.set(slug, current);
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, "vi"));
}

export function postArtists(posts: Post[]): NamedCount[] {
  return groupBy(posts, (post) => post.artist);
}

export function postGenres(posts: Post[]): NamedCount[] {
  return groupBy(posts, (post) => post.genre);
}

export function postsByArtist(posts: Post[], slug: string): Post[] {
  return posts.filter((post) => slugify(post.artist) === slug);
}

export function postsByGenre(posts: Post[], slug: string): Post[] {
  return posts.filter((post) => slugify(post.genre) === slug);
}

export async function getPost(slug: string): Promise<PostResult<Post | null>> {
  const loaded = await queryPosts(slug);
  if (!loaded.configured || loaded.error) {
    return { configured: loaded.configured, data: null, error: loaded.error };
  }
  const row = loaded.data[0];
  if (row) return { configured: true, data: await normalize(row), error: null };

  const uuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuid.test(slug)) return { configured: true, data: null, error: null };

  const db = getSupabase();
  if (!db) return { configured: false, data: null, error: null };
  const byId = await db.from("posts").select(baseColumns).eq("id", slug).maybeSingle();
  if (byId.error) return { configured: true, data: null, error: byId.error.message };
  if (!byId.data) return { configured: true, data: null, error: null };
  return {
    configured: true,
    data: await normalize(byId.data as PostRow),
    error: null,
  };
}
