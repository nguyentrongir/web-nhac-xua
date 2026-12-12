import type { Metadata } from "next";
import { PlayerProvider } from "@/components/player-context";
import { SeasonLayer } from "@/components/season";
import { SiteFrame } from "@/components/site-frame";
import { getTheme } from "@/lib/theme";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Nhạc Xưa — Nghe nhạc online",
    template: "%s | Nhạc Xưa",
  },
  description:
    "Web nghe nhạc giao diện Việt Nam những năm 2000. Ba cột: menu, nội dung, nghe nhiều.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = getTheme();

  return (
    <html lang="vi">
      <body className={theme ? `theme-${theme}` : undefined}>
        <SeasonLayer />
        <PlayerProvider>
          <SiteFrame>{children}</SiteFrame>
        </PlayerProvider>
      </body>
    </html>
  );
}
