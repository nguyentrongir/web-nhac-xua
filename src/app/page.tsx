import Link from "next/link";
import { PostBoard } from "@/components/post-board";
import { SupabaseSetup } from "@/components/supabase-setup";
import { Box } from "@/components/ui";
import { listPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const postsResult = await listPosts();

  return (
    <Box
      title="Bài hát mới cập nhật"
      extra={<Link href="/nhac-moi">Xem tất cả</Link>}
    >
      {!postsResult.configured || postsResult.error ? (
        <SupabaseSetup error={postsResult.error} />
      ) : (
        <PostBoard posts={postsResult.data} />
      )}
    </Box>
  );
}
