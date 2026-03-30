export default function ReviewsLoading() {
  return (
    <div>
      <section className="bg-gray-900">
        <div className="container-main py-16 sm:py-20">
          <div className="h-10 w-64 bg-gray-700 rounded-lg animate-pulse" />
          <div className="h-5 w-80 bg-gray-700/50 rounded mt-4 animate-pulse" />
        </div>
      </section>
      <section className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm animate-pulse">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <div key={j} className="w-5 h-5 bg-gray-200 rounded" />
                ))}
              </div>
              <div className="h-4 w-full bg-gray-200 rounded" />
              <div className="h-4 w-3/4 bg-gray-200 rounded mt-2" />
              <div className="h-3 w-32 bg-gray-200 rounded mt-4" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}