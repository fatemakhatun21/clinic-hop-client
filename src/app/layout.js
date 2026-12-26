import { Space_Grotesk, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { cookies } from "next/headers";
import { THEME_COOKIE } from "@/lib/theme";
import { ThemeProvider } from "@/providers/theme-provider";
import { ToastProvider } from "@/providers/toast-provider";
import "./globals.css";

const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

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
    "ClinicHop is an educational project for practising appointment booking. It provides no medical services.",
  icons: { icon: { url: "/brand/mark.svg", type: "image/svg+xml" } },
};

export default async function RootLayout({ children }) {
  const theme = (await cookies()).get(THEME_COOKIE)?.value === "dark" ? "dark" : "light";

  return (
    <html
      lang="en"
      className={`${space.variable} ${inter.variable} ${jakarta.variable} antialiased ${theme}`}
    >
      <body className="min-h-screen">
        <ThemeProvider initialTheme={theme}>
          <aside aria-label="Educational project notice" className="border-b border-primary/25 bg-secondary text-secondary-foreground">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-1 px-4 py-3 text-center text-sm leading-5 md:flex-row md:gap-3">
              <strong className="shrink-0 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Educational project</strong>
              <p><strong>ClinicHop is not a real medical service.</strong> Doctor profiles and appointments are for practice only. Use fictional health and payment details.</p>
            </div>
          </aside>
          {children}
          <ToastProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}
