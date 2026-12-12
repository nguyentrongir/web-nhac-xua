import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMusic } from "@/lib/catalog";
import { getGenre, songsByGenre } from "@/lib/music";
import { SupabaseSetup } from "@/components/supabase-setup";
import { SongTable } from "@/components/song-table";
import { Box, Crumb } from "@/components/ui";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loaded = await getMusic();
  const genre = loaded.ok ? getGenre(loaded.music, slug) : undefined;
  return { title: genre?.name ?? "Thể loại" };
}

export default async function GenrePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const loaded = await getMusic();
  if (!loaded.ok) {
    return (
      <Box title="Thể loại">
        <SupabaseSetup error={loaded.error} />
      </Box>
    );
  }
  const genre = getGenre(loaded.music, slug);
  if (!genre) notFound();

  return (
    <Box title={genre.name}>
      <Crumb
        items={[{ href: "/the-loai", label: "Thể loại" }, { label: genre.name }]}
      />
      <SongTable songs={songsByGenre(loaded.music, slug)} />
    </Box>
  );
}
