import Nav from "../components/Nav";
import sekolah from "../assets/sekolah.jpg"
import Footer from "../components/Footer";
import AnimatedContent from "../components/AnimatedContent";

export default function KontakSekolah({ show }) {

    const infoKontak = {
        whatsappNumber: "6282165126642",
        whatsappText: "Halo, saya ingin menanyakan informasi sekolah dan pendaftaran.",
        emailAddress: "smkn5telkombandaaceh@gmail.com",
        emailSubject: "Tanya Informasi Sekolah",
        emailBody: "Halo, saya ingin menyampaikan pertanyaan/permohonan administrasi.",
        phoneDisplay: "(0651) 7552314",
        phoneHref: "tel:06517552314",
        schoolImage: { sekolah },
        instagramHandle: "@smkn5telkombaceh",
        instagramUrl: "https://instagram.com/smkn5telkomaceh"
    };

    return (
        <div className="min-h-screen  text-slate-800 flex flex-col justify-between font-sans">


            <Nav show={show} />


            <main className="px-6 md:px-16 py-8 grow max-w-7xl mx-auto w-full">

                <div className="flex  items-center mb-6">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900">Kontak sekolah</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <AnimatedContent
                        direction="vertical"
                        distance={50}
                        duration={0.8}
                        delay={0.15}
                        ease="power3.out"
                        threshold={0.15}
                        reverse={false}
                    >
                        <div className="bg-[#0b1b3d] text-white p-6 rounded-2xl flex flex-col justify-between shadow-lg">
                            <div>
                                <span className="text-xs font-bold tracking-widest text-slate-400">01 / WHATSAPP</span>
                                <h3 className="text-lg font-semibold mt-3 mb-2">Chat dengan admin</h3>
                                <p className="text-sm font-medium text-slate-200 mb-3">Nomor segera tersedia</p>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Untuk informasi sekolah dan pendaftaran melalui WhatsApp.
                                </p>
                            </div>
                            <div className="mt-6">
                                <a
                                    href={`https://wa.me/${infoKontak.whatsappNumber}?text=${encodeURIComponent(infoKontak.whatsappText)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block text-center bg-white text-[#0b1b3d] font-semibold text-sm py-3 px-4 rounded-xl hover:bg-slate-100 transition shadow"
                                >
                                    Chat WhatsApp
                                </a>
                            </div>
                        </div>
                    </AnimatedContent>

                    <AnimatedContent
                        direction="vertical"
                        distance={50}
                        duration={0.8}
                        delay={0.3}
                        ease="power3.out"
                        threshold={0.15}
                        reverse={false}
                    >
                        <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between shadow-sm">
                            <div>
                                <span className="text-xs font-bold tracking-widest text-slate-400">02 / EMAIL</span>
                                <h3 className="text-lg font-semibold mt-3 mb-2 text-slate-900">Kirim pertanyaan Anda</h3>
                                <p className="text-sm font-semibold text-[#0b1b3d] break-all mb-3">
                                    {infoKontak.emailAddress}
                                </p>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Sampaikan pertanyaan, permohonan, atau kebutuhan administrasi.
                                </p>
                            </div>
                            <div className="mt-6">
                                <a
                                    href={`mailto:${infoKontak.emailAddress}?subject=${encodeURIComponent(infoKontak.emailSubject)}&body=${encodeURIComponent(infoKontak.emailBody)}`}
                                    className="block text-center bg-[#0b1b3d] text-white font-semibold text-sm py-3 px-4 rounded-xl hover:bg-[#152a56] transition shadow"
                                >
                                    Tulis email &rarr;
                                </a>
                            </div>
                        </div>
                    </AnimatedContent>

                    <AnimatedContent
  direction="vertical"
  distance={50}
  duration={0.8}
  delay={0.45}
  ease="power3.out"
  threshold={0.15}
  reverse={false}
>
                    <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between shadow-sm">
                        <div>
                            <span className="text-xs font-bold tracking-widest text-slate-400">03 / TELEPON</span>
                            <h3 className="text-lg font-semibold mt-3 mb-2 text-slate-900">Hubungi sekolah</h3>
                            <p className="text-sm font-semibold text-slate-900 mb-3">
                                {infoKontak.phoneDisplay}
                            </p>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Berbicara langsung dengan pihak sekolah melalui telepon.
                            </p>
                        </div>
                        <div className="mt-6">
                            <a
                                href={infoKontak.phoneHref}
                                className="block text-center bg-[#0b1b3d] text-white font-semibold text-sm py-3 px-4 rounded-xl hover:bg-[#152a56] transition shadow"
                            >
                                Telepon sekolah &rarr;
                            </a>
                        </div>
                    </div>
                    </AnimatedContent>

                </div>


                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <AnimatedContent
                        className="lg:col-span-2"
                        direction="vertical"
                        distance={50}
                        duration={0.8}
                        delay={0.6}
                        ease="power3.out"
                        threshold={0.15}
                        reverse={false}
                    >
                        <div className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-2xl flex flex-col md:flex-row gap-6 shadow-sm items-center">
                            <img
                                src={sekolah}
                                alt="Gedung Sekolah"
                                className="w-full md:w-56 h-48 object-cover rounded-xl border border-slate-100"
                            />
                            <div className="flex flex-col justify-center">
                                <span className="text-[11px] font-bold tracking-widest text-blue-600 mb-1">KUNJUNGI KAMI</span>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">Temukan kami di Banda Aceh</h3>
                                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                                    Jl. Stadion H. Dimurthala No. 5, Lampineung, Kota Baru, Kuta Alam, Banda Aceh, Aceh 23125
                                </p>
                                <a
                                    href="https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ82gIjjc3QDARcqafB7UNRSk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-semibold text-[#0b1b3d] hover:underline flex items-center gap-1"
                                >
                                    Lihat lokasi sekolah &rarr;
                                </a>
                            </div>
                        </div>
                    </AnimatedContent>


                    <AnimatedContent
                        direction="vertical"
                        distance={50}
                        duration={0.8}
                        delay={0.75}
                        ease="power3.out"
                        threshold={0.15}
                        reverse={false}
                    >
                        <div className="bg-[#FAF6F0] border border-orange-100 p-6 rounded-2xl flex flex-col justify-between shadow-sm">
                            <div>
                                <span className="text-[11px] font-bold tracking-widest text-slate-500 mb-1 block">SEBELUM BERKUNJUNG</span>
                                <h3 className="text-base font-bold text-slate-900 mb-2">Rencanakan kunjungan Anda</h3>
                                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                                    Silakan hubungi sekolah terlebih dahulu untuk memastikan jam layanan dan membuat janji kunjungan.
                                </p>
                            </div>
                            <div>
                                <span className="text-xs text-slate-500 block mb-1">Instagram</span>
                                <a
                                    href={infoKontak.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-bold text-slate-900 hover:text-blue-600 transition"
                                >
                                    {infoKontak.instagramHandle}
                                </a>
                            </div>
                        </div>
                    </AnimatedContent>

                </div>


            </main>

            <footer>
                <Footer />
            </footer>


        </div>
    );
}