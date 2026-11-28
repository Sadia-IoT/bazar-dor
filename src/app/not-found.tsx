
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#fafcfa] px-4 text-center">
      <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#e1e8e1] text-5xl">
        🛒
      </div>

      <p className="mb-2 text-sm font-semibold text-[#047F39]">
        ERROR 404
      </p>

      <h1 className="mb-3 text-3xl font-bold text-gray-900">
        দুঃখিত! পেজটি খুঁজে পাওয়া যায়নি
      </h1>

      <p className="mb-7 max-w-md text-gray-600">
        আপনি যে পেজটি খুঁজছেন, সেটি পাওয়া যায়নি।
        সঠিক পেজ খুঁজে পেতে হোম পেজে ফিরে যান।
      </p>

      <Link
        href="/"
        className="rounded-lg bg-[#047F39] px-6 py-3 font-semibold text-white hover:bg-[#03652e]"
      >
        ← হোম পেজে ফিরে যান
      </Link>
    </main>
  );
}