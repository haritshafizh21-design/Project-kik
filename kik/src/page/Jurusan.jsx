import { ArrowDown } from 'lucide-react'

function Jurusan() {
    return (
        <>
            <div className="ml-19 h-screen flex flex-col justify-center items-start max-md:ml-0">
                <div className="flex  items-center max-md:text-center gap-4 ml-10 max-md:ml-0 w-full max-w-2xl " >
                    <div className="h-1 w-full max-w-22   bg-blue-800 max-md:hidden"></div>
                    <p className="  text-2xl max-md:text-center font-ptc font-light">
                        KEAHLIAN
                    </p>
                </div>
                <div className="w-full max-w-120">
                    <h1 className="font-bold font-inter text-blue-950 text-6xl max-md:text-center m-8">
                        Kenali Jurusan Kami
                    </h1>
                </div>
                <div className="flex items-center gap-4 m-6 mt-16">
                    <div className="border border-blue-800 rounded-full w-full max-w-15 flex justify-center items-center">
                        <ArrowDown size={56} color="#2b07e3" strokeWidth={1.25} />
                    </div>

                    <div className="border-l-2 flex items-center p-2 w-100">
                        <p className="font-ptc font-light text-blue-950 text-md max-md:text-center ">
                            JELAJAHI JURUSAN
                        </p>
                    </div>
                </div>
            </div>
            <div>
                
            </div>
        </>
    )
}

export default Jurusan