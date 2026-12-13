import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "张凡 | ZF Personal OS",
  description: "张凡的个人成长档案：机械设计制造及其自动化、Python 与 AI 的学习探索。",
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
