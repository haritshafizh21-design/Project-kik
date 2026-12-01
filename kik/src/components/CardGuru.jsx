function CardGuru({ items = [] }) {

    return (
        <>
        {items.map((item, index)=>{
            return(
                <div className="bg-stone-100 shadow-xl  rounded-xl overflow-hidden"  key={index}>
                   <img src={item.image} alt={item.nama} className="w-full object-cover  max-w-55 h-55  " /> 
                   <div className="p-2 m-3">
                    <h1 className="font-semibold font-inter text-3xs text-blue-950">{item.nama}</h1>
                    <p className="text-gray-500 font-ptc">{item.mapel}</p>
                   </div>
                </div>
            )
        })}
        </>
    )

}

export default CardGuru