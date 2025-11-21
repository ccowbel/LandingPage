"use client";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-16 py-8 bg-white border-b border-gray-200 shadow-sm">
      
     <div className="flex-shrink-0 ml-10">
  <img
    src="https://www.tomoro-coffee.id/img/icon7.2a9d4c28.png"
    alt="Tomoro Logo"
    className="h-10 w-auto"
  />
</div>


      {/* MENU di tengah */}
      <ul className="flex items-center justify-center flex-grow gap-20 text-[20px] font-medium text-gray-800">
        <li className="hover:text-orange-600 cursor-pointer duration-150">HOME</li>
        <li className="hover:text-orange-600 cursor-pointer duration-150">ABOUT</li>
        <li className="hover:text-orange-600 cursor-pointer duration-150">DOWNLOAD APP</li>
        <li className="hover:text-orange-600 cursor-pointer duration-150">TERMS</li>
        <li className="hover:text-orange-600 cursor-pointer duration-150">ANNOUNCEMENT</li>
      </ul>

      {/* placeholder kanan supaya menu tetap di tengah */}
      <div className="flex-shrink-0 w-0"></div>
    </nav>
  );
}
