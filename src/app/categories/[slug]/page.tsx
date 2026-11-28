"use client";

import { API } from "@/app/lib/api";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toBanglaNumber, toBanglaUnit } from "@/app/lib/bangla";

type Category = {
  id: string | number;
  slug: string;
  nameBn: string;
  icon: string;
};

type Product = {
  id: number;
  slug: string;
  nameBn: string;
  category: string;
  categoryNameBn: string;
  categoryIcon: string;
  unit: string;
  today: number;
  yesterday: number;
  change?: {
    dir: string;
    pct: number;
  };
};

function getList(data: unknown, key: string): unknown[] {
  if (Array.isArray(data)) return data;

  if (typeof data !== "object" || data === null) {
    return [];
  }

  const result = data as Record<string, unknown>;

  if (Array.isArray(result[key])) {
    return result[key];
  }

  if (Array.isArray(result.data)) {
    return result.data;
  }

  if (typeof result.data === "object" && result.data !== null) {
    const nestedData = result.data as Record<string, unknown>;

    if (Array.isArray(nestedData[key])) {
      return nestedData[key];
    }
  }

  return [];
}

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "low-high") {
      return a.today - b.today;
    }

    if (sortBy === "high-low") {
      return b.today - a.today;
    }

    return 0;
  });

  useEffect(() => {
    async function loadCategory() {
      setLoading(true);
      setError("");

      try {
        const [categoryResponse, productResponse] = await Promise.all([
          fetch(API.categories),
          fetch(API.categoryProducts(slug)),
        ]);

        if (!categoryResponse.ok || !productResponse.ok) {
          throw new Error("তথ্য লোড করা যায়নি");
        }

        const categoryData = await categoryResponse.json();
        const productData = await productResponse.json();

        const categoryList = getList(categoryData, "categories") as Category[];

        const productList = getList(productData, "products") as Product[];

        const foundCategory = categoryList.find((item) => item.slug === slug);

        if (!foundCategory) {
          setError("এই ক্যাটাগরি পাওয়া যায়নি।");
          return;
        }

        setCategory(foundCategory);

        // API যদি সব পণ্য ফেরত দেয়, তাহলে ক্যাটাগরি অনুযায়ী filter হবে।
        const filteredProducts = productList.filter(
          (product) => product.category === slug,
        );

        setProducts(filteredProducts);
      } catch {
        setError("তথ্য লোড করা যাচ্ছে না। আবার চেষ্টা করুন।");
      } finally {
        setLoading(false);
      }
    }

    loadCategory();
  }, [slug]);

  return (
    <main className="min-h-screen bg-[#fafcfa] px-4 py-8 text-gray-900 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="text-sm font-semibold text-[#047f39] hover:underline"
        >
          ← হোম পেজে ফিরে যান
        </Link>

        {loading && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-2xl border border-[#e1e8e1] bg-white p-5"
              >
                <div className="h-20 rounded-xl bg-[#f0f3ef]" />
                <div className="mt-4 h-4 w-2/3 rounded bg-[#f0f3ef]" />
                <div className="mt-3 h-3 w-1/2 rounded bg-[#f0f3ef]" />
                <div className="mt-6 h-6 w-1/3 rounded bg-[#f0f3ef]" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && category && (
          <>
            <div className="my-8 rounded-2xl border border-[#e1e8e1] bg-white p-6 sm:p-8">
              <span className="text-4xl">{category.icon}</span>
              <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                {category.nameBn}
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                এই ক্যাটাগরির সব পণ্যের আজকের বাজার দর।
              </p>
              <p className="mt-4 font-semibold text-[#047f39]">
                মোট {toBanglaNumber(products.length)}টি পণ্য
              </p>
            </div>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-bold text-gray-900">সব পণ্য</h2>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="sort-products"
                  className="text-sm font-medium text-gray-600"
                >
                  সাজান:
                </label>

                <select
                  id="sort-products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                 
className="min-w-[200px] cursor-pointer rounded-lg border border-[#e1e8e1] bg-white px-4 py-3 text-sm font-medium text-gray-900 shadow-sm outline-none focus:border-[#047f39]"
                >
                  <option value="default">ডিফল্ট</option>
                  <option value="low-high">দাম: কম থেকে বেশি</option>
                  <option value="high-low">দাম: বেশি থেকে কম</option>
                </select>
              </div>
            </div>

            {products.length === 0 ? (
              <p className="py-10 text-center text-gray-500">
                এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি।
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sortedProducts.map((product) => {
                  const isUp = product.change?.dir === "up";
                  const isDown = product.change?.dir === "down";
                  const badgeColor = isUp
                    ? "bg-green-50 text-green-700"
                    : isDown
                      ? "bg-red-50 text-red-700"
                      : "bg-gray-100 text-gray-500";
                  const arrow = isUp ? "▲" : isDown ? "▼" : "—";

                  return (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug || product.id}`}
                      className="group rounded-2xl border border-[#e1e8e1] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <span className="text-3xl transition group-hover:scale-110">
                        {product.categoryIcon || category.icon}
                      </span>

                      <h2 className="mt-3 truncate text-lg font-bold text-gray-900 group-hover:text-[#047f39]">
                        {product.nameBn}
                      </h2>

                      <p className="mt-1 text-sm text-gray-500">
                        প্রতি {toBanglaUnit(product.unit)}
                      </p>

                      <div className="my-4 border-t border-dashed border-[#e1e8e1]" />

                      <p className="text-xs text-gray-500">আজকের দাম</p>

                      <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xl font-extrabold text-[#047f39]">
                          {toBanglaNumber(product.today)}{" "}
                          <span className="text-sm font-semibold">টাকা</span>
                        </p>

                        <span
                          className={`rounded-lg px-2 py-1.5 text-xs font-bold ${badgeColor}`}
                        >
                          {arrow}{" "}
                          {toBanglaNumber(
                            Math.abs(Number(product.change?.pct ?? 0)).toFixed(1),
                          )}
                          %
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
