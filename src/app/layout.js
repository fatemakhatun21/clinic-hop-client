import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import { THEME_COOKIE } from "@/lib/theme";
import { ThemeProvider } from "@/providers/theme-provider";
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

export default async function RootLayout({ children }) {
  const theme = (await cookies()).get(THEME_COOKIE)?.value === "dark" ? "dark" : "light";

  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased ${theme}`}
    >
      <body className="min-h-screen">
        <ThemeProvider initialTheme={theme}>
          {children}
          <ToastProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}
