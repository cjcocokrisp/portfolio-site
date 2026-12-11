import { Inter, Geist } from "next/font/google";
import "./ui/globals.css";
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


config.autoAddCss = false
const inter = Inter({ subsets: ["latin"] });
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
    <head>
        <title>cjcocokrisp.dev</title>
        <link rel="icon" href="/images/favicon.ico" />
    </head>
        <body>
            {children}
        </body>
    </html>
  );
}