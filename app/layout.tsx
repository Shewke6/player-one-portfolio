import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '李泉锋 — AI 产品经理',
  description: '李泉锋的互动式个人网站：把 AI 产品经历装进游戏卡带，插入电视，探索从 Agent 到多模态产品的落地旅程。',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
