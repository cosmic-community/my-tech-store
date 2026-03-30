export default function CategoriesLoading() {
  return (
    <div>
      <section className="bg-gray-900">
        <div className="container-main py-16 sm:py-20">
          <div className="h-10 w-56 bg-gray-700 rounded-lg animate-pulse" />
          <div className="h-5 w-80 bg-gray-700/50 rounded mt-4 animate-pulse" />
        </div>
      </section>
      <section className="container-main py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">
              <div className="aspect-video bg-gray-200" />
              <div className="p-6">
                <div className="h-6 w-40 bg-gray-200 rounded" />
                <div className="h-4 w-full bg-gray-200 rounded mt-3" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}