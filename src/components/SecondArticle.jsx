const SecondArticle = () => {
  return (
<>
     <div className="grid grid-cols-2 gap-5 text-left mx-16 max-[1025px]:grid-cols-1">

            <div className="my-24">
              <video controls preload="metadata" playsinline  src="../vedio.mp4" width="90%" className="h-full rounded-bl-3xl rounded-tr-3xl">
              </video>
            </div>

            <article className="mt-16">
              <p className="text-gray-600 font-bold">Since Year 1999</p>
              <h1 className="text-4xl font-bold">We are <span className="text-amber-500">Fruitkha</span></h1>
              <p className="text-gray-700 w-145 my-4 max-[1025px]:w-full!">Etiam vulputate ut augue vel sodales. In sollicitudin neque et massa porttitor vestibulum ac vel nisi. Vestibulum placerat eget dolor sit amet posuere. In ut dolor aliquet, aliquet sapien sed, interdum velit. Nam eu molestie lorem.</p>
              <p className="text-gray-700 w-145 my-4 max-[1025px]:w-full!">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente facilis illo repellat veritatis minus, et labore minima mollitia qui ducimus</p>

            <button type="button" className="bg-amber-500 my-4 mb-10! font-medium text-white rounded-3xl p-2.5 hover:bg-[#051922] hover:text-amber-500 group hover:duration-500 cursor-pointer">Know more</button>
            </article>
          </div>

         
          <div className="w-full bg-[url('../product-img-1.jpg')]  bg-right bg-no-repeat bg-gray-100 pt-16! my-16">
            <h1 className="mx-20 p-2 text-5xl font-bold">December sale is on!</h1>
            <h2 className="mx-20 p-2 text-5xl font-bold">with big <span className="text-amber-500">Discount...</span></h2>
            <h2 className="mx-20 p-2 text-[25px]">Sale!<span className="text-amber-500 p-2.5 font-bold text-5xl!">50% <label className="text-black! text-[25px]! font-normal!">off</label></span><p className="text-[25px]">Upto</p></h2>
            <button type="button" className="bg-amber-500 my-4 mx-20 mb-10! font-medium text-white rounded-3xl p-2.5 hover:bg-[#051922] hover:text-amber-500 group hover:duration-500 cursor-pointer">Shop Now</button>
          </div>

         <center>

          <div className="my-28">
            <h1 className="text-4xl font-extrabold my-4"><span className="text-amber-500">Our</span> News</h1>
            <hr className="w-15 h-5 text-amber-500" />
            <p className="w-140 text-gray-700 max-[1025px]:w-full!">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid, fuga quas itaque eveniet beatae optio.</p>
           
            <main className="grid grid-cols-3 mx-32 gap-5 my-14 max-[1025px]:grid-cols-2 max-[640px]:grid-cols-1 max-[1025px]:min-w-full max-[1025px]:mx-0!">

            <a href="#">
              <div className="shadow-2xl h-auto hover:shadow-none hover:duration-500 text-start rounded-2xl">
                <img src="../fruit1.png" className="w-full h-auto object-cover hover:cursor-pointer rounded-t-2xl"/>
                <h3 className="my-2 p-2 text-[20px] font-bold w-[80%]">You will vainly look for fruit on it in autumn</h3>
                <div className="flex flex-nowrap flex-row gap-5 text-gray-600">
                  <div><i className="bi bi-person-fill p-2"></i><span>Admin</span></div>
                  <div><i className="bi bi-calendar-fill p-2"></i><span>27 December , 2019</span></div>
                </div>
                <p className="text-gray-700 w-[96%] my-4 p-2">Vivamus lacus enim, pulvinar vel nulla sed, scelerisque rhoncus nisi. Praesent vitae mattis nunc, egestas viverra eros</p>
                <a className="p-2 block pb-7! text-gray-900 font-bold w-30 hover:text-amber-500 group hover:duration-500" href="#">
                  read more
                  <i className="bi bi-caret-right-fill group-hover:text-amber-500"></i>
                </a>
              </div>
            </a>

            <a href="#">
                <div className="shadow-2xl h-auto hover:shadow-none hover:duration-500 text-start rounded-2xl">
                <img src="../fruit3.png" className="w-full h-auto object-cover hover:cursor-pointer rounded-t-2xl"/>
                <h3 className="my-2 p-2 text-[20px] font-bold w-[80%]">A man's worth has its season , like tomato</h3>
                <div className="flex flex-nowrap flex-row gap-5 text-gray-600">
                  <div><i className="bi bi-person-fill p-2"></i><span>Admin</span></div>
                  <div><i className="bi bi-calendar-fill p-2"></i><span>27 December , 2019</span></div>
                </div>
                <p className="text-gray-700 w-[96%] my-4 p-2">Vivamus lacus enim, pulvinar vel nulla sed, scelerisque rhoncus nisi. Praesent vitae mattis nunc, egestas viverra eros</p>
                <a className="p-2 block pb-7! text-gray-900 font-bold w-30 hover:text-amber-500 group hover:duration-500" href="#">
                  read more
                  <i className="bi bi-caret-right-fill group-hover:text-amber-500"></i>
                </a>
              </div>
            </a>

            <a href="#">
               <div className="shadow-2xl h-auto hover:shadow-none hover:duration-500 text-start rounded-2xl">
                <img src="../fruit2.png" className="w-full h-49 object-cover hover:cursor-pointer rounded-t-2xl"/>
                <h3 className="my-2 p-2 text-[20px] font-bold w-[80%]">Good thoughts bear good fresh juicy fruit</h3>
                <div className="flex flex-nowrap flex-row gap-5 text-gray-600">
                  <div><i className="bi bi-person-fill p-2"></i><span>Admin</span></div>
                  <div><i className="bi bi-calendar-fill p-2"></i><span>27 December , 2019</span></div>
                </div>
                <p className="text-gray-700 w-[96%] my-4 p-2">Vivamus lacus enim, pulvinar vel nulla sed, scelerisque rhoncus nisi. Praesent vitae mattis nunc, egestas viverra eros</p>
                <a className="p-2 block pb-7! text-gray-900 font-bold w-30 hover:text-amber-500 group hover:duration-500" href="#">
                  read more
                  <i className="bi bi-caret-right-fill group-hover:text-amber-500"></i>
                </a>
              </div>
            </a>
            </main>
          </div>

            <button type="button" className="bg-amber-500 my-4 mb-10! font-medium text-white rounded-3xl p-2.5 hover:bg-[#051922] hover:text-amber-500 group hover:duration-500 cursor-pointer">More News</button>

          </center>
</>
  )
}

export default SecondArticle