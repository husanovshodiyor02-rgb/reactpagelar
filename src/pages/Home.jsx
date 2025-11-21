import axios from 'axios'
import React, { useEffect, useState } from 'react'
const Home = () => {
const [shodiyor, salomShodiyor] = useState([])

useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((nimadir) =>
        {
            console.log("Keldi:", nimadir.data.products);
            salomShodiyor(nimadir.data.products);
          })
      .catch((nima) => console.log(nima, "Xatolik"));
}, [])


  return (
    <div>
        <main className='grid grid-cols-1 md:grid-cols-2 gap-5 my-10'>
            {
                shodiyor.map((ozim) => {
                    return (
                      <div
                        key={ozim.id}
                        className="border border-[#707ddf] hover:bg-[#b9fbed] transition-transform duration-500 ease-in-out hover:scale-103 rounded-xl p-3 mx-10"
                      >
                        <h1 className="text-xl font-semibold text-[#444040]">
                          {ozim.title}
                        </h1>
                        <h2 className="text-base font-semibold text-[gray]">
                          {ozim.description}
                        </h2>
                        <h3 className="text-lg font-semibold text-[#444040] pt-2">
                          {ozim.category}
                        </h3>

                        <div className="flex items-center gap-8 border border-[#eeee22] w-50 py-1 px-3 rounded-[9px] mt-2">
                          <p className="text-base font-semibold text-[gray]">
                            {ozim.discountPercentage}
                          </p>
                          <p className="text-base font-semibold text-[gray]">
                            {ozim.rating}
                          </p>
                          <p className="text-base font-semibold text-[gray]">
                            {ozim.stock}
                          </p>
                        </div>

                        <div>
                          <h1 className="text-xl font-semibold text-black">
                            Brand
                          </h1>
                          <h2 className="text-lg font-semibold text-[#444040]">
                            {ozim.brand}
                          </h2>
                          <h2 className="text-lg font-semibold text-[#444040]">
                            {ozim.sku}
                          </h2>
                        </div>
                      </div>
                    );
                })
            }
        </main>
    </div>
  )
}

export default Home