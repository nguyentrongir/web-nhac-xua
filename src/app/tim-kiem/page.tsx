import type { Metadata } from "next";
import { getMusic } from "@/lib/catalog";
import { searchSongs } from "@/lib/music";
import { SupabaseSetup } from "@/components/supabase-setup";
import { SongTable } from "@/components/song-table";
import { Box, Crumb } from "@/components/ui";

export const metadata: Metadata = { title: "Tìm kiếm" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    genre?: string;
    artist?: string;
    playlist?: string;
  }>;
}) {
  const { q = "", genre = "", artist = "", playlist = "" } = await searchParams;
  const loaded = await getMusic();
  const query = q.trim();
  const active = Boolean(query || genre || artist || playlist);
  const music = loaded.ok ? loaded.music : null;
  const songs =
    music && active ? searchSongs(music, query, { genre, artist, playlist }) : [];
  const bits = music
    ? [
        query ? `Từ khóa: “${query}”` : "",
        music.genres.find((item) => item.slug === genre)?.name,
        music.artists.find((item) => item.slug === artist)?.name,
        music.playlists.find((item) => item.slug === playlist)?.title,
      ].filter(Boolean)
    : [];

  return (
    <Box title="Kết quả tìm kiếm">
      <Crumb items={[{ label: "Tìm kiếm" }]} />
      {!music ? (
        <SupabaseSetup error={loaded.ok ? null : loaded.error} />
      ) : (
        <>
          <form className="filters" action="/tim-kiem" method="get">
            <select name="genre" aria-label="Thể loại" defaultValue={genre}>
              <option value="">Mọi thể loại</option>
              {music.genres.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
            <select name="artist" aria-label="Ca sĩ" defaultValue={artist}>
              <option value="">Mọi ca sĩ</option>
              {[...music.artists]
                .sort((a, b) => a.name.localeCompare(b.name, "vi"))
                .map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
            </select>
            <select name="playlist" aria-label="Playlist" defaultValue={playlist}>
              <option value="">Mọi playlist</option>
              {music.playlists.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
            <input
              name="q"
              defaultValue={query}
              placeholder="Tên bài hát..."
              aria-label="Từ khóa"
            />
            <button type="submit">Lọc</button>
          </form>
          {!active ? (
            <p className="empty">
              Chọn thể loại, ca sĩ, playlist, hoặc gõ tên bài.
            </p>
          ) : (
            <>
              <p className="empty">
                {bits.join(" · ") || "Tất cả bài"} · {songs.length} bài
              </p>
              <SongTable songs={songs} />
            </>
          )}
        </>
      )}
    </Box>
  );
}
