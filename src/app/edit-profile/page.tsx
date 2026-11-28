"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { authClient } from "@/app/lib/auth-client";

export default function EditProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [saving, setSaving] = useState(false);

  if (isPending) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#fafcfa]">
        <p className="text-gray-500">প্রোফাইল লোড হচ্ছে...</p>
      </main>
    );
  }

  if (!session?.user) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#fafcfa] px-4 text-center">
        <h1 className="text-2xl font-bold text-[#047f39]">আগে সাইন ইন করুন</h1>
        <Link
          href="/sign-in?callbackURL=/edit-profile"
          className="rounded-lg bg-[#047f39] px-5 py-3 font-semibold text-white"
        >
          সাইন ইন
        </Link>
      </main>
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const trimmed = String(formData.get("name") ?? "").trim();

    if (!trimmed) {
      toast.error("নাম দিন।");
      return;
    }

    setSaving(true);

    const { error } = await authClient.updateUser({ name: trimmed });

    setSaving(false);

    if (error) {
      toast.error(error.message || "তথ্য আপডেট করা যায়নি।");
      return;
    }

    toast.success("তথ্য সফলভাবে আপডেট হয়েছে!");
    router.push("/profile");
    router.refresh();
  }

  return (
    <main className="min-h-[70vh] bg-[#fafcfa] px-4 py-10 sm:py-16">
      <section className="mx-auto max-w-md rounded-2xl border border-[#e1e8e1] bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900">তথ্য আপডেট করুন</h1>
        <p className="mt-2 text-sm text-gray-500">আপনার প্রোফাইলের নাম পরিবর্তন করুন।</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700">
              নাম
            </label>
            <input
              id="name"
              name="name"
              type="text"
              defaultValue={session.user.name ?? ""}
              autoComplete="name"
              className="mt-2 w-full rounded-lg border border-[#d7e0d7] bg-white px-4 py-3 outline-none focus:border-[#047f39] focus:ring-2 focus:ring-[#047f39]/20"
              placeholder="আপনার নাম"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-[#047f39] px-5 py-3 font-semibold text-white transition hover:bg-[#03652e] disabled:opacity-60"
          >
            {saving ? "আপডেট হচ্ছে..." : "Update Information"}
          </button>
        </form>

        <Link
          href="/profile"
          className="mt-6 block text-center text-sm font-semibold text-[#047f39] hover:underline"
        >
          ← প্রোফাইলে ফিরে যান
        </Link>
      </section>
    </main>
  );
}
