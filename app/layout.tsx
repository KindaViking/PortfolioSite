import type { Metadata } from "next";
import "@fontsource/im-fell-english";
import "@fontsource/special-elite";
import "@fontsource/courier-prime";
import "@fontsource/courier-prime/700.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WornFilter from "@/components/WornFilter";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.fullName} | ${site.role}`,
    template: `%s | ${site.fullName}`,
  },
  description: site.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="relative flex min-h-full flex-col">
        <WornFilter />
        <div aria-hidden="true" className="crt-roll" />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
