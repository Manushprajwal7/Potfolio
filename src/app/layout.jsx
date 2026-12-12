import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { Navigation } from "../components/navigation";
import { Footer } from "../components/footer";
import { Toaster } from "sonner";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Manush Prajwal | AI Systems & Backend Engineer",
  description:
    "Portfolio of Manush Prajwal, AI Engineering Intern at Vegapay, 7x hackathon winner, Linux kernel fs contributor, and founder of Atlas Bill.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-6T6QD67FPV"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-6T6QD67FPV');
            `,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navigation />
          <main className="min-h-[100dvh] bg-canvas text-ink">{children}</main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              className:
                "bg-surface text-ink border border-line font-sans rounded-lg shadow-lg",
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
