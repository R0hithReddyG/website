import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rohith Reddy G — Developer Portfolio",
  description:
    "Software developer specializing in Machine Learning, Data Science, and Python development. View projects, contributions, and technical expertise.",
  keywords: [
    "Rohith Reddy",
    "Machine Learning",
    "Python",
    "Data Science",
    "Portfolio",
    "Software Developer",
  ],
  authors: [{ name: "Rohith Reddy G" }],
  openGraph: {
    title: "Rohith Reddy G — Developer Portfolio",
    description:
      "Software developer specializing in Machine Learning, Data Science, and Python development.",
    type: "website",
    url: "https://rohithreddy.dev",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/208649808",
        width: 1200,
        height: 630,
        alt: "Rohith Reddy G",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohith Reddy G — Developer Portfolio",
    description:
      "Software developer specializing in Machine Learning, Data Science, and Python development.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-surface font-sans antialiased">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </body>
    </html>
  );
}
