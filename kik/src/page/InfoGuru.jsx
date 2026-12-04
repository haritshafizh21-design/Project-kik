import Nav from "../components/Nav"
import TechText from '../components/TechText';
import CardGuru from "../components/CardGuru"
import CardGuruManjang from "../components/CardGuruManjang"
import ArrGuru2 from "../assets/data"

function InfoGuru({ show }) {

    const ArrGuru = [
        { name: "john doe", posisi: "Kepala sekolah", imageUrl: "https://placehold.co/400x400" },
        { name: "john doe", posisi: "Wakil kepala sekolah", imageUrl: "https://placehold.co/400x400" },
        { name: "john doe", posisi: "Wali kelas", imageUrl: "https://placehold.co/400x400" }
   
    ]




    return (
        <>
            <Nav show={show} />



            <div style={{ width: '100%', height: '480px', position: 'relative' }}>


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
            </div>
            <div className="flex flex-col  gap-4 mt-38 m-12">
                <h2 className="text-4xl font-bold font-inter">Pimpinan sekolah</h2>
                <div className="grid grid-cols-3 max-md:grid-cols-1 gap-8 p-6">
                    <CardGuruManjang items={ArrGuru} />
                </div>
            </div>
            <div className="flex flex-col  mt-18 m-12">
                <h2 className="text-4xl font-bold font-inter">daftar pengajar</h2>
                <p className="mt-3 font-inter font-bold">Jumlah guru: {ArrGuru2.length}</p>
                <div className="grid grid-cols-5 max-md:grid-cols-1 mt-8 gap-y-4">
                    <CardGuru items={ArrGuru2} />
                </div>
            </div>
        </>

    )
}

export default InfoGuru