import AnimatedContent from "../components/AnimatedContent";

function CardGuruManjang({ items = [] }) {
    return (
        <>
            {items.map((item, index) => {
                return (
                    <AnimatedContent
                        key={item.id} // <-- key dipindah ke sini (paling luar)
                        distance={100}
                        direction="vertical"
                        duration={0.8}
                        ease="power2.out"
                        blur={0}
                        delay={index * 0.1} // <-- pakai delay per item agar efek urutnya jalan
                        threshold={0.1}
                    >
                        <div className="bg-white transition-all duration-300 ease-in-out hover:-translate-y-3 hover:shadow-lg rounded-lg w-92 shadow-md p-5 h-27 items-center  flex gap-6" key={index}>
                            <div>
                                <img src={item.imageUrl} alt={item.name} className="w-18 h-18 rounded-full" />
                            </div>
                            <div>
                                <h3>{item.name}</h3>
                                <p>{item.posisi}</p>
                            </div>
                        </div>
                    </AnimatedContent>
                )
            })}

        </>
    )
}

export default CardGuruManjang