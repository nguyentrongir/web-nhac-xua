import Link from "next/link";
import { Box } from "@/components/ui";

export default function NotFound() {
  return (
    <Box title="Không tìm thấy">
      <p>
        Trang này không có trên site.{" "}
        <Link href="/">Quay về trang chủ</Link>.
      </p>
    </Box>
  );
}
