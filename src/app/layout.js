import { Inter } from "next/font/google";
import { ToastProvider } from "@/providers/toast-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "ClinicHop | Find. Book. Consult.",
    template: "%s | ClinicHop",
  },
  description:
    "ClinicHop is a platform for finding specialists and arranging online or in-person consultations.",
  icons: { icon: { url: "/brand/mark.svg", type: "image/svg+xml" } },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased`}
    >
      <body className="min-h-screen">
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
