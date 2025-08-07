import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{
      backgroundColor: '#111',
      padding: '1rem',
      color: 'white',
      display: 'flex',
      gap: '1rem'
    }}>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
    </nav>
  );
}
