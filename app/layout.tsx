import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '人选天选论 | Human Choice, Heavenly Choice',
  description: '《人选天选论》在线阅读，同步与作者姜蓝实时更新。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var s=window.localStorage.getItem('theme');var r=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=r;document.documentElement.style.colorScheme=r;}catch(e){}})();`,
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
