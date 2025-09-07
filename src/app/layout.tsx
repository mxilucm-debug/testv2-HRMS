import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Z.ai HRMS - Human Resource Management System",
  description: "Comprehensive HR management solution for modern organizations",
  keywords: ["HRMS", "Human Resources", "Employee Management", "Workforce Management"],
  authors: [{ name: "Z.ai Team" }],
  creator: "Z.ai",
  publisher: "Z.ai",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zai-hrms.com",
    title: "Z.ai HRMS - Human Resource Management System",
    description: "Comprehensive HR management solution for modern organizations",
    siteName: "Z.ai HRMS",
  },
  twitter: {
    card: "summary_large_image",
    title: "Z.ai HRMS - Human Resource Management System",
    description: "Comprehensive HR management solution for modern organizations",
    creator: "@zaihrms",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  )
}