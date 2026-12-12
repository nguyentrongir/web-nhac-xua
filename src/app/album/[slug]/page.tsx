import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMusic } from "@/lib/catalog";
import { albumSongs, getAlbum, getArtist } from "@/lib/music";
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
  const album = loaded.ok ? getAlbum(loaded.music, slug) : undefined;
  return { title: album?.title ?? "Album" };
}

export default async function AlbumPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const loaded = await getMusic();
  if (!loaded.ok) {
    return (
      <Box title="Album">
        <SupabaseSetup error={loaded.error} />
      </Box>
    );
  }
  const album = getAlbum(loaded.music, slug);
  if (!album) notFound();
  const artist = getArtist(loaded.music, album.artistSlug);
  const songs = albumSongs(loaded.music, album);

  return (
    <Box title="Chi tiết album">
      <Crumb
        items={[
          { href: "/album", label: "Album" },
          { label: album.title },
        ]}
      />
      <div className="album-head">
        <Cover hue={album.hue} title={album.title} size={120} />
        <div>
          <h1>{album.title}</h1>
          <p>
            Ca sĩ:{" "}
            {artist ? (
              <Link href={`/ca-si/${artist.slug}`}>{artist.name}</Link>
            ) : (
              "Nhiều ca sĩ"
            )}
            {" · "}
            Năm: {album.year} · {songs.length} bài
          </p>
          <PlayAll songs={songs} label="► Nghe album" />
        </div>
      </div>
      <SongTable songs={songs} />
    </Box>
  );
}
