import { fontVariables } from "@/fonts/index";
import { Env } from "@/utils/env";
import "./globals.css";
import RootWrapper from "./root-provider";



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={fontVariables}>
        <RootWrapper>{children}</RootWrapper>
      </body>
    </html>
  );
}


export const metadata = {
  title: {
    default: "Karigor",
    template: "%s | Karigor",
  },
  description: "নাপিতদের জন্য ডেইলি ওয়ার্ক অ্যাপ - Daily work companion app for stylists", 
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Karigor",
  },
};

