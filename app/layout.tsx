import type { Metadata } from "next";
import "./globals.css";

const storeName = "お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波";
const description =
  "大阪市中央区難波千日前の串揚げ・釜飯・居酒屋、ぎん庵 難波の店舗情報。お出汁で味わう串かつ、炊きたて釜めし、営業時間、住所、予約情報、アクセスをまとめています。";

export const metadata: Metadata = {
  metadataBase: new URL("https://ginan-namba.vercel.app"),
  title: `${storeName}｜難波千日前の串揚げ・釜飯`,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${storeName}｜難波千日前の串揚げ・釜飯`,
    description,
    url: "https://ginan-namba.vercel.app/",
    siteName: storeName,
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
