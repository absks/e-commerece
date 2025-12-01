import {  Poppins } from "next/font/google";
import "./globals.css";



const poppins = Poppins({
  weight: ['400', '600', '700'], 
  subsets: ['latin'],
  variable: '--font-poppins', 
});




export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} font-sans`}> 
      <body>{children}</body>
    </html>
  );
}
