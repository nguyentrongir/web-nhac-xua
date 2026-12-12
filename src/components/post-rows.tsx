import Link from "next/link";
import { formatPlays } from "@/lib/format";
import { postPath, slugify, type Post } from "@/lib/posts";

export function PostRows({
  posts,
  ranked = false,
}: {
  posts: Post[];
  ranked?: boolean;
}) {
  if (!posts.length) return <p className="empty">Mục này chưa có bài.</p>;

  return (
    <table className="songs">
      <thead>
        <tr>
          {ranked ? <th className="c-rank">#</th> : null}
          <th>Bài hát</th>
          <th>Ca sĩ</th>
          <th>Thể loại</th>
          <th className="c-num">Nghe</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((post, index) => (
          <tr key={post.id}>
            {ranked ? (
              <td className={index < 3 ? `rank r${index + 1}` : "rank"}>
                {index + 1}
              </td>
            ) : null}
            <td className="title">
              <Link href={postPath(post)}>{post.title}</Link>
            </td>
            <td className="artist">
              {post.artist ? (
                <Link href={`/ca-si/${slugify(post.artist)}`}>{post.artist}</Link>
              ) : (
                "Chưa rõ"
              )}
            </td>
            <td>
              {post.genre ? (
                <Link href={`/the-loai/${slugify(post.genre)}`}>{post.genre}</Link>
              ) : (
                "—"
              )}
            </td>
            <td className="num">{formatPlays(post.plays)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
