import type { Metadata } from "next";
import { Noto_Sans_Bengali, Noto_Sans } from "next/font/google";
import "./globals.css";
import { AztecStoreProvider } from "@/context/AztecStoreContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import AztecAiChatbot from "@/components/AztecAiChatbot";

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AZTEC Manpower Employment and Training Ltd. (RL-2145) | বিদেশে Work Visa ও চাকরি",
    template: "%s | AZTEC (RL-2145)",
  },
  description:
    "AZTEC Manpower Employment and Training Ltd. — সরকার অনুমোদিত রিক্রুটিং এজেন্সি (RL-2145), House 29, Road 4, Block F, Banani, Dhaka। IELTS বা Student Visa নয় — শুধুমাত্র সরাসরি Work Visa চাকরি, Online Apply, QR Application Tracking ও বাংলা AI Counselor।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${notoSansBengali.variable} ${notoSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AztecStoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomBar />
          <AztecAiChatbot />
        </AztecStoreProvider>
      </body>
    </html>
  );
}
