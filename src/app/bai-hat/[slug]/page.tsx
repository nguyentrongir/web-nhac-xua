import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMusic } from "@/lib/catalog";
import {
  getAlbum,
  getGenre,
  getSong,
  playlistsOf,
  songsByArtist,
} from "@/lib/music";
import { formatPlays, formatTime } from "@/lib/format";
import { SupabaseSetup } from "@/components/supabase-setup";
import { PlayAll, SongTable } from "@/components/song-table";
import { Box, Crumb } from "@/components/ui";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loaded = await getMusic();
  const song = loaded.ok ? getSong(loaded.music, slug) : undefined;
  return {
    title: song ? `${song.title} - ${song.artistName}` : "Bài hát",
  };
}

export default async function SongPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const loaded = await getMusic();
  if (!loaded.ok) {
    return (
      <Box title="Nghe bài hát">
        <SupabaseSetup error={loaded.error} />
      </Box>
    );
  }
  const song = getSong(loaded.music, slug);
  if (!song) notFound();
  const album = getAlbum(loaded.music, song.albumSlug);
  const genre = getGenre(loaded.music, song.genreSlug);
  const lists = playlistsOf(loaded.music, song.slug);
  const related = songsByArtist(loaded.music, song.artistSlug).filter(
    (item) => item.slug !== song.slug,
  );

  return (
    <>
      <Box title="Nghe bài hát">
        <Crumb items={[{ label: song.title }]} />
        <div className="song-page">
          <h1>{song.title}</h1>
          <p>
            Ca sĩ: <Link href={`/ca-si/${song.artistSlug}`}>{song.artistName}</Link>
          </p>
          <p className="meta">
            {album ? (
              <>
                Album: <Link href={`/album/${album.slug}`}>{album.title}</Link>
                {" · "}
              </>
            ) : null}
            {genre ? (
              <>
                Thể loại:{" "}
                <Link href={`/the-loai/${genre.slug}`}>{genre.name}</Link>
                {" · "}
              </>
            ) : null}
            {formatTime(song.duration)} · {formatPlays(song.plays)} lượt nghe
          </p>
          {lists.length ? (
            <p>
              Playlist:{" "}
              {lists.map((playlist, index) => (
                <span key={playlist.slug}>
                  {index ? " · " : null}
                  <Link href={`/playlist/${playlist.slug}`}>{playlist.title}</Link>
                </span>
              ))}
            </p>
          ) : null}
          <PlayAll songs={[song, ...related]} label="► Nghe bài này" />
          <div className="lyric">
            Lời bài hát chưa được đăng. Trang này chỉ dựng giao diện, không lưu
            lời bài hát có bản quyền.
          </div>
        </div>
      </Box>
      {related.length ? (
        <Box title={`Bài khác của ${song.artistName}`}>
          <SongTable songs={related} />
        </Box>
      ) : null}
    </>
  );
}
