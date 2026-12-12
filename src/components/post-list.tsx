import Link from "next/link";
import { postPath, type Post } from "@/lib/posts";
import { youtubeId, youtubeThumb } from "@/lib/youtube";

export function PostList({ posts, skipSlug }: { posts: Post[]; skipSlug?: string }) {
  const items = skipSlug ? posts.filter((post) => post.slug !== skipSlug) : posts;
  if (!items.length) return null;

  return (
    <ul className="post-list">
      {items.map((post) => {
        const id = youtubeId(post.youtube_url);
        return (
          <li key={post.id}>
            <Link href={postPath(post)}>
              {id ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={youtubeThumb(id)} alt="" width={88} height={66} />
              ) : (
                <span className="post-thumb" />
              )}
              <span>
                <b>{post.title}</b>
                {post.excerpt ? <small>{post.excerpt}</small> : null}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
