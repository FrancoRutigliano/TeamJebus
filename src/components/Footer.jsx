export default function Footer() {
  return (
    <div className="bg-black mx-auto max-w-full grid gap-y-6 px-14 pt-16">
      <div className="text-white mx-auto max-w-7xl">
        <p className="text-xs">
          Todos los derechos de propiedad sobre las fotograías y textos
          contenidos en este sitio web son de titularidad exclusiva de Team
          Jebus y sus administradores. Se prohibe expresamente la reproducción,
          distribución, comunicación pública, transformación, y cualquier otra
          forma de explotación, total o parcial, de dichos contenidos sin el
          previo consentimiento por escrito de Team Jebus y sus administradores.
        </p>
        <p className="text-xs mt-4">
          El uso no autorizado de las fotografías y textos disponibles en este
          sitio web podrá constituir una infracción de las leyes de derechos de
          autor, así como de otras normativas aplicables en materia de propiedad
          intelectual, y dará lugar a las responsabilidades legalmente
          establecidas.
        </p>
        <p className="text-xs mt-4">
          Team Jebus se reserva el derecho de emprender las acciones legales que
          considere oportunas en caso de vulneración de sus derechos de
          propiedad intelectual. Para solicitar autorización para utilizar
          cualquier de este sitio web, por favor, póngase en contacto con
          nosotros a tráves del siguiente correo electrónico:
          jesusjvila@gmail.com
        </p>
        <div className="flex items-center justify-end">
          <div className="flex items-center justify-center">
            <img
              className="h-20 w-auto"
              src="/img/logo-navbar.png"
              alt="Team Jebus Jiu-Jitsu logo"
            ></img>
          </div>
        </div>
      </div>
    </div>
  );
}
