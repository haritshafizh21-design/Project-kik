import topi from "../assets/topi.png"
import AnimatedContent from "./AnimatedContent"

function CardTopi() {
    const items = [
        { id: 1, text: "pembelajaran berbasis kompetensi dan teknologi", title: "Pendidikan berkualitas", gambar: topi },
        { id: 2, text: "pembelajaran berbasis kompetensi dan teknologi", title: "Pendidikan berkualitas", gambar: topi },
        { id: 3, text: "pembelajaran berbasis kompetensi dan teknologi", title: "Pendidikan berkualitas", gambar: topi },
    ]

    return (
        <>
            {items.map((item, index) => (
                <AnimatedContent
                    key={item.id} 
                    distance={100}
                    direction="vertical"
                    duration={0.8}
                    ease="power2.out"
                    blur={0}
                    delay={index * 0.1} 
                    threshold={0.1}
                >
                    <div
                        className="border-blue-500 transition-all duration-300 hover:scale-103 hover:shadow-md hover:shadow-blue-400 cursor-pointer border-2 rounded-2xl m-3 w-full max-w-98 max-md:max-w-85 p-8 flex gap-4 items-center bg-white shadow-sm"
                    >
                        <img
                            src={item.gambar}
                            alt="Topi Icon"
                            className="w-20 h-20 object-contain bg-blue-700/20 p-3 rounded-full shrink-0"
                        />
                        <div className="flex flex-col gap-1.5">
                            <div className="border-l-4 border-blue-900 font-bold font-inter text-xl text-blue-900 pl-2">
                                <h2>{item.title}</h2>
                            </div>
                            <div>
                                <p className="text-sm text-gray-700">{item.text}</p>
                            </div>
                        </div>
                    </div>
                </AnimatedContent>
            ))}
        </>
    )
}

export default CardTopi