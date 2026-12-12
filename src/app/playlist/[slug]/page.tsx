import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMusic } from "@/lib/catalog";
import { getPlaylist, playlistSongs } from "@/lib/music";
import { SupabaseSetup } from "@/components/supabase-setup";
import { PlayAll, SongTable } from "@/components/song-table";
import { Box, Cover, Crumb } from "@/components/ui";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loaded = await getMusic();
  const playlist = loaded.ok ? getPlaylist(loaded.music, slug) : undefined;
  return { title: playlist?.title ?? "Playlist" };
}

export default async function PlaylistPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const loaded = await getMusic();
  if (!loaded.ok) {
    return (
      <Box title="Playlist">
        <SupabaseSetup error={loaded.error} />
      </Box>
    );
  }
  const playlist = getPlaylist(loaded.music, slug);
  if (!playlist) notFound();
  const songs = playlistSongs(loaded.music, playlist);

  return (
    <Box title="Chi tiết playlist">
      <Crumb
        items={[
          { href: "/playlist", label: "Playlist" },
          { label: playlist.title },
        ]}
      />
      <div className="album-head">
        <Cover hue={playlist.hue} title={playlist.title} size={120} />
        <div>
          <h1>{playlist.title}</h1>
          <p>
            {playlist.blurb} · {songs.length} bài
          </p>
          <PlayAll songs={songs} label="► Nghe playlist" />
        </div>
      </div>
      <SongTable songs={songs} />
    </Box>
  );
}
