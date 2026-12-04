
import { Fragment } from "react";
import AnimatedContent from "./AnimatedContent";

function CardGuru({ items = [], animated = false }) {
  return (
    <>
      {items.map((item, index) => {
        const key = animated ? `${item.nama}-${item.mapel}` : index;
        const card = (
          <div className="w-56 hover:transform cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out shrink-0 overflow-hidden rounded-xl bg-stone-100 shadow-xl">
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
                Mapel: {item.mapel}
              </p>
            </div>
          </div>
        );

        return (
          <Fragment key={key}>
            {animated ? (
              <AnimatedContent
                direction="vertical"
                distance={24}
                duration={0.7}
                delay={index * 0.1}
                ease="power3.out"
                trigger="mount"
              >
                {card}
              </AnimatedContent>
            ) : (
              card
            )}
          </Fragment>
        );
      })}
    </>
  );
}

export default CardGuru;
