export default function ProductsLoading() {
  return (
    <div>
      <section className="bg-gray-900">
        <div className="container-main py-16 sm:py-20">
          <div className="h-10 w-64 bg-gray-700 rounded-lg animate-pulse" />
          <div className="h-5 w-96 bg-gray-700/50 rounded mt-4 animate-pulse" />
        </div>
      </section>
      <section className="container-main py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">
              <div className="aspect-square bg-gray-200" />
              <div className="p-5">
                <div className="h-4 w-20 bg-gray-200 rounded" />
                <div className="h-5 w-full bg-gray-200 rounded mt-3" />
                <div className="h-6 w-24 bg-gray-200 rounded mt-4" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}