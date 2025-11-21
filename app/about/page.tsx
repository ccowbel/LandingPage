import Image from "next/image";

export default function AboutPage() {
  return (
    <div
      className="w-full bg-cover bg-center bg-no-repeat py-10 px-6 md:px-"
      style={{
        backgroundImage: "url('/mnt/data/afa9823c-8b2c-4673-ba03-c6de4392e126.png')",
      }}
    >
 <div className="flex flex-col md:flex-row items-center justify-between">


        
<div className="absolute top-95 left-30 max-w-xl text-left scale-105">
  <img
    src="/atashey.png"     
    alt="Icon"
    className="w-15 -mb-4 -ml-12"
  />

  <h1 className="text-5xl md:text-4xl font-bold leading-tight mb-8">
    HEY! <br /> ENJOY YOUR COFFEE TIME
  </h1>
  <p className="text-gray-900 text-lg md:text-l mb-8 leading-relaxed">
    100% ARABICA COFFEE <br /> FRESHLY ROASTED & BREWED
  </p>
  <h1 className="text-5xl md:text-4xl font-bold leading-tight mb-6">
    @TOMORO
  </h1>
</div>


        {/* RIGHT IMAGE */}
      <div className="mt-0 md:ml-50 md:mt-20">


  <img
    src="https://www.tomoro-coffee.id/img/icon1.10800737.png"
    alt="Tomoro Cup"
    className="w-[20px] md:w-[1400px] h-auto object-contain"
  />
</div>


      </div>
    </div>
  );
}
