import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-script text-6xl gold-text">Lost in the garden</p>
        <h1 className="mt-4 font-display text-3xl">This page doesn’t exist</h1>
        <Link href="/" className="btn mt-8">Back to the invitation</Link>
      </div>
    </main>
  );
}
