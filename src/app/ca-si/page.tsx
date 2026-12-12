import type { Metadata } from "next";
import Link from "next/link";
import { getMusic } from "@/lib/catalog";
import { songsByArtist } from "@/lib/music";
import { SupabaseSetup } from "@/components/supabase-setup";
import { Box, Crumb } from "@/components/ui";

export const metadata: Metadata = { title: "Ca sĩ" };

export default async function ArtistListPage() {
  const loaded = await getMusic();
  const list = loaded.ok
    ? [...loaded.music.artists].sort((a, b) => a.name.localeCompare(b.name, "vi"))
    : [];

  return (
    <Box title="Danh sách ca sĩ">
      <Crumb items={[{ label: "Ca sĩ" }]} />
      {!loaded.ok ? (
        <SupabaseSetup error={loaded.error} />
      ) : (
        <ul className="artist-list">
          {list.map((artist) => (
            <li key={artist.slug}>
              <Link href={`/ca-si/${artist.slug}`}>{artist.name}</Link>
              <span className="count">
                {" "}
                ({songsByArtist(loaded.music, artist.slug).length})
              </span>
            </li>
          ))}
        </ul>
      )}
    </Box>
  );
}
