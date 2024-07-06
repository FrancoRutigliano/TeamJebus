export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-gray-900 py-40">
      <img
        alt="imagen de fondo hero"
        src="/img/DSC_0336.JPG"
        className="absolute inset-0 -z-10 h-full w-full object-cover md:object-center opacity-70"
      />
      <div className="mx-auto max-w-7xl px-8">
        <div className="mx-auto max-w-xl pl-12 lg:mx-0">
          <p className="text-lg font-normal leading-8 text-white">
            PREPARATE PARA
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            CONQUISTAR
            <br /> TUS LÍMITES
          </h2>
          <p className="mt-4 text-md font-normal leading-8 text-white">
            Descubrí tu verdadero potencial. Cada entrenamiento es una
            oportunidad para superarte, aprender y crecer. Unite a esta
            familia,y lleva tu cuerpo y mente, más allá de lo que alguna vez
            creíste posible.
          </p>
          <button
            type="submit"
            className="flex-none rounded-full border-2 border-red-700 mt-4 px-3 py-2 text-sm font-bold text-white shadow-sm hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            UNITE AHORA
          </button>
        </div>
      </div>
    </div>
  );
}
