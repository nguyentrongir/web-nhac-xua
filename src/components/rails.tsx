"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { topNav } from "@/lib/music";
import { formatPlays } from "@/lib/format";
import {
  postPath,
  topPosts,
  type NamedCount,
  type Post,
} from "@/lib/posts";

function onPath(path: string, href: string, exact?: boolean) {
  if (exact || href === "/") return path === href;
  return path === href || path.startsWith(`${href}/`);
}

export function TopNav() {
  const path = usePathname();
  return (
    <nav className="topnav">
      {topNav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={onPath(path, item.href, item.exact) ? "on" : undefined}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function LeftRail({
  genres,
  artists,
}: {
  genres: NamedCount[];
  artists: NamedCount[];
}) {
  const path = usePathname();

  return (
    <>
      <section className="box">
        <h2 className="box-title">
          <span>Danh mục</span>
        </h2>
        <ul className="menu">
          {topNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={onPath(path, item.href, item.exact) ? "on" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="box">
        <h2 className="box-title">
          <span>Thể loại</span>
          <span className="box-extra">
            <Link href="/the-loai">Tất cả</Link>
          </span>
        </h2>
        <ul className="menu">
          {genres.length ? (
            genres.map((genre) => (
              <li key={genre.slug}>
                <Link
                  href={`/the-loai/${genre.slug}`}
                  className={path === `/the-loai/${genre.slug}` ? "on" : undefined}
                >
                  {genre.name}
                </Link>
              </li>
            ))
          ) : (
            <li>
              <span className="muted">Chưa có thể loại</span>
            </li>
          )}
        </ul>
      </section>

      <section className="box">
        <h2 className="box-title">
          <span>Ca sĩ</span>
          <span className="box-extra">
            <Link href="/ca-si">Tất cả</Link>
          </span>
        </h2>
        <ul className="menu">
          {artists.map((artist) => (
            <li key={artist.slug}>
              <Link href={`/ca-si/${artist.slug}`}>{artist.name}</Link>
            </li>
          ))}
          {!artists.length ? (
            <li>
              <span className="muted">Chưa có ca sĩ</span>
            </li>
          ) : null}
        </ul>
      </section>

      <section className="box">
        <h2 className="box-title">
          <span>Thống kê</span>
        </h2>
        <div className="box-body stats">
          <div>
            Đang online: <b>86</b>
          </div>
          <div>
            Thành viên: <b>12.408</b>
          </div>
          <div className="counter" title="Lượt truy cập">
            1582441
          </div>
        </div>
      </section>

      <section className="box">
        <h2 className="box-title">
          <span>Quảng cáo</span>
        </h2>
        <div className="box-body">
          <div className="ad">
            Banner 160×200
            <small>Liên hệ đặt quảng cáo</small>
          </div>
        </div>
      </section>
    </>
  );
}

export function RightRail({ posts }: { posts: Post[] }) {
  const top = topPosts(posts, 10);

  return (
    <section className="box">
      <h2 className="box-title">
        <span>Nghe nhiều nhất</span>
        <span className="box-extra">
          <Link href="/bxh">BXH</Link>
        </span>
      </h2>
      {top.length ? (
        <ol className="toplist">
          {top.map((post, index) => (
            <li key={post.id}>
              <Link href={postPath(post)}>
                <span className={index < 3 ? `rank r${index + 1}` : "rank"}>
                  {index + 1}
                </span>
                <span className="toplist-text">
                  <b>{post.title}</b>
                  <small>
                    {post.artist || "Chưa rõ"} · {formatPlays(post.plays)}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <p className="empty">Chưa có bài trong bảng posts.</p>
      )}
    </section>
  );
}
