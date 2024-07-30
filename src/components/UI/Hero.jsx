import { Element, Link } from "react-scroll";

export default function Hero() {
  return (
    <Element name="home">
      <div className="relative isolate overflow-hidden bg-gray-900 py-48">
        <img
          alt="imagen de fondo hero"
          src="/img/fondos/PRUEBAS WEB JEBUS 1-05.jpg"
          className="absolute inset-0 -z-10 h-full w-full object-cover md:object-center"
        />
        <div className="mx-auto max-w-7xl px-8">
          <div className="mx-auto max-w-lg lg:pl-12 lg:mx-0">
            <div className="lg:mx-auto flex flex-col justify-start">
              <p className="text-sm lg:text-xl italic font-normal text-white">
                PREPARATE PARA
              </p>
              <h1 className="text-3xl lg:text-7xl italic font-bold text-white">
                CONQUISTAR
                <br /> TUS LÍMITES
              </h1>
              <p className="mt-4 text-sm lg:text-md leading-6 font-normal text-white">
                Descubrí tu verdadero potencial. Cada entrenamiento es una
                oportunidad para superarte, aprender y crecer. Unite a esta
                familia, y lleva tu cuerpo y mente, más allá de lo que alguna
                vez creíste posible.
              </p>
            </div>
            <Link
              smooth={true}
              duration={500}
              to="contacto"
              className="flex w-fit cursor-pointer gap-2 rounded-full border-2 border-red-600 mt-4 px-3 py-2 text-sm font-bold text-white shadow-sm hover:bg-white hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 transition ease-in-out delay-150"
            >
              UNITE AHORA
              <img src="/icons/rightarrow.svg" width={20} height={20}></img>
            </Link>
          </div>
        </div>
      </div>
    </Element>
  );
}
