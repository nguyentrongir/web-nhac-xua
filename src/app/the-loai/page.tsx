import type { Metadata } from "next";
import Link from "next/link";
import { getMusic } from "@/lib/catalog";
import { songsByGenre } from "@/lib/music";
import { SupabaseSetup } from "@/components/supabase-setup";
import { Box, Crumb } from "@/components/ui";

export const metadata: Metadata = { title: "Thể loại" };

export default async function GenreListPage() {
  const loaded = await getMusic();

  return (
    <Box title="Thể loại">
      <Crumb items={[{ label: "Thể loại" }]} />
      {!loaded.ok ? (
        <SupabaseSetup error={loaded.error} />
      ) : (
        <ul className="artist-list">
          {loaded.music.genres.map((genre) => (
            <li key={genre.slug}>
              <Link href={`/the-loai/${genre.slug}`}>{genre.name}</Link>
              <span className="count">
                {" "}
                ({songsByGenre(loaded.music, genre.slug).length})
              </span>
            </li>
          ))}
        </ul>
      )}
    </Box>
  );
}
