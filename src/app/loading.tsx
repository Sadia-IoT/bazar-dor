export default function Loading() {
  return (
    <main className="min-h-screen bg-[#fafcfa] px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="animate-pulse rounded-2xl border border-[#e1e8e1] bg-white p-8">
          <div className="h-4 w-32 rounded bg-[#f0f3ef]" />
          <div className="mt-5 h-9 w-2/3 rounded bg-[#f0f3ef]" />
          <div className="mt-4 h-4 w-1/2 rounded bg-[#f0f3ef]" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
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
      </div>
    </main>
  );
}
