import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SupabaseSetup } from "@/components/supabase-setup";
import { PostList } from "@/components/post-list";
import { YoutubePlayer } from "@/components/youtube-player";
import { Box, Crumb } from "@/components/ui";
import { getPost, listPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getPost(slug);
  return { title: data?.title ?? "Bài viết" };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const { configured, data: post, error } = await getPost(slug);
  if (!configured || error) {
    return (
      <Box title="Bài viết">
        <SupabaseSetup error={error} />
      </Box>
    );
  }
  if (!post) notFound();

  const others = await listPosts();

  return (
    <Box title="Bài viết">
      <Crumb
        items={[
          { href: "/bai-viet", label: "Bài viết" },
          { label: post.title },
        ]}
      />
      <h1 className="post-title">{post.title}</h1>
      <YoutubePlayer url={post.youtube_url} title={post.title} autoplay />
      {post.body ? <p className="post-body">{post.body}</p> : null}
      <PostList posts={others.data} skipSlug={post.slug} />
    </Box>
  );
}
