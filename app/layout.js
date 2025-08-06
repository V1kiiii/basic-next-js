import "../styles/globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "My App",
  description: "Next.js App Router Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial" }}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
