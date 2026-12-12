import type { Metadata } from "next";
import { SupabaseSetup } from "@/components/supabase-setup";
import { PostList } from "@/components/post-list";
import { YoutubePlayer } from "@/components/youtube-player";
import { Box, Crumb } from "@/components/ui";
import { listPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Bài viết" };
export const dynamic = "force-dynamic";

export default async function PostsPage() {
  const { configured, data: posts, error } = await listPosts();
  const featured = posts[0];

  return (
    <Box title="Bài viết">
      <Crumb items={[{ label: "Bài viết" }]} />
      {!configured || error ? <SupabaseSetup error={error} /> : null}
      {configured && !error && !featured ? (
        <p className="empty">
          Chưa có bài. Thêm một dòng trong bảng `posts`, dán link YouTube vào
          `youtube_url`.
        </p>
      ) : null}
      {featured ? (
        <>
          <h1 className="post-title">{featured.title}</h1>
          <YoutubePlayer url={featured.youtube_url} title={featured.title} autoplay />
          {featured.body ? <p className="post-body">{featured.body}</p> : null}
          <PostList posts={posts} skipSlug={featured.slug} />
        </>
      ) : null}
    </Box>
  );
}
