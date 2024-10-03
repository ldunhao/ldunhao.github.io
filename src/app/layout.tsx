import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Raleway } from "next/font/google"

export const metadata: Metadata = {
  title: "Dunhão.dev",
  description: "Dunhão.dev website",
};

const raleway = Raleway({
  weight: ["400", "700"],
  subsets: ['latin']
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={raleway.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
