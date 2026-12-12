import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";
import { Crumb } from "@/components/ui";

export const metadata: Metadata = { title: "Đăng nhập" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const mode = tab === "dang-ky" ? "reg" : "login";

  return (
    <>
      <Crumb
        items={[{ label: mode === "reg" ? "Đăng ký" : "Đăng nhập" }]}
      />
      <LoginForm mode={mode} />
    </>
  );
}
