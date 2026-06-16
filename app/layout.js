import './globals.css'
import { Providers } from './providers'

export const metadata = {
  title: 'Hastin Magimai J — Data Analyst & AI Web Developer',
  description: 'Premium portfolio of Hastin Magimai J — Data Analyst & AI-powered Web Developer specializing in Business Intelligence, Dashboards, Data Visualization and Vibe Coding.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="bg-[#05060f] text-white antialiased selection:bg-fuchsia-500/40 selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
