import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";
import { Header } from "./components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = { /*metadata é um objeto que contém informações sobre a página*/
  title: "DevMotors - Oficina Especializada em Carros",
  description: "Oficina Especializada em Carros",
  keywords: "oficina, carros, motores, reparos, manutenção, vendas, compra, aluguel",
  openGraph: {
    title: "DevMotors - Oficina Especializada em Carros",
    images: [`${process.env.NEXT_PUBLIC_URL}/logo.jpg`],
  },
    robots:{
      index: true,
      follow: true,
      nocache: true,
      googleBot: { 
        index: true,
        follow: true,
        noimageindex: true,
      },
    },
      
  }


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (  
    <html>
      <body>
        
      <Header/>
        {children}
        <p style={{ textAlign: "center", marginTop: "24px", color: "#666" }}>  
            Todos os direitos reservados  @{`${new Date().getFullYear()}`}  
              </p> 
      </body>
    </html>
  ) 
}
