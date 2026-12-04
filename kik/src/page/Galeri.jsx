import Nav from "../components/Nav"
import CardGaleri from "../components/GaleriCard"
import MapelNav from "../components/MapelNav";
import { useState } from "react";
import Footer from "../components/Footer";

function Galeri({ show }) {

    const dummyGaleri = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1000&auto=format&fit=crop",
            kategori: "KEGIATAN",
            judul: "Praktik Jaringan Fiber Optik",
            deskripsi: "Siswa jurusan Teknik Jaringan Akses Telekomunikasi sedang melakukan praktik penyambungan kabel di lab."
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop",
            kategori: "PRESTASI",
            judul: "Juara 1 LKS Tingkat Provinsi",
            deskripsi: "Tim perwakilan SMKN 5 Telkom berhasil meraih medali emas pada bidang lomba IT Network Systems Administration."
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1000&auto=format&fit=crop",
            kategori: "KEGIATAN",
            judul: "Upacara Bendera Hari Senin",
            deskripsi: "Kegiatan rutin upacara bendera yang diikuti oleh seluruh warga sekolah dengan tertib dan khidmat."
        },
        {
            id: 5,
            image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop",
            kategori: "KEGIATAN",
            judul: "Kunjungan Industri Telekomunikasi",
            deskripsi: "Pengenalan dunia kerja nyata dan infrastruktur jaringan langsung bersama praktisi industri profesional."
        },
        {
            id: 6,
            image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop",
            kategori: "AKADEMIK",
            judul: "lorem ipsum door sit emet",
            deskripsi: "Pengenalan dunia kerja nyata dan infrastruktur jaringan langsung bersama praktisi industri profesional."
        },
    ];

    const [aktifL, aktifS] = useState("semua");

const forId = [
    "semua",
    "prestasi",
    "kegiatan",
    "akademik",
];

const filtered = () => {
    switch (aktifL) {
        case "semua":
            return dummyGaleri;

        case "prestasi":
            return dummyGaleri.filter(
                (galeri) => galeri.kategori === "PRESTASI"
            );

        case "kegiatan":
            return dummyGaleri.filter(
                (galeri) => galeri.kategori === "KEGIATAN"
            );

        case "akademik":
            return dummyGaleri.filter(
                (galeri) => galeri.kategori === "AKADEMIK"
            );

        default:
            return dummyGaleri;
    }
};

const filteredList = filtered();

    return (
        <>
            <Nav show={show} />
            <div className="mt-34">
                <div className="p-4 mt-15 m-5">
                    <h2 className="font-bold font-inter text-4xl">Galeri sekolah</h2>
                    <p className="font-ptc font-semibold ">Jumlah item:{dummyGaleri.length}</p>
                    <MapelNav
                        categories={forId}
                        activeCategory={aktifL}
                        onSelectCategory={(category) => aktifS(category)}
                    />
                </div>
                <div className=" grid grid-cols-4 max-md:grid-cols-1 gap-y-6">
                    <CardGaleri items={filteredList} />
                </div>
            </div>
            <Footer/>
        </>
    )
}

export default Galeri