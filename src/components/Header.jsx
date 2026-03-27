import { useState } from "react"
const Header = () => {
  const[open , setOpen] = useState(false)
  const[pluse , setPluse] = useState(false)
  const[pluse1 , setPluse1] = useState(false)
  const[pluse2 , setPluse2] = useState(false)
  const[pluse3 , setPluse3] = useState(false)
  return (
    <div className="bg-[url('../a.jpg')]  bg-center min-h-screen">
        <header className="grid grid-cols-4 grid-flow-row bg-[#051922] w-full h-full justify-center items-center">
            <div>
                <img src="../logo1.png" className="w-[45%] h-[75%] p-5 ml-28 max-[1025px]:w-full max-[1025px]:h-full max-[1025px]:mx-0!"/>
            </div>

            <div>

               <section className="flex flex-nowrap gap-2 text-gray-900 font-medium max-[1025px]:hidden! max-[640px]:hidden">

                <div className="relative group">
                 <button type="button" id="list" className="flex items-center cursor-pointer hover:text-amber-500 duration-500 text-white pb-2">
                   Home
                 </button>
                 <ul id="showlist" className="dropdown absolute hidden bg-white w-40 text-gray-700 cursor-pointer group-hover:block p-2.5">
                   <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Static Home</a></li>
                   <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Slider Home</a></li>
                 </ul>
               </div>

                <a href="#" className="ml-10 text-white no-underline! hover:text-amber-500 duration-500">About</a>

                <div className="relative ml-10 group">
                  <button type="button" id="list1" className="flex items-center pb-2 cursor-pointer hover:text-amber-500 duration-500 text-white">
                  Pages
                   </button>
                     <ul id="showlist1" className="dropdown absolute hidden bg-white w-40 text-gray-700 cursor-pointer group-hover:block">
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">404 Pages</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">About</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Cart</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Check Out</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Contact</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">News</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Shop</a></li>
                    </ul>
                </div>
        
                <div className="relative ml-10 group">
                  <button type="button"  id="list1" className="flex items-center pb-2 cursor-pointer hover:text-amber-500 duration-500 text-white">
                  News
                   </button>
                     <ul id="showlist1" className="dropdown absolute hidden bg-white w-40 text-gray-700 cursor-pointer group-hover:block">
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">News</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Single News</a></li>
                    </ul>
                </div>


              <a href="#" className="ml-10 text-white no-underline! hover:text-amber-500">Contact</a>

              <div className="relative ml-10 group">
                  <button type="button"  id="list1" className="flex items-center pb-2 cursor-pointer hover:text-amber-500 duration-500 text-white">
                  Shop
                   </button>
                     <ul id="showlist1" className="dropdown absolute hidden bg-white w-40 text-gray-700 cursor-pointer group-hover:block">
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Shop</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Check Out</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Blog</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Single Product</a></li>
                      <li className="m-2 hover:bg-gray-100 hover:text-amber-500 duration-500"><a href="#">Cart</a></li>
                    </ul>
                </div>

              </section>

            </div>

            <div className="flex ml-64 gap-4"> 
              <a href="#"><i className="bi bi-cart-fill text-white hover:text-amber-500 duration-500 max-[1025px]:hidden"></i></a>
              <a href="#" className="max-[1025px]:block! max-[1025px]:-translate-x-34 max-[700px]:-translate-x-54"><i className="bi bi-search text-white hover:text-amber-500 duration-500"></i></a>
            </div>

<div className="relative hidden max-[1025px]:block">

<button type="button" className="p-2 bg-amber-500 text-black rounded cursor-pointer" onClick={() => setOpen(!open)} aria-expanded={open}>

{open ? <i className="bi bi-x text-[20px] w-8" /> : <i className="bi bi-justify text-[20px] w-8" />}

</button>

{open && (

<div className="absolute right-0 top-full mt-2 w-screen bg-[#051922] text-white shadow z-50"  data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1000">

<div className="flex flex-nowrap flex-row w-screen! justify-around px-4 py-2 border-b border-white hover:bg-gray-800 cursor-pointer duration-500">
<a href="#" className="">Home</a>
<span><button type="button" className="w-8 h-8 bg-gray-700 border border-white cursor-pointer text-white rounded" onClick={() => setPluse(!pluse)} aria-expanded={pluse}>

{pluse ? "-" :"+"}

</button></span>
</div>
{pluse && (
  <>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">STATIC HOME</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">SLIDER HOME</a>
  </>
)}

<a href="#" className="block px-4 py-2 border-b border-white text-center hover:bg-gray-800">About</a>

<div className="flex flex-nowrap flex-row w-screen! justify-around px-4 py-2 border-b border-white hover:bg-gray-800 cursor-pointer duration-500">
<a href="#" className="">Pages</a>
<span><button type="button" className="w-8 h-8 bg-gray-700 border border-white cursor-pointer text-white rounded" onClick={() => setPluse1(!pluse1)} aria-expanded={pluse1}>

{pluse1 ? "-" :"+"}

</button></span>
</div>
{pluse1 && (
  <>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">404 PAGE</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">ABOUT</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">CART</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">CHECK OUT</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">CONTACT</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">NEWS</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">SHOP</a>
  </>
)}

<div className="flex flex-nowrap flex-row w-screen! justify-around px-4 py-2 border-b border-white hover:bg-gray-800 cursor-pointer duration-500">
<a href="#" className="">News</a>
<span><button type="button" className="w-8 h-8 bg-gray-700 border border-white cursor-pointer text-white rounded" onClick={() => setPluse2(!pluse2)} aria-expanded={pluse2}>

{pluse2 ? "-" :"+"}

</button></span>
</div>
{pluse2 && (
  <>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">NEWS</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">SINGLE NEWS</a>
  </>
)}

<a href="#" className="block px-4 py-2 text-center hover:bg-gray-800 border-b border-white">Contact</a>

<div className="flex flex-nowrap flex-row w-screen! justify-around px-4 py-2 border-b border-white hover:bg-gray-800 cursor-pointer duration-500">
<a href="#" className="">Shop</a>
<span><button type="button" className="w-8 h-8 bg-gray-700 border border-white cursor-pointer text-white rounded" onClick={() => setPluse3(!pluse3)} aria-expanded={pluse3}>

{pluse3 ? "-" :"+"}

</button></span>
</div>
{pluse3 && (
  <>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">SHOP</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">CHECK OUT</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">SINGLE PRODUCT</a>
  <a href="#" className="block text-center py-2 border-b border-white hover:bg-gray-800 hover:text-amber-500 duration-500">CART</a>
  </>
)}

<a href="#" className="block px-4 py-2 text-center hover:bg-gray-800 hover:text-amber-500 duration-500"><i className="bi bi-cart-fill"></i></a>

</div>

)}

</div>

        </header>



        <center className=" my-28 max-[1025px]:mt-64">
          <p className="my-4 text-2xl">Fresh & Organic</p>
          <h1 className="text-6xl">Delicious Seasonal Fruits</h1>
          <div className="flex flex-nowrap gap-6 justify-center items-center my-16 text-black">
            <button type="button" className="bg-amber-500 p-2 w-40 rounded-3xl hover:bg-black hover:text-amber-500 hover:duration-500 cursor-pointer">Fruit Collection</button>
            <button type="button" className="bg-transparent w-40 border-2 border-amber-500 p-2 rounded-3xl hover:bg-amber-500 hover:text-white hover:duration-500 cursor-pointer">Contact Us</button>
          </div>
        </center>
    </div>
  )
}

export default Header