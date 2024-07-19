import { Element } from "react-scroll";

export default function Contact() {
  return (
    <Element name="contacto">
      <div className="bg-red-600 p-6 flex justify-center items-center min-h-screen lg:py-40">
        <form className="text-white w-full max-w-7xl p-8 rounded-lg">
          <h4 className="text-4xl italic font-semibold mb-6">Contacto</h4>
          {/* Formulario de contacto */}
          <div className="grid gap-4">
            <div>
              <label htmlFor="name" className="block font-semibold italic pl-2">
                NOMBRE
              </label>
              <div>
                <input
                  className="mt-2 italic text-md font-bold w-full p-2 md:pl-8 rounded bg-white placeholder-red-600 text-red-600 outline-none"
                  type="text"
                  placeholder="INGRESA TU NOMBRE"
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="email"
                className="block font-semibold italic pl-2"
              >
                EMAIL
              </label>
              <div>
                <input
                  className="mt-2 italic text-md font-bold w-full p-2 md:pl-8 rounded bg-white placeholder-red-600 text-red-600 outline-none"
                  type="email"
                  placeholder="INGRESA TU EMAIL"
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="asunto"
                className="block font-semibold italic pl-2"
              >
                ASUNTO
              </label>
              <div>
                <input
                  className="mt-2 italic text-md font-bold w-full p-2 md:pl-8 rounded bg-white placeholder-red-600 text-red-600 outline-none"
                  type="text"
                  placeholder="INGRESA EL ASUNTO"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="name" className="block font-semibold italic pl-2">
                MENSAJE
              </label>
              <div>
                <textarea
                  className="mt-2 italic text-md font-bold w-full p-4 rounded bg-white placeholder-red-600 text-red-600 outline-none h-28"
                  placeholder=""
                  required
                />
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button
              className="bg-black text-white  hover:bg-white hover:text-red-600 font-semibold py-2 px-8 rounded"
              type="submit"
            >
              ENVIAR
            </button>
          </div>
        </form>
      </div>
    </Element>
  );
}
