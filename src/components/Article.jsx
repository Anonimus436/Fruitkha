const Article = () => {
  return (
    <center>

    <div className="grid grid-cols-3 gap-2 bg-gray-200 max-[1025px]:grid-cols-2 max-[640px]:grid-cols-1">
            <span class="icon-link my-16" href="#">
             <i class="bi bi-truck p-2 mx-2.5 border-2 border-dotted rounded-full text-amber-500 border-amber-500"></i>
             <label className="text-2xl font-bold">Free Shipping</label>
             <p className="ml-12">When order over $75</p>
           </span>
            
             <span class="icon-link my-16" href="#">
             <i class="bi bi-telephone-fill p-2 mx-2.5 border-2 border-dotted rounded-full text-amber-500 border-amber-500"></i>
             <label className="text-2xl font-bold">24/7 Support</label>
             <p className="ml-10">Get support all day</p>
           </span>

            <span class="icon-link my-16" href="#">
             <i class="bi bi-arrow-repeat p-2 mx-2.5 border-2 border-dotted rounded-full text-amber-500 border-amber-500"></i>
             <label className="text-2xl font-bold">Refund</label>
             <p className="ml-36">Get refund within 3 days!</p>
           </span>
          </div>

          <div className="my-28">
            <h1 className="text-4xl font-extrabold my-4"><span className="text-amber-500">Our</span> Products</h1>
            <hr className="w-15 h-5 text-amber-500" />
            <p className="w-140 text-gray-700 max-[1025px]:w-full!">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid, fuga quas itaque eveniet beatae optio.</p>
           
            <main className="grid grid-cols-3 mx-32 gap-5 my-14 max-[1025px]:grid-cols-2 max-[640px]:grid-cols-1 max-[1025px]:min-w-full max-[1025px]:mx-0!">

              <div className="shadow-2xl hover:shadow-none hover:duration-500">
                <img src="../product-img-1.jpg" className="w-70 h-70 hover:cursor-pointer"/>
                <h3 className="my-2 text-[20px] font-bold">Strawberry</h3>
                <p className="text-gray-700 font-bold">Per Kg</p>
                <h2 className="my-3 text-3xl font-bold">85$</h2>
                <button type="button" className="bg-amber-500 my-4 mb-10! font-medium text-white rounded-3xl p-2.5 hover:bg-[#051922] hover:text-amber-500 group hover:duration-500 cursor-pointer"><i className="bi bi-cart-fill text-white p-1 group-hover:text-amber-500"></i>Add to Cart</button>
              </div>

               <div className="shadow-2xl hover:shadow-none hover:duration-500">
                <img src="../product-img-2.jpg" className="w-70 h-70 hover:cursor-pointer"/>
                <h3 className="my-2 text-[20px] font-bold">Berry</h3>
                <p className="text-gray-700 font-bold">Per Kg</p>
                <h2 className="my-3 text-3xl font-bold">70$</h2>
                <button type="button" className="bg-amber-500 my-4 mb-10! font-medium text-white rounded-3xl p-2.5 hover:bg-[#051922] hover:text-amber-500 group hover:duration-500 cursor-pointer"><i className="bi bi-cart-fill text-white p-1 group-hover:text-amber-500"></i>Add to Cart</button>
               </div>

                <div className="shadow-2xl hover:shadow-none hover:duration-500">
                <img src="../product-img-3.jpg" className="w-70 h-70 hover:cursor-pointer"/>
                <h3 className="my-2 text-[20px] font-bold">Lemon</h3>
                <p className="text-gray-700 font-bold">Per Kg</p>
                <h2 className="my-3 text-3xl font-bold">35$</h2>
                <button type="button" className="bg-amber-500 my-4 mb-10! font-medium text-white rounded-3xl p-2.5 hover:bg-[#051922] hover:text-amber-500 group hover:duration-500 cursor-pointer"><i className="bi bi-cart-fill text-white p-1 group-hover:text-amber-500"></i>Add to Cart</button>
                </div>

            </main>
          </div>


          <div className="grid grid-cols-2 gap-5 text-left bg-gray-100 max-[1025px]:grid-cols-1">
            <label  className="relative">
              <img src="../a.jpg"/>
              <span className="absolute top-20 left-40 shadow-amber-500 w-24 h-24 bg-amber-500 rounded-full flex flex-col items-center justify-center font-bold text-[20px]">30%<p className="font-normal! text-[15px]!">off per kg</p></span>
            </label>

            <article className="mt-16">
              <h1 className="text-4xl font-bold"><span className="text-amber-500">Deal</span> of the month</h1>
              <h3 className="text-2xl my-2">Hikan Strwaberry</h3>
              <p className="text-gray-700 w-145 my-4 max-[1025px]:w-full!">Quisquam minus maiores repudiandae nobis, minima saepe id, fugit ullam similique! Beatae, minima quisquam molestias facere ea. Perspiciatis unde omnis iste natus error sit voluptatem accusant</p>

              <main className="flex flex-nowrap gap-2 my-5">
                <div className="border-2 border-amber-500 text-center py-2.5 px-5">
                  <h3 className="text-2xl font-bold text-amber-500">00</h3>
                  <p>Days</p>
                </div>

                <div className="border-2 border-amber-500 text-center py-2.5 px-4.5">
                  <h3 className="text-2xl font-bold text-amber-500">00</h3>
                  <p>Hours</p>
                </div>

                <div className="border-2 border-amber-500 text-center py-2.5 px-5">
                  <h3 className="text-2xl font-bold text-amber-500">00</h3>
                  <p>Mins</p>
                </div>

                <div className="border-2 border-amber-500 text-center py-2.5 px-5">
                  <h3 className="text-2xl font-bold text-amber-500">00</h3>
                  <p>Secs</p>
                </div>
              </main>

            <button type="button" className="bg-amber-500 my-4 mb-10! font-medium text-white rounded-3xl p-2.5 hover:bg-[#051922] hover:text-amber-500 group hover:duration-500 cursor-pointer"><i className="bi bi-cart-fill text-white p-1 group-hover:text-amber-500"></i>Add to Cart</button>
            </article>
          </div>

    </center>
  )
}

export default Article