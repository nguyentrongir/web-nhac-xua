"use client";

import { useState } from "react";
import { Box } from "./ui";

export function LoginForm({ mode }: { mode: "login" | "reg" }) {
  const [message, setMessage] = useState("");
  const title = mode === "reg" ? "Đăng ký thành viên" : "Đăng nhập";

  return (
    <Box title={title}>
      <form
        className="login"
        onSubmit={(event) => {
          event.preventDefault();
          setMessage(
            "Tài khoản demo chưa mở. Cứ bấm ► ở danh sách để nghe thử giao diện.",
          );
        }}
      >
        <label>
          Tên đăng nhập
          <input name="user" autoComplete="username" required />
        </label>
        <label>
          Mật khẩu
          <input
            name="pass"
            type="password"
            autoComplete={mode === "reg" ? "new-password" : "current-password"}
            required
          />
        </label>
        {mode === "reg" ? (
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
        ) : null}
        <div>
          <button type="submit" className="pbtn pbtn-main">
            {mode === "reg" ? "Đăng ký" : "Đăng nhập"}
          </button>
        </div>
        {message ? <p className="form-msg">{message}</p> : null}
      </form>
    </Box>
  );
}
