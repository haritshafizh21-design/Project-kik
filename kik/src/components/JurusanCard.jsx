
'use client';

const JurusanCard = ({
  image,
  imageAlt = '',
  category = 'PROGRAM KEAHLIAN',
  title,
  subtitle,
  description,
  accentColor = '#818cf8',
  number,
  className = ''
}) => {
  return (
    <article
      className={`group relative isolate h-[340px] min-h-[340px] w-full overflow-hidden rounded-[24px] bg-slate-950 text-white ${className}`}
      style={{ '--accent': accentColor }}
    >
      {/* Background Image */}
      <img
        src={image}
        alt={imageAlt}
        draggable="false"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080b20] via-[#080b20]/40 to-black/10" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#080b20]/50 via-transparent to-transparent" />

      {/* Top Information */}
      <div className="absolute left-5 right-5 top-5 z-10 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
        <span
          className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white/90 backdrop-blur-md sm:text-xs"
          style={{ borderColor: 'color-mix(in srgb, var(--accent) 50%, transparent)' }}
        >
          {category}
        </span>

        {number && (
          <span className="font-mono text-xs tracking-widest text-white/60">
            {number}
          </span>
        )}
      </div>

      {/* Bottom Content */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 lg:p-9">
        <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[1fr_1fr] sm:gap-8">

          {/* Left: Title */}
          <div className="min-w-0">
            <div
              className="mb-3 h-1 w-10 rounded-full"
              style={{ backgroundColor: accentColor }}
            />

            <h2 className="text-4xl font-black uppercase leading-[0.9] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              {title}
            </h2>

            {subtitle && (
              <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.16em] text-white/75 sm:text-xs">
                {subtitle}
              </p>
            )}
          </div>

          {/* Right: Description */}
          <div className="min-w-0 border-l border-white/20 pl-4 sm:pl-6">
            <p
              className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] sm:text-xs"
              style={{ color: accentColor }}
            >
              Tentang Program
            </p>

            <p className="max-w-md text-xs leading-relaxed text-white/80 sm:text-sm sm:leading-6">
              {description}
            </p>
          </div>

        </div>
      </div>

      {/* Decorative Accent */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 group-hover:w-full"
        style={{ backgroundColor: accentColor }}
      />
    </article>
  );
};

export default JurusanCard 
