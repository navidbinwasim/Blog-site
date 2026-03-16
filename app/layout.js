import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Next Blog",
  description: "Simple Next.js Blog",
};


export default function RootLayout({ children }) {
  return(
    <html lang ="en">
      <body>
        <Navbar/>
        <div className ="p-6">
          {children}
        </div>
      </body>
    </html>
  )
}

