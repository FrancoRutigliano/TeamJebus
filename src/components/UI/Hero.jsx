import Sidebar from "./Sidebar";

export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-gray-900 py-40">
      <img
        alt="imagen de fondo hero"
        src="/img/DSC_0336.JPG"
        className="absolute inset-0 -z-10 h-full w-full object-cover md:object-center opacity-70"
      />
      <div className="mx-auto max-w-7xl px-8">
        <div className="mx-auto max-w-lg pl-12 lg:mx-0">
          <div className="lg:mx-auto flex flex-col justify-start">
            <p className="text-sm lg:text-xl italic font-normal text-white">
              PREPARATE PARA
            </p>
            <h2 className="text-3xl lg:text-7xl italic font-bold text-white">
              CONQUISTAR
              <br /> TUS LÍMITES
            </h2>
            <p className="mt-4 text-sm lg:text-md leading-6 font-normal text-white">
              Descubrí tu verdadero potencial. Cada entrenamiento es una
              oportunidad para superarte, aprender y crecer. Unite a esta
              familia, y lleva tu cuerpo y mente, más allá de lo que alguna vez
              creíste posible.
            </p>
          </div>
          <button
            type="submit"
            className="flex gap-2 rounded-full border-2 border-red-600 mt-4 px-3 py-2 text-sm font-bold text-white shadow-sm hover:bg-white hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            UNITE AHORA{" "}
            <img src="/icons/rightarrow.svg" width={20} height={20}></img>
          </button>
        </div>
      </div>
      <div className="text-white bg-red-600 rounded-tl-2xl rounded-bl-2xl px-2 py-6 flex flex-col justify-center fixed right-0 top-80">
        <Sidebar />
      </div>
    </div>
  );
}
