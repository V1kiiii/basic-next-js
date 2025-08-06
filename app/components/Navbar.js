import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "center",
      gap: "30px",
      padding: "20px",
      background: "#eee",
      fontSize: "1.2rem"
    }}>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/blogs">Blogs</Link>
    </nav>
  );
}
