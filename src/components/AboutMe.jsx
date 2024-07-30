import { Element } from "react-scroll";

export default function AboutMe() {
  return (
    <Element name="nosotros">
      <div className="relative isolate overflow-hidden bg-gray-900 py-40">
        <img
          alt="imagen de fondo seccion nosotros"
          src="/img/fondos/PRUEBAS WEB JEBUS 1-06.jpg"
          className="absolute inset-0 -z-10 h-full w-full object-cover md:object-center"
        />
        <div className="mx-auto max-w-7xl px-8">
          <div className="mx-auto max-w-md lg:pl-12 lg:mx-0">
            <div className="lg:mx-auto flex flex-col justify-start">
              <h2 className="text-xl lg:text-2xl italic font-semibold text-white">
                NOSOTROS
              </h2>
              <p className="mt-4 text-sm lg:text-md leading-2 font-semibold text-white">
                Somos parte de Six Blades Jiu-Jitsu, ¡representada en más de 12
                países! La sede principal está en Austin, Texas, y con orgullo
                ofrecemos instrucción de Jiu-Jitsu Brasileño de alto nivel a la
                comunidad de Buenos Aires.
                <br />
                <br />
                En Six Blades Jiu-Jitsu Buenos Aires, las clases se llevan a
                cabo en instalaciones modernas y limpias, en un ambiente
                amigable y seguro, donde se respetan las tradiciones de las
                artes marciales y se nutren las habilidades individuales de los
                estudiantes.
                <br />
                <br />
                Six Blades Jiu-Jitsu tiene programas para todos, desde los 10
                años en adelante y para todos los niveles de habilidad.
                <br />
                <br />
                ¡Prueba el Jiu-Jitsu Brasileño con una clase gratis hoy!
              </p>
            </div>
          </div>
        </div>
      </div>
    </Element>
  );
}
