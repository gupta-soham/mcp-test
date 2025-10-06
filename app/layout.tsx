import "./globals.css";

export const metadata = {
  title: "Figma Hero Section Demo",
  description: "A Next.js page with a Figma-exported hero section.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
