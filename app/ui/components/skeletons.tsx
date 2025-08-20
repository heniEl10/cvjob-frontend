// Loading animation
const shimmer =
  "before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/60 before:to-transparent";

export function DashboardSkeleton() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar skeleton */}
      <div className="hidden md:flex md:flex-col md:w-64 md:bg-white md:border-r">
        <div className={`h-16 bg-gray-200 ${shimmer}`} />
        <div className="flex-1 p-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`h-8 bg-gray-200 mb-4 rounded ${shimmer}`}
            />
          ))}
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Header skeleton */}
        <header
          className={`h-16 bg-white border-b flex items-center justify-between px-4 ${shimmer}`}
        >
          <div className="w-48 h-8 bg-gray-200 rounded" />
          <div className="w-10 h-10 bg-gray-200 rounded-full" />
        </header>

        {/* Main content skeleton */}
        <main className="flex-1 p-6">
          <div className={`h-8 bg-gray-200 w-1/4 mb-6 ${shimmer}`} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`h-40 bg-white rounded-lg shadow ${shimmer}`}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="flex flex-col">
      {/* Filters and search bar */}
      <div className={`flex items-center justify-between mb-4 ${shimmer}`}>
        <div className="flex space-x-4">
          <div className="w-64 h-10 bg-gray-200 rounded" /> {/* Search bar */}
          <div className="w-48 h-10 bg-gray-200 rounded" />{" "}
          {/* Formation dropdown */}
          <div className="w-40 h-10 bg-gray-200 rounded" />{" "}
          {/* CV per page dropdown */}
        </div>
        <div className="w-40 h-10 bg-gray-200 rounded" />{" "}
        {/* Import CV button */}
      </div>

      {/* Table header */}
      <div
        className={`grid grid-cols-7 gap-4 bg-gray-100 p-4 rounded-t-lg ${shimmer}`}
      >
        {[...Array(7)].map((_, i) => (
          <div key={i} className="h-6 bg-gray-200 rounded" />
        ))}
      </div>

      {/* Table rows */}
      {[...Array(5)].map((_, rowIndex) => (
        <div
          key={rowIndex}
          className={`grid grid-cols-7 gap-4 bg-white p-4 border-b ${shimmer}`}
        >
          {[...Array(7)].map((_, colIndex) => (
            <div key={colIndex} className="h-6 bg-gray-200 rounded" />
          ))}
        </div>
      ))}

      {/* Pagination */}
      <div className={`flex justify-between items-center mt-4 ${shimmer}`}>
        <div className="w-20 h-8 bg-gray-200 rounded" /> {/* Previous button */}
        <div className="flex space-x-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-8 h-8 bg-gray-200 rounded-full" />
          ))}
        </div>
        <div className="w-20 h-8 bg-gray-200 rounded" /> {/* Next button */}
      </div>
    </div>
  );
}

export function StatsSkeleton() {
  return (
    <div className="flex flex-col p-6 bg-gray-100 min-h-screen">
      {/* Welcome message skeleton */}
      <div
        className={`h-10 bg-gray-200 w-1/2 mx-auto mb-8 rounded ${shimmer}`}
      />

      {/* Stats cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className={`bg-white p-6 rounded-lg shadow ${shimmer}`}>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gray-200 rounded-full mr-4" />
              <div className="h-6 bg-gray-200 w-2/3 rounded" />
            </div>
            <div className="h-8 bg-gray-200 w-1/4 rounded" />
          </div>
        ))}
      </div>

      {/* Chart skeleton */}
      <div className={`bg-white p-6 rounded-lg shadow ${shimmer}`}>
        <div className="h-8 bg-gray-200 w-1/3 mb-4 rounded" />
        <div className="h-64 bg-gray-200 rounded" />
        <div className="flex justify-between mt-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-6 bg-gray-200 w-16 rounded" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ButtonSkeleton() {
  return (
    <div className="flex space-x-4">
      <div className={`w-32 h-10 bg-gray-200 rounded ${shimmer}`} />
      <div className={`w-32 h-10 bg-gray-200 rounded ${shimmer}`} />
    </div>
  );
}

export function LatestArticlesSkeleton() {
  return (
    <section className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <div className={`h-10 w-64 bg-gray-200 mb-8 mx-auto ${shimmer}`} />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className={`w-full h-48 bg-gray-200 ${shimmer}`} />
              <div className="p-6">
                <div className={`h-6 bg-gray-200 w-3/4 mb-2 ${shimmer}`} />
                <div className={`h-4 bg-gray-200 w-full mb-2 ${shimmer}`} />
                <div className={`h-4 bg-gray-200 w-full mb-2 ${shimmer}`} />
                <div className={`h-4 bg-gray-200 w-3/4 mb-4 ${shimmer}`} />
                <div className={`h-4 bg-gray-200 w-1/2 mb-4 ${shimmer}`} />
                <div
                  className={`h-10 bg-gray-200 w-32 rounded-full ${shimmer}`}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <div
            className={`h-12 bg-gray-200 w-48 mx-auto rounded-full ${shimmer}`}
          />
        </div>
      </div>
    </section>
  );
}
