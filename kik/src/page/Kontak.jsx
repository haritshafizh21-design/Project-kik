import Nav from "../components/Nav"

function Kontak({show}) {
    return (
        <>
        <Nav show={show}/>
            <div className="flex items-center justify-center h-screen">
                <h1 className="font-bold font-inter text-3xl">Kontak</h1>
            </div>
        </>
    )
}

export default Kontak