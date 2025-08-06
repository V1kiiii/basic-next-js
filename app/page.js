import Link from 'next/link'

export default function Home() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      color: "red",
      fontSize: "3rem",
      gap: "20px"
    }}>
      <h1>Hello World!</h1>

      {/* Navigation Links */}
      <div style={{ display: "flex", gap: "20px", fontSize: "1.5rem" }}>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/blogs">Blogs</Link>
      </div>
    </div>
  )
}
