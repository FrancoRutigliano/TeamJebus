import { Element } from "react-scroll";

export default function Faq() {
  return (
    <Element name="preguntas">
      <div className="bg-black mx-auto px-8 py-12">
        <div className="mx-auto max-w-7xl lg:pl-12 px-8">
          <h2 className="text-xl lg:text-2xl italic font-semibold text-white text-center lg:text-start">
            PREGUNTAS FREQUENTES
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 mt-8 text-center lg:text-start">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8">
              <div>
                <p className="mt-4 text-md leading-2 font-semibold text-red-600">
                  ¿Qué es el Jiu-Jitsu Brasileño? <br />
                  <span className="text-sm leading-2 font-normal text-white">
                    Es un arte marcial y deporte de combate que se enfoca en la
                    lucha en el suelo y el uso de técnicas de sumisión para
                    controlar y vencer a un oponente.
                  </span>
                </p>
                <p className="mt-4 text-md leading-2 font-semibold text-red-600">
                  ¿Necesito experiencia previa para comenzar? <br />
                  <span className="text-sm leading-2 font-normal text-white">
                    No, nuestros programas están diseñados para todos los
                    niveles, desde principiantes hasta avanzados.
                  </span>
                </p>
                <p className="mt-4 text-md leading-2 font-semibold text-red-600">
                  Qué ropa debo usar para la primera clase? <br />
                  <span className="text-sm leading-2 font-normal text-white">
                    Puedes usar ropa deportiva cómoda. Ten en cuenta que remeras
                    comúnes podrían romperse, así que no recomendamos tener una
                    a la que le tengas mucho aprecio.
                    <br />
                    <br />
                    Si decides continuar, te recomendamos comprar un Gi (kimono)
                    para las clases de Jiu-Jitsu tradicional.
                  </span>
                </p>
              </div>
              <div>
                <p className="mt-4 text-md leading-2 font-semibold text-red-600">
                  ¿Cuántas veces a la semana debo entrenar? <br />
                  <span className="text-sm leading-2 font-normal text-white">
                    Recomendamos entrenar al menos 2-3 veces por semana para ver
                    un progreso constante, pero puedes ajustar según tu
                    disponibilidad y objetivos.
                  </span>
                </p>
                <p className="mt-4 text-md leading-2 font-semibold text-red-600">
                  ¿Puedo probar una clase gratis? <br />
                  <span className="text-sm leading-2 font-normal text-white">
                    ¡Sí! Te invitamos a probar una clase gratuita en cualquier
                    momento.
                  </span>
                </p>
                <p className="mt-4 text-md leading-2 font-semibold text-red-600">
                  ¿Es seguro el Jiu-Jitsu Brasileño? <br />
                  <span className="text-sm leading-2 font-normal text-white">
                    Sí, nuestras clases se llevan a cabo en un ambiente seguro y
                    controlado, con instructores experimentados que supervisan
                    todas las actividades.
                  </span>
                </p>
              </div>
            </div>
            <div className="mx-auto mt-12 lg:mt-0">
              <img
                alt="imagen de fondo hero"
                src="/img/imagen-faq.jpg"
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
