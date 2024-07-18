import { Element } from "react-scroll";

export default function Localization() {
  return (
    <Element name="locacion">
      <div className="bg-zinc-900 mx-auto px-8 py-12">
        <div className="mx-auto lg:mx-0 px-8">
          <div className="mx-auto grid grid-cols-1 lg:grid-cols-2">
            <div className="max-w-1xl bg-black p-12 flex flex-col justify-center">
              <h3 className="text-xl lg:text-2xl italic font-semibold text-white">
                LOCACIÓN
              </h3>
              <p className="mt-4 text-sm lg:text-md leading-6 font-semibold text-white">
                José Manuel Estrada 647, Tigre, Provincia de Buenos Aires,
                Argentina
              </p>
              <h3 className="text-xl mt-4 mb-4 lg:text-2xl italic font-semibold text-white">
                HORARIOS
              </h3>
              <p className="text-sm lg:text-md leading-6 font-bold text-white">
                Horarios y Días de Clase
              </p>
              <p className="text-sm lg:text-md leading-6 font-semibold text-white">
                Lunes y Viernes (Gi): 8:00 - 9:30 y 19:30 - 21:15
                <br />
                Miércoles (No-Gi): 8:00 - 9:30 y 19:30 - 21:15
                <br />
                Sábados (No-Gi): 11:00 - 12:30
              </p>
              <p className="mt-4 text-sm lg:text-md leading-6 font-bold text-white">
                Beneficios de esta clase:
              </p>
              <p className="text-sm lg:text-md leading-6 font-semibold text-white">
                Desarrolla dureza mental y tenacidad
                <br />
                Mejora tu resistencia cardiovascular
                <br />
                Mejora tu sincronizicación y movilidad
                <br />
                Mejora tus habilidades de competencia
                <br />
                Alivio del estrés
              </p>
              <p className="mt-4 text-sm lg:text-md leading-6 font-bold text-white">
                ¡Te invitamos a probar una clase gratuita en cualquier momento!
              </p>
            </div>
            <div>
              <img
                alt="imagen de fondo hero"
                src="/img/mapa.png"
                className="h-full w-full object-cover md:object-center"
                width={400}
                height={400}
              />
            </div>
          </div>
        </div>
      </div>
    </Element>
  );
}
