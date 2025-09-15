import { Dosis as Rosie } from "next/font/google"
import { Suspense } from "react"
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider"
import "./globals.css"

const rosie = Rosie({
  subsets: ["latin"],
  variable: "--font-rosie",
  weight: ["400", "700"],
})

export const metadata = {
  title: "TutorDesk - Professional Tutoring Platform",
  description: "Connect with qualified tutors and manage your learning journey",
  generator: "v0.app",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${rosie.variable}`}>
        <SmoothScrollProvider>
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
