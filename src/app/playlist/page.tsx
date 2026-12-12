import type { Metadata } from "next";
import Link from "next/link";
import { getMusic } from "@/lib/catalog";
import { SupabaseSetup } from "@/components/supabase-setup";
import { Box, Cover, Crumb } from "@/components/ui";

export const metadata: Metadata = { title: "Playlist" };

export default async function PlaylistListPage() {
  const loaded = await getMusic();

  return (
    <Box title="Playlist">
      <Crumb items={[{ label: "Playlist" }]} />
      {!loaded.ok ? (
        <SupabaseSetup error={loaded.error} />
      ) : (
        <div className="album-grid">
          {loaded.music.playlists.map((playlist) => (
            <Link
              key={playlist.slug}
              href={`/playlist/${playlist.slug}`}
              className="album-card"
            >
              <Cover hue={playlist.hue} title={playlist.title} size={100} />
              <b>{playlist.title}</b>
              <small>{playlist.songSlugs.length} bài</small>
            </Link>
          ))}
        </div>
      )}
    </Box>
  );
}
