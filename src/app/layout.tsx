import type { Metadata } from "next";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import StoreProvider from "./providers/StoreProvider";
import AntdProvider from "./providers/AntdProvider";

export const metadata: Metadata = {
  title: "Mentify",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AntdRegistry>
          <AntdProvider>
            <StoreProvider>{children}</StoreProvider>
          </AntdProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
