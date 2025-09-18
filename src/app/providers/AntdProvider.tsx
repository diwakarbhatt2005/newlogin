"use client";

import React from "react";
import { ConfigProvider } from "antd";
import { getTheme, type Mode } from "@/theme/config";

function getInitialMode(fallback: Mode = "light"): Mode {
  if (typeof window === "undefined") return fallback;
  const saved = localStorage.getItem("mode") as Mode | null;
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function AntdProvider({
  children,
  initialMode = "light",
}: {
  children: React.ReactNode;
  initialMode?: Mode;
}) {
  const [mode, setMode] = React.useState<Mode>(() =>
    getInitialMode(initialMode)
  );

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("mode", mode);
  }, [mode]);

  React.useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;
    const handler = (e: MediaQueryListEvent) => {
      const saved = localStorage.getItem("mode");
      if (saved) return;
      setMode(e.matches ? "dark" : "light");
    };
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  return (
    <ConfigProvider theme={getTheme(mode)}>
      <ThemeSwitch mode={mode} onChange={setMode} />
      {children}
    </ConfigProvider>
  );
}

function ThemeSwitch({
  mode,
  onChange,
}: {
  mode: Mode;
  onChange: (m: Mode) => void;
}) {
  return (
    <button
      onClick={() => onChange(mode === "dark" ? "light" : "dark")}
      style={{ position: "fixed", right: 16, bottom: 16, zIndex: 1000 }}
      className="rounded-md border px-3 py-1 text-sm bg-white/70 backdrop-blur"
    >
      {mode === "dark" ? "Dark" : "Light"}
    </button>
  );
}
