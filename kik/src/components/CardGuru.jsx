

function CardGuru({ items = [] }) {
  return (
    <>
      {items.map((item, index) => (
        <div
          key={index}
          className="w-56 hover:transform cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out shrink-0 overflow-hidden rounded-xl bg-stone-100 shadow-xl"
        >
          <img
            src={item.image}
            alt={item.nama}
            className="h-56 w-full object-cover"
          />
          <div className="p-4">
            <h3 className="truncate font-inter text-base font-semibold text-blue-950">
              {item.nama}
            </h3>
            <p className="truncate font-ptc text-sm text-gray-500">
              {item.mapel}
            </p>
          </div>
        </div>
      ))}
    </>
  );
}

export default CardGuru;
