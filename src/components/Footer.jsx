const Footer = () => {
  return (
    <div className="bg-[#051922] text-white p-28">
    <div className="grid grid-cols-4 gap-5 max-[1025px]:grid-cols-3 max-[850px]:grid-cols-2 max-[640px]:grid-cols-1">
        <div className="">
            <h2 className="text-2xl mb-4">About us</h2>
            <hr className="w-10 text-amber-500 h-2"/>
            <p>Ut enim ad minim veniam perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae.</p>
        </div>

        <div className="">
            <ul>
                <li className="text-2xl mb-4">Get in Touch</li>
                <hr className="w-10 text-amber-500 h-2"/>
                <li>34/8, East Hukupara, Gifirtok, Sadan.</li>
                <li className="my-2">support@fruitkha.com</li>
                <li>+00 111 222 3333</li>
            </ul>
        </div>

        <div className="mx-5!">
            <ul>
                <li className="text-2xl mb-4">Pages</li>
                <hr className="w-10 text-amber-500 h-2"/>
                <li><a href="" className="hover:text-amber-500 hover:duration-500"><i class="bi bi-caret-right-fill text-amber-500"></i>Home</a></li>               
                <li><a href="" className="hover:text-amber-500 hover:duration-500 block my-2"><i class="bi bi-caret-right-fill text-amber-500"></i>About</a></li>
                <li><a href="" className="hover:text-amber-500 hover:duration-500"><i class="bi bi-caret-right-fill text-amber-500"></i>Shop</a></li>
                <li><a href="" className="hover:text-amber-500 hover:duration-500 block my-2"><i class="bi bi-caret-right-fill text-amber-500"></i>News</a></li>
                <li><a href="" className="hover:text-amber-500 hover:duration-500"><i class="bi bi-caret-right-fill text-amber-500"></i>Contact</a></li>
            </ul>
        </div>

        <div className="mx-0!">
             <h2 className="text-2xl mb-4">Subscribe</h2>
            <hr className="w-10 text-amber-500 h-2"/>
            <p>Subscribe to our mailing list to get the latest updates.</p>
            <form className="my-5">
                <input type="email" className="p-3 bg-cyan-950 rounded-tl-2xl rounded-bl-2xl" placeholder=" Email" required/>
                <button type="submit" className="p-3 mx-1 bg-cyan-950 text-amber-500 cursor-pointer hover:bg-amber-500 hover:text-cyan-950 hover:duration-500"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-send-fill" viewBox="0 0 16 16">
                <path d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471z"/>
                </svg></button>
            </form>
        </div>
    </div>

     <hr className="w-full text-gray-700 mt-20"/>

     <main className="grid grid-cols-2 mt-10 max-[700px]:grid-cols-1">

        <div>
            Copyrights © 2019 - <span className="text-amber-500 font-bold">Imran Hossain</span>, All Rights Reserved.
            <p>Distributed By - <span className="text-amber-500 font-bold">Themewagon</span></p>
        </div>

        <div className="flex flex-nowrap flex-row gap-8 justify-end max-[700px]:mt-10">
            <a href="#" className="hover:text-amber-500 hover:duration-500"><i class="bi bi-facebook"></i></a>
            <a href="#" className="hover:text-amber-500 hover:duration-500"><i class="bi bi-twitter"></i></a>
            <a href="#" className="hover:text-amber-500 hover:duration-500"><i class="bi bi-instagram"></i></a>
            <a href="#" className="hover:text-amber-500 hover:duration-500"><i class="bi bi-linkedin"></i></a>
        </div>

     </main>

   </div>
  )
}

export default Footer