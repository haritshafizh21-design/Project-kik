
const CardGaleri = ({ items = [], className = '' }) => {
  return (
    <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 ${className}`}>
      {items.length === 0 ? (
        <p className="col-span-full rounded-2xl border border-dashed border-slate-300 py-12 text-center text-sm text-slate-500">
          Belum ada data galeri.
        </p>
      ) : items.map((item, index) => (
        <article
          key={item.id ?? index}
          className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_22px_50px_-24px_rgba(15,23,42,0.35)]"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
            <img
              src={item.image}
              alt={item.imageAlt || item.title || ''}
              loading="lazy"
              decoding="async"
              draggable="false"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/5 to-transparent opacity-90 transition-opacity duration-200 group-hover:opacity-100" />
            <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b1b3d] shadow-sm backdrop-blur-md">
              {item.category}
            </span>
            {item.date && (
              <span className="absolute bottom-4 left-4 text-xs font-semibold text-white drop-shadow-md">
                {item.date}
              </span>
            )}
            {item.number && (
              <span className="absolute bottom-4 right-4 font-mono text-xs font-medium text-white/90 drop-shadow-md">
                {item.number}
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <h3 className="mb-2 line-clamp-2 text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-blue-800">
              {item.title}
            </h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-slate-500">
              {item.description}
            </p>
            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 mt-5">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                SMKN 5 TELKOM
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {item.category}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default CardGaleri;
