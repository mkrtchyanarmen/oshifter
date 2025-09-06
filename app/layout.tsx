import type { Metadata } from "next";
import { Roboto, Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import Providers from "@/components/Providers";
import { ToastContainer } from "react-toastify";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${inter.variable} font-roboto bg-white`}
      >
        <Providers>
          <div className="flex min-h-screen bg-white ">
            {/* Mobile Navigation */}
            <MobileNav />

            {/* Sidebar - Hidden on mobile, visible on desktop */}
            <div className="hidden lg:block fixed left-0 top-0 h-full z-10">
              <Sidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 lg:ml-[280px] w-full">
              <main className="p-4 pt-20 lg:pt-6 lg:p-6">{children}</main>
            </div>
          </div>
        </Providers>
        <ToastContainer />
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  title: "OMNI SHIFT",
  description: "Omni Shift is a platform for shift management",
};
