"use client";

import Link from "next/link";
import { formatTime } from "@/lib/format";
import { usePlayer } from "./player-context";

export function PlayerBox() {
  const { current, playing, elapsed, demo, toggle, next, prev, seek } =
    usePlayer();
  const duration = current?.duration ?? 0;
  const ratio = duration ? Math.min(1, elapsed / duration) : 0;

  return (
    <section className="player">
      <div className="player-cap">Player nghe nhạc</div>
      <div className="lcd">
        <div className="lcd-line">
          {current
            ? `${playing ? "►" : "❚❚"}  ${current.title} — ${current.artistName}`
            : "Dừng  —  Chọn một bài hát trong danh sách"}
        </div>
        <div className="lcd-time">
          {formatTime(current ? elapsed : 0)} / {formatTime(duration)}
        </div>
      </div>
      <div
        className="seek"
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          seek((event.clientX - rect.left) / rect.width);
        }}
      >
        <div className="seek-fill" style={{ width: `${ratio * 100}%` }} />
      </div>
      <div className="player-row">
        <button type="button" className="pbtn" onClick={prev}>
          |&lt; Trước
        </button>
        <button type="button" className="pbtn pbtn-main" onClick={toggle}>
          {playing ? "|| Dừng" : "► Nghe"}
        </button>
        <button type="button" className="pbtn" onClick={next}>
          Sau &gt;|
        </button>
        {current ? (
          <Link className="player-link" href={`/bai-hat/${current.slug}`}>
            Lời bài hát
          </Link>
        ) : null}
        <span className="player-note">
          {current && demo
            ? "Demo giao diện — chưa gắn file MP3"
            : "Kéo thanh để tua"}
        </span>
      </div>
    </section>
  );
}
