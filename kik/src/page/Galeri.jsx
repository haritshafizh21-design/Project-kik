import Nav from "../components/Nav"
import CardGaleri from "../components/GaleriCard"
import MapelNav from "../components/MapelNav";
import { useState } from "react";
import Footer from "../components/Footer";
import galleryItems from "../assets/galleryData";

const categories = [
    "semua",
    "prestasi",
    "kegiatan",
    "akademik",
];

function Galeri({ show }) {
    const [aktifL, aktifS] = useState("semua");
    const filteredList = galleryItems.filter(
        (item) => aktifL === "semua" || item.category === aktifL
    );

    return (
        <>
            <Nav show={show} />
            <main className="mt-34 pb-12">
                <header className="mx-auto max-w-7xl px-5 pt-12 md:px-8">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="font-inter text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                                Galeri sekolah
                            </h2>
                            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">
                                Momen belajar, berkarya, dan berprestasi di SMKN 5 Telkom.
                            </p>
                        </div>
                        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
                            <span className="font-bold text-[#0b1b3d]">{filteredList.length}</span>
                            momen ditampilkan
                        </p>
                    </div>
                    <MapelNav
                        categories={categories}
                        activeCategory={aktifL}
                        onSelectCategory={(category) => aktifS(category)}
                    />
                </header>
                <CardGaleri
                    items={filteredList}
                    className="mx-auto max-w-7xl px-5 pb-12 md:px-8"
                />
            </main>
            <Footer/>
        </>
    )
}

export default Galeri