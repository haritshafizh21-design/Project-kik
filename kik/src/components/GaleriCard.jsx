

export default function CardGaleri({ items = [] }) {
  // Jika data dari backend masih kosong / belum termuat
  if (!items || items.length === 0) {
    return <p className="text-sm text-gray-400">Belum ada data galeri.</p>;
  }

  return (
    <>
      {items.map((item) => (
        <div
          key={item.id || item.judul} // Mengutamakan ID unik dari backend
          className="w-full sm:w-80 p-4 hover:transform cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out shrink-0 overflow-hidden rounded-xl bg-stone-100 shadow-xl flex flex-col justify-between"
        >
          <div>
            <img
              src={item.image}
              alt={item.judul}
              className="h-56 w-full object-cover"
            />
            <div className="p-4">
              <span className="text-[10px] font-bold tracking-wider text-blue-600 uppercase block mb-1">
                {item.kategori}
              </span>
              <h3 className="truncate font-inter text-base font-semibold text-blue-950 mb-1">
                {item.judul}
              </h3>
              <p className="font-ptc text-xs text-gray-500 line-clamp-2">
                {item.deskripsi}
              </p>
            </div>
          </div>
          

        </div>
      ))}
    </>
  );
}