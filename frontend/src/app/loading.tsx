export default function Loading() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="border-b border-ink pb-6">
        <div className="h-3 w-32 bg-subtle" />
        <div className="mt-3 h-10 w-2/3 bg-subtle" />
        <div className="mt-2 h-4 w-1/2 bg-subtle" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="border border-subtle bg-card p-5"
          >
            <div className="h-44 w-full bg-subtle" />
            <div className="mt-4 h-3 w-24 bg-subtle" />
            <div className="mt-3 h-6 w-4/5 bg-subtle" />
            <div className="mt-3 space-y-2">
              <div className="h-3 w-full bg-subtle" />
              <div className="h-3 w-5/6 bg-subtle" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
