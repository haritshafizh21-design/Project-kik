import Nav from "../components/Nav"

function InfoGuru({show}) {
    return (
        <>
        <Nav show={show}/>
            <div className="flex items-center justify-center h-screen">
                <h1 className="font-bold font-inter text-3xl">Info Guru</h1>
            </div>
        </>

    )
}

export default InfoGuru