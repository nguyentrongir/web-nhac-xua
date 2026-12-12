"use client";

import { useState } from "react";
import Link from "next/link";
import { bumpPlay } from "@/lib/plays";
import { postPath, slugify, type Post } from "@/lib/posts";
import { formatPlays } from "@/lib/format";
import { YoutubePlayer } from "./youtube-player";

export function PostBoard({ posts }: { posts: Post[] }) {
  const [index, setIndex] = useState(0);
  const current = posts[index];

  if (!current) {
    return (
      <p className="empty">
        Chưa có bài. Thêm một dòng trong bảng `posts`, dán link YouTube vào
        `youtube_url`.
      </p>
    );
  }

  return (
    <>
      <h1 className="post-title">{current.title}</h1>
      <YoutubePlayer
        key={current.id}
        url={current.youtube_url}
        title={current.title}
        autoplay
      />
      <table className="songs">
        <thead>
          <tr>
            <th className="c-play" />
            <th>Bài hát</th>
            <th>Ca sĩ</th>
            <th>Thể loại</th>
            <th className="c-num">Nghe</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post, row) => (
            <tr key={post.id} className={row === index ? "on" : undefined}>
              <td>
                <button
                  type="button"
                  className="play"
                  aria-label="Nghe"
                  onClick={() => {
                    setIndex(row);
                    void bumpPlay(post.slug);
                  }}
                >
                  ►
                </button>
              </td>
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
    </>
  );
}
