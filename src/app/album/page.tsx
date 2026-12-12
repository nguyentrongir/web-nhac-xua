import type { Metadata } from "next";
import Link from "next/link";
import { getMusic } from "@/lib/catalog";
import { getArtist } from "@/lib/music";
import { SupabaseSetup } from "@/components/supabase-setup";
import { Box, Cover, Crumb } from "@/components/ui";

export const metadata: Metadata = { title: "Album" };

export default async function AlbumListPage() {
  const loaded = await getMusic();
  const list = loaded.ok
    ? [...loaded.music.albums].sort((a, b) => b.year - a.year)
    : [];

  return (
    <Box title="Album">
      <Crumb items={[{ label: "Album" }]} />
      {!loaded.ok ? (
        <SupabaseSetup error={loaded.error} />
      ) : (
        <div className="album-grid">
          {list.map((album) => {
            const artist = getArtist(loaded.music, album.artistSlug);
            return (
              <Link
                key={album.slug}
                href={`/album/${album.slug}`}
                className="album-card"
              >
                <Cover hue={album.hue} title={album.title} size={100} />
                <b>{album.title}</b>
                <small>
                  {artist?.name} · {album.year}
                </small>
              </Link>
            );
          })}
        </div>
      )}
    </Box>
  );
}
