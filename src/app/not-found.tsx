import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <div className="font-mono text-7xl font-black text-brand">404</div>
        <p className="mt-3 text-zinc-400">Bunday sahifa topilmadi (404 Not Found).</p>
        <Link href="/" className="mt-6 inline-block rounded-lg bg-brand px-4 py-2 font-semibold text-black">Bosh sahifa</Link>
      </div>
    </main>
  );
}
