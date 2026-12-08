import Link from "next/link";

export default function NotFound() {
  return (
    <main className="paper grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="text-7xl">🔍</p>
        <h1 className="mt-4 text-5xl">Bu səhifəni tapa bilmədik</h1>
        <p className="mt-3 text-olive/75">Böyüdücü ilə hər yerə baxdıq, amma burada heç nə yoxdur.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-terra px-7 py-3.5 font-bold text-white">Ana səhifəyə qayıt</Link>
      </div>
    </main>
  );
}
