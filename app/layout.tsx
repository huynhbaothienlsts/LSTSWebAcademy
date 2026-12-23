import type { Metadata } from "next";
import "./globals.css";
import "./lesson-system.css";
export const metadata: Metadata={title:"LSTS Web Academy | Learn to Code. Create for Change.",description:"Môi trường học HTML & CSS dành cho học sinh lớp 9 Lawrence S. Ting School."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi"><body>{children}</body></html>}
