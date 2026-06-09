"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      setError("用户名或密码错误");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen items-center justify-center lattice-pattern px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-sm border border-theme-border bg-theme-card p-8 shadow-lg"
      >
        <p className="font-serif text-2xl font-bold tracking-widest text-theme-ink">
          后台登录
        </p>
        <p className="mt-2 text-sm text-theme-muted">
          江南三大古镇内容管理系统
        </p>

        <label className="mt-8 block">
          <span className="text-xs tracking-widest text-theme-muted">用户名</span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-2 w-full rounded-sm border border-theme-border bg-theme-paper px-4 py-2 text-sm tracking-wide outline-none focus:border-theme-cinnabar"
            required
            autoComplete="username"
          />
        </label>

        <label className="mt-4 block">
          <span className="text-xs tracking-widest text-theme-muted">密码</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-sm border border-theme-border bg-theme-paper px-4 py-2 text-sm tracking-wide outline-none focus:border-theme-cinnabar"
            required
            autoComplete="current-password"
          />
        </label>

        {error && (
          <p className="mt-4 text-sm text-theme-cinnabar">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-interactive mt-6 w-full rounded-sm bg-theme-cinnabar py-3 font-serif text-sm tracking-[0.3em] text-white disabled:opacity-60"
        >
          {loading ? "登录中…" : "进入后台"}
        </button>

        <p className="mt-6 text-center text-xs text-theme-muted">
          默认账号见 .env.example
        </p>
      </form>
    </div>
  );
}
