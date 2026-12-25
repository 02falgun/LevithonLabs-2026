import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import MotionProvider from "@/components/MotionProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Levithon Labs | Software Development, AI & Creative Agency in Nepal",
    template: "%s | Levithon Labs",
  },
  description:
    "Levithonlabs Innovation Private Limited — We design and develop software, build intelligent AI solutions, create compelling visual content and help businesses grow through digital strategy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-white text-[#0F1B2D] antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
