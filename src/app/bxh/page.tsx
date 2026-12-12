import type { Metadata } from "next";
import { PostRows } from "@/components/post-rows";
import { SupabaseSetup } from "@/components/supabase-setup";
import { Box, Crumb } from "@/components/ui";
import { listPosts, topPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Bảng xếp hạng" };
export const dynamic = "force-dynamic";

export default async function ChartPage() {
  const { configured, data, error } = await listPosts();

  return (
    <Box title="Bảng xếp hạng nghe nhiều">
      <Crumb items={[{ label: "Bảng xếp hạng" }]} />
      {!configured || error ? (
        <SupabaseSetup error={error} />
      ) : (
        <PostRows posts={topPosts(data, 20)} ranked />
      )}
    </Box>
  );
}
