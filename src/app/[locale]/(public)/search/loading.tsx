export default function SearchLoading() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-3 w-32 animate-pulse bg-media" />
      <div className="mt-4 h-12 w-2/3 animate-pulse bg-media" />
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="space-y-3">
            <div className="aspect-[16/10] w-full animate-pulse bg-media" />
            <div className="h-4 w-1/2 animate-pulse bg-media" />
            <div className="h-3 w-1/3 animate-pulse bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
}
