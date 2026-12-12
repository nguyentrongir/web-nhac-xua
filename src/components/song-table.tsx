"use client";

import Link from "next/link";
import type { SongRow } from "@/lib/music";
import { formatPlays, formatTime } from "@/lib/format";
import { usePlayer } from "./player-context";

export function SongTable({
  songs,
  ranked = false,
}: {
  songs: SongRow[];
  ranked?: boolean;
}) {
  const { current, playing, playList, toggle } = usePlayer();

  if (!songs.length) {
    return <p className="empty">Mục này chưa có bài hát.</p>;
  }

  return (
    <table className="songs">
      <thead>
        <tr>
          <th className="c-play" />
          {ranked ? <th className="c-rank">#</th> : null}
          <th>Bài hát</th>
          <th>Ca sĩ</th>
          <th className="c-num">Nghe</th>
          <th className="c-time">TG</th>
        </tr>
      </thead>
      <tbody>
        {songs.map((song, index) => {
          const on = current?.slug === song.slug;
          return (
            <tr key={song.slug} className={on ? "on" : undefined}>
              <td>
                <button
                  type="button"
                  className="play"
                  aria-label={on && playing ? "Tạm dừng" : "Nghe"}
                  onClick={() => {
                    if (on) toggle();
                    else playList(songs, index);
                  }}
                >
                  {on && playing ? "||" : "►"}
                </button>
              </td>
              {ranked ? (
                <td className={index < 3 ? `rank r${index + 1}` : "rank"}>
                  {index + 1}
                </td>
              ) : null}
              <td className="title">
                <Link href={`/bai-hat/${song.slug}`}>{song.title}</Link>
                {index === 0 && ranked ? <em className="hot">HOT</em> : null}
              </td>
              <td className="artist">
                <Link href={`/ca-si/${song.artistSlug}`}>{song.artistName}</Link>
              </td>
              <td className="num">{formatPlays(song.plays)}</td>
              <td className="num">{formatTime(song.duration)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function PlayAll({
  songs,
  label,
}: {
  songs: SongRow[];
  label: string;
}) {
  const { playList } = usePlayer();
  return (
    <button
      type="button"
      className="pbtn"
      onClick={() => playList(songs, 0)}
    >
      {label}
    </button>
  );
}
