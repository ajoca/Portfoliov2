import './globals.css'
import type { Metadata } from 'next'
import { ThemeProvider } from 'next-themes'
import Nav from '@/components/Nav'
import ClientLayout from '@/components/ClientLayout'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'

export const metadata: Metadata = { title: 'Alan Canto', description: 'Portfolio' }

export default async function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  let messages
  try {
    messages = await getMessages()
  } catch (error) {
    notFound()
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-black text-white">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
            <Nav />
            <ClientLayout>{children}</ClientLayout>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
