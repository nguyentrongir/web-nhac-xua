import { Suspense } from "react";
import Link from "next/link";
import { listPosts, postArtists, postGenres, topPosts } from "@/lib/posts";
import { topNav } from "@/lib/music";
import { getTheme } from "@/lib/theme";
import { themeNotice } from "./season";
import { LeftRail, RightRail, TopNav } from "./rails";
import { PlayerBox } from "./player-box";

function MenuFallback({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string }[];
}) {
  return (
    <section className="box">
      <h2 className="box-title">
        <span>{title}</span>
      </h2>
      <ul className="menu">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TopNavFallback() {
  return (
    <nav className="topnav">
      {topNav.map((item) => (
        <Link key={item.href} href={item.href}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export async function SiteFrame({ children }: { children: React.ReactNode }) {
  const { data: posts } = await listPosts();
  const genres = postGenres(posts);
  const artists = postArtists(posts);
  const lead = topPosts(posts, 1)[0]?.title;
  const notice = themeNotice(getTheme());

  return (
    <div className="wrap">
      <header className="head">
        <div className="brand">
          <Link href="/" className="logo">
            Nhạc<span>Xưa</span>
          </Link>
          <div className="tagline">Nghe nhạc online · giao diện những năm 2000</div>
        </div>
        <form className="search" action="/tim-kiem" method="get">
          <select name="genre" aria-label="Thể loại" defaultValue="">
            <option value="">Tất cả</option>
            {genres.map((genre) => (
              <option key={genre.slug} value={genre.slug}>
                {genre.name}
              </option>
            ))}
          </select>
          <input
            name="q"
            placeholder="Tên bài hát, ca sĩ..."
            aria-label="Từ khóa"
          />
          <button type="submit">Tìm</button>
        </form>
        <div className="head-links">
          <Link href="/dang-nhap">Đăng nhập</Link>
          {" | "}
          <Link href="/dang-nhap?tab=dang-ky">Đăng ký</Link>
        </div>
      </header>
      <Suspense fallback={<TopNavFallback />}>
        <TopNav />
      </Suspense>
      <div className="ticker">
        <span>Thông báo:</span>{" "}
        {notice ? `${notice} ` : "Chào mừng bạn đến với Nhạc Xưa. "}
        Bài mới:{" "}
        {lead ?? "đang cập nhật"}.
        Bài hát lấy từ bảng posts trên Supabase.
      </div>
      <div className="cols">
        <aside className="col-left">
          <Suspense
            fallback={
              <>
                <MenuFallback title="Danh mục" items={topNav} />
                <MenuFallback
                  title="Thể loại"
                  items={genres.map((genre) => ({
                    href: `/the-loai/${genre.slug}`,
                    label: genre.name,
                  }))}
                />
              </>
            }
          >
            <LeftRail genres={genres} artists={artists} />
          </Suspense>
        </aside>
        <main className="col-main">
          <PlayerBox />
          {children}
        </main>
        <aside className="col-right">
          <RightRail posts={posts} />
        </aside>
      </div>
      <footer className="foot">
        <div>
          <Link href="/">Trang chủ</Link>
          {" · "}
          <Link href="/bxh">Bảng xếp hạng</Link>
          {" · "}
          <Link href="/the-loai">Thể loại</Link>
          {" · "}
          <Link href="/album">Album</Link>
          {" · "}
          <Link href="/ca-si">Ca sĩ</Link>
          {" · "}
          <Link href="/playlist">Playlist</Link>
          {" · "}
          <Link href="/dang-nhap">Đăng nhập</Link>
        </div>
        <p>
          Nhạc Xưa dựng giao diện web nghe nhạc Việt Nam thập niên 2000.
          Bài hát mới lấy từ bảng posts. Không lưu lời bài hát, không đính file
          MP3.
        </p>
      </footer>
    </div>
  );
}
