import Link from "next/link";
import Mascot from "@/components/brand/Mascot";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-16 text-center">
      <Mascot size={180} mood="oops" className="h-auto w-[160px]" />
      <h1 className="font-display text-3xl font-extrabold">404 — KANTOI!</h1>
      <p className="text-body">This page doesn&apos;t exist. Halaman ini tidak wujud. 页面不存在。</p>
      <Link href="/" className="rounded-xl bg-teal px-6 py-3.5 font-bold text-white">
        Home
      </Link>
    </div>
  );
}
