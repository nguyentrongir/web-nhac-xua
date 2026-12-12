import { cache } from "react";
import { getSupabase } from "./supabase";
import {
  emptyMusic,
  type Artist,
  type Genre,
  type Music,
  type Playlist,
  type SongRow,
} from "./music";

export type MusicLoad =
  | { ok: true; music: Music }
  | { ok: false; configured: boolean; error: string | null };

type ArtistRef = { slug: string; name: string };
type SlugRef = { slug: string };

function one<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

export const getMusic = cache(async (): Promise<MusicLoad> => {
  const db = getSupabase();
  if (!db) return { ok: false, configured: false, error: null };

  const [genres, artists, albums, playlists, songs, links] = await Promise.all([
    db.from("genres").select("slug, name, position").order("position"),
    db
      .from("artists")
      .select("slug, name, bio, featured")
      .order("name"),
    db
      .from("albums")
      .select("slug, title, year, hue, artists ( slug )")
      .order("year", { ascending: false }),
    db
      .from("playlists")
      .select("slug, title, blurb, hue, position")
      .order("position"),
    db.from("songs").select(
      "slug, title, year, duration, plays, file, track_no, artists ( slug, name ), albums ( slug ), genres ( slug )",
    ),
    db
      .from("playlist_songs")
      .select("position, playlists ( slug ), songs ( slug )")
      .order("position"),
  ]);

  const failed = [genres, artists, albums, playlists, songs, links].find(
    (result) => result.error,
  );
  if (failed?.error) {
    return { ok: false, configured: true, error: failed.error.message };
  }

  const songRows = (songs.data ?? []) as {
    slug: string;
    title: string;
    year: number;
    duration: number;
    plays: number;
    file: string | null;
    track_no: number;
    artists: ArtistRef | ArtistRef[] | null;
    albums: SlugRef | SlugRef[] | null;
    genres: SlugRef | SlugRef[] | null;
  }[];

  const musicSongs: SongRow[] = songRows.map((row) => {
    const artist = one(row.artists);
    const album = one(row.albums);
    const genre = one(row.genres);
    return {
      slug: row.slug,
      title: row.title,
      artistSlug: artist?.slug ?? "",
      artistName: artist?.name ?? "Không rõ",
      albumSlug: album?.slug ?? "",
      genreSlug: genre?.slug ?? "",
      year: row.year,
      duration: row.duration,
      plays: row.plays,
      file: row.file ?? undefined,
    };
  });

  const tracks = new Map<string, { slug: string; track: number }[]>();
  for (const row of songRows) {
    const album = one(row.albums);
    if (!album) continue;
    const list = tracks.get(album.slug) ?? [];
    list.push({ slug: row.slug, track: row.track_no });
    tracks.set(album.slug, list);
  }

  const linkRows = (links.data ?? []) as {
    position: number;
    playlists: SlugRef | SlugRef[] | null;
    songs: SlugRef | SlugRef[] | null;
  }[];
  const playlistTracks = new Map<string, { slug: string; position: number }[]>();
  for (const row of linkRows) {
    const playlist = one(row.playlists);
    const song = one(row.songs);
    if (!playlist || !song) continue;
    const list = playlistTracks.get(playlist.slug) ?? [];
    list.push({ slug: song.slug, position: row.position });
    playlistTracks.set(playlist.slug, list);
  }

  const music: Music = {
    genres: ((genres.data ?? []) as Genre[]).map(({ slug, name }) => ({
      slug,
      name,
    })),
    artists: (artists.data ?? []) as Artist[],
    albums: (
      (albums.data ?? []) as {
        slug: string;
        title: string;
        year: number;
        hue: number;
        artists: SlugRef | SlugRef[] | null;
      }[]
    ).map((album) => ({
      slug: album.slug,
      title: album.title,
      year: album.year,
      hue: album.hue,
      artistSlug: one(album.artists)?.slug ?? "",
      songSlugs: (tracks.get(album.slug) ?? [])
        .sort((a, b) => a.track - b.track)
        .map((item) => item.slug),
    })),
    playlists: (
      (playlists.data ?? []) as (Playlist & { position: number })[]
    ).map((playlist) => ({
      slug: playlist.slug,
      title: playlist.title,
      blurb: playlist.blurb,
      hue: playlist.hue,
      songSlugs: (playlistTracks.get(playlist.slug) ?? [])
        .sort((a, b) => a.position - b.position)
        .map((item) => item.slug),
    })),
    songs: musicSongs,
  };

  return { ok: true, music };
});

export { emptyMusic };
