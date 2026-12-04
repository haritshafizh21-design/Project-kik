import { ArrowDown } from 'lucide-react'
import ScrollStack, { ScrollStackItem } from '../components/ScroolStack'
import JurusanCard from '../components/JurusanCard'
import tja from "../assets/tja.png"
import rpl from "../assets/rpl.png"
import pf from "../assets/pf.png"

function Jurusan() {
    return (
        <>
            <div className="ml-19 h-screen flex flex-col justify-center items-start max-md:ml-0">
                <div className="flex items-center max-md:justify-center gap-4 ml-10 max-md:ml-0 w-full max-w-2xl">
                    <div className="h-1 w-full max-w-22 bg-blue-800 max-md:hidden"></div>
                    <p className="text-2xl font-ptc font-light">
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
            <ScrollStack
                useWindowScroll={true}
                smoothScroll={false}
                snap={false}
            >
                <ScrollStackItem itemClassName="!p-0 !bg-transparent">
                    <JurusanCard
                        image={tja}
                        title="TJA"
                        subtitle="Teknik Jaringan Akses"
                        description="Jurusan ini mempelajari cara menyalurkan informasi atau data dari penyedia layanan hingga sampai ke perangkat pengguna akhir, baik melalui media kabel maupun nirkabel"
                    />
                </ScrollStackItem>

                <ScrollStackItem itemClassName="!p-0 !bg-transparent">
                    <JurusanCard
                        image={rpl}
                        title="RPL"
                        subtitle="Rekayasa Perangkat Lunak"
                        description=" RPL berfokus pada logika pemrograman dan coding di balik layar agar sebuah aplikasi bisa berjalan"
                    />
                </ScrollStackItem>
                <ScrollStackItem itemClassName="!p-0 !bg-transparent">
                    <JurusanCard
                        image={pf}
                        title="RPL"
                        subtitle="Produksi Film,"
                        description="Jurusan ini fokus pada proses pembuatan karya audio-visual secara menyeluruh, mulai dari tahap perencanaan ide hingga video atau film siap tayang."
                    />
                </ScrollStackItem>
            </ScrollStack>
        </>
    )
}

export default Jurusan