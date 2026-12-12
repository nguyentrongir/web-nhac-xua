import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMusic } from "@/lib/catalog";
import { getArtist, songsByArtist } from "@/lib/music";
import { SupabaseSetup } from "@/components/supabase-setup";
import { SongTable } from "@/components/song-table";
import { Box, Cover, Crumb } from "@/components/ui";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loaded = await getMusic();
  const artist = loaded.ok ? getArtist(loaded.music, slug) : undefined;
  return { title: artist?.name ?? "Ca sĩ" };
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const loaded = await getMusic();
  if (!loaded.ok) {
    return (
      <Box title="Ca sĩ">
        <SupabaseSetup error={loaded.error} />
      </Box>
    );
  }
  const artist = getArtist(loaded.music, slug);
  if (!artist) notFound();
  const songs = songsByArtist(loaded.music, slug);
  const ownAlbums = loaded.music.albums.filter(
    (album) => album.artistSlug === slug,
  );

  return (
    <Box title="Thông tin ca sĩ">
      <Crumb
        items={[{ href: "/ca-si", label: "Ca sĩ" }, { label: artist.name }]}
      />
      <div className="album-head">
        <Cover hue={slug.length * 37} title={artist.name} size={96} />
        <div>
          <h1>{artist.name}</h1>
          <p>{artist.bio}</p>
        </div>
      </div>
      {ownAlbums.length ? (
        <p>
          Album:{" "}
          {ownAlbums.map((album, index) => (
            <span key={album.slug}>
              {index ? ", " : null}
              <Link href={`/album/${album.slug}`}>{album.title}</Link>
            </span>
          ))}
        </p>
      ) : null}
      <SongTable songs={songs} />
    </Box>
  );
}
