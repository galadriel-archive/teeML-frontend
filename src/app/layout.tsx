import {IBM_Plex_Mono} from "next/font/google";
import "./globals.css";
import {Web3ModalProvider} from "@/context/Web3Modal";


export const metadata = {
  title: {
    default: 'Galadriel teeML',
    template: `%s - teeML`
  },
  description: "on-chain verifiable LLM inference.",
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png'
  }
}

const plexmono = IBM_Plex_Mono(
  {weight: "300", subsets: ["latin"]},
);


export default function RootLayout(
  {
    children,
  }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
    <body className={plexmono.className}>
    <div className="h-screen bg-rat bg-no-repeat bg-contain bg-center bg-opacity-50">
      <Web3ModalProvider>
        {children}
      </Web3ModalProvider>
    </div>
    </body>
    </html>
  );
}
