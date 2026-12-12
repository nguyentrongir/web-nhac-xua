import type { Metadata } from "next";
import { PostBoard } from "@/components/post-board";
import { SupabaseSetup } from "@/components/supabase-setup";
import { Box, Crumb } from "@/components/ui";
import { listPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Nhạc mới" };
export const dynamic = "force-dynamic";

export default async function NewSongsPage() {
  const { configured, data: posts, error } = await listPosts();

  return (
    <Box title="Nhạc mới cập nhật">
      <Crumb items={[{ label: "Nhạc mới" }]} />
      {!configured || error ? (
        <SupabaseSetup error={error} />
      ) : (
        <PostBoard posts={posts} />
      )}
    </Box>
  );
}
