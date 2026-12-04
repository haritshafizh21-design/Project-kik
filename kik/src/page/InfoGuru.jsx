import Nav from "../components/Nav"
import TechText from '../components/TechText';
import CardGuru from "../components/CardGuru"
import CardGuruManjang from "../components/CardGuruManjang"
import ArrGuru2 from "../assets/data"
import MapelNav from "../components/MapelNav"
import { useState } from "react"
import Footer from "../components/Footer";

function InfoGuru({ show }) {
    const [aktifL, aktifS] = useState("Semua");

    const forId = [
        'Semua',
        'Ipas dan Matematika',
        'Bahasa',
        'Agama',
        'Seni dan Olahraga',
        'Sejarah dan Pkn',
        'Informatika',
        'Kejuruan',
    ];

    const getFilteredGuru = () => {
        switch (aktifL) {
            case 'Semua':
                return ArrGuru2;
            case 'Ipas dan Matematika':
                return ArrGuru2.filter((guru) => ["IPAS", "Matematika"].includes(guru.mapel));
            case 'Bahasa':
                return ArrGuru2.filter((guru) => ["B. Indo", "B. Inggris"].includes(guru.mapel));
            case 'Agama':
                return ArrGuru2.filter((guru) => guru.mapel === "PAI");
            case 'Seni dan Olahraga':
                return ArrGuru2.filter((guru) => ["Senbud", "Olahraga"].includes(guru.mapel));
            case 'Sejarah dan Pkn':
                return ArrGuru2.filter((guru) => ["Sejarah", "PPKn"].includes(guru.mapel));
            case 'Informatika':
                return ArrGuru2.filter((guru) => guru.mapel === "Informatika");
            case 'Kejuruan':
                return ArrGuru2.filter((guru) => ["RPL", "TKJ", "TJA", "PF"].includes(guru.mapel));
            default:
                return ArrGuru2;
        }
    };

    const filteredGuruList = getFilteredGuru();

    const ArrGuru = [
        { name: "Anas, S.Ag., M.Pd", posisi: "Kepala sekolah", imageUrl: "https://placehold.co/400x400" },
        { name: "john doe", posisi: "null", imageUrl: "https://placehold.co/400x400" },
        { name: "john doe", posisi: "null ", imageUrl: "https://placehold.co/400x400" }
    ];

    return (
        <>
            <Nav show={show} />

            <div style={{ width: '100%', height: '480px', position: 'relative' }}>
                <TechText
                    text="Kenali Guru Kita"
                    fontWeight={600}
                    fontSize={100}
                    reveal="letter"
                    dashLength={4}
                    dashGap={2}
                    specks={15}
                    intro="assemble"
                    introDuration={2}
                    clickKick
                    guides={false}
                    fontFamily=""
                    letterSpacing={-0.05}
                    accentColor="currentColor"
                    reach={200}
                    softness={0.7}
                    lineStyle="dashed"
                    strokeWidth={1.5}
                    speed={1}
                    bounce={0.4}
                    selection
                    labels
                    color="currentColor"
                    align="center"
                    draggable
                    sweep
                />
            </div>

            <div className="flex flex-col gap-4 mt-38 m-12">
                <h2 className="text-4xl font-bold font-inter">Pimpinan sekolah</h2>
                <div className="grid grid-cols-3 max-md:grid-cols-1 gap-8 p-6">
                    <CardGuruManjang items={ArrGuru} />
                </div>
            </div>

            <div className="flex flex-col mt-12 m-12">
                <h2 className="text-4xl font-bold font-inter">Daftar pengajar</h2>
                <p className="mt-3 font-inter font-bold">
                    Jumlah guru ({aktifL}): {filteredGuruList.length}
                </p>
                <div className="flex flex-col">
                    <MapelNav 
                        categories={forId} 
                        activeCategory={aktifL} 
                        onSelectCategory={(category) => aktifS(category)} 
                    />
                </div>
                <div className="grid grid-cols-5 max-md:grid-cols-1 mt-8 gap-y-4">
                    <CardGuru key={aktifL} items={filteredGuruList} animated />
                </div>
            </div>
            <Footer/>
        </>
    );
}

export default InfoGuru;