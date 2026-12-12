import type { Metadata } from "next";
import { Box, Crumb } from "@/components/ui";

export const metadata: Metadata = { title: "Karaoke" };

export default function KaraokePage() {
  return (
    <Box title="Karaoke">
      <Crumb items={[{ label: "Karaoke" }]} />
      <p className="empty">
        Phòng karaoke online (kiểu thu âm qua micro Java/Flash) chưa gắn. Chọn
        bài ở bảng xếp hạng để nghe thử phần player.
      </p>
    </Box>
  );
}
