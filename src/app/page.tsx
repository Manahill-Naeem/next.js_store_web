import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <Head>
        <title>My E-commerce Store</title>
      </Head>

      <main>
        <h1>Welcome to our Store!</h1>
        <p>Explore our wide range of products.</p>
        <Link href="/products">
          Shop Now
        </Link>
      </main>
    </div>
  );
}