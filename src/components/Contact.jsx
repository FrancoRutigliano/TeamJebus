import { Element } from "react-scroll";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    access_key: "eebdf8f0-ccd8-4ba7-91e9-c49e825e6972", // Reemplaza con tu access_key
    botcheck: "",
  });
  const [result, setResult] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    if (!formData.name || !formData.email || !formData.message) {
      setResult("Por favor, completa todos los campos.");
      setIsSubmitted(false);
      return;
    }

    try {
      setResult("Enviando...");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const responseData = await response.json();

      if (response.status === 200) {
        setResult(responseData.message);
      } else {
        setResult(responseData.message);
      }
    } catch (error) {
      setResult("Algo salió mal. Inténtalo de nuevo más tarde.");
    }

    setFormData({
      name: "",
      email: "",
      message: "",
      access_key: "eebdf8f0-ccd8-4ba7-91e9-c49e825e6972",
      botcheck: "",
    });
    setIsSubmitted(false);
  };

  return (
    <Element name="contacto">
      <div className="bg-red-600 p-6 flex justify-center items-center min-h-screen lg:py-40">
        <form
          onSubmit={handleSubmit}
          className="text-white w-full max-w-7xl p-8 rounded-lg"
        >
          <h4 className="text-4xl italic font-semibold mb-6">Contacto</h4>
          {/* Formulario de contacto */}
          <div className="grid gap-4">
            <div>
              <label htmlFor="name" className="block font-semibold italic pl-2">
                NOMBRE
              </label>
              <div>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2 italic text-md font-bold w-full p-2 md:pl-8 rounded bg-white placeholder-red-600 text-red-600 outline-none"
                  type="text"
                  placeholder="INGRESA TU NOMBRE"
                  required
                  autoComplete="off"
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
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-2 italic text-md font-bold w-full p-2 md:pl-8 rounded bg-white placeholder-red-600 text-red-600 outline-none"
                  type="email"
                  placeholder="INGRESA TU EMAIL"
                  required
                  autoComplete="off"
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
                  id="asunto"
                  className="mt-2 italic text-md font-bold w-full p-2 md:pl-8 rounded bg-white placeholder-red-600 text-red-600 outline-none"
                  type="text"
                  placeholder="INGRESA EL ASUNTO"
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="mensaje"
                className="block font-semibold italic pl-2"
              >
                MENSAJE
              </label>
              <div>
                <textarea
                  id="mensaje"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-2 italic text-md font-bold w-full p-4 rounded bg-white placeholder-red-600 text-red-600 outline-none h-28"
                  placeholder=""
                  required
                />
              </div>
            </div>
          </div>
          {result && (
            <div
              className={`mt-3 text-center ${
                result.includes("error")
                  ? "text-white font-semibold text-lg"
                  : "text-green-500 font-semibold text-lg"
              }`}
            >
              {result}
            </div>
          )}
          <div className="mt-6 flex justify-end">
            <button
              className="bg-black text-white transition ease-in-out delay-150 hover:bg-white hover:text-red-600 font-semibold py-2 px-8 rounded"
              type="submit"
              disabled={isSubmitted}
            >
              ENVIAR
            </button>
          </div>
        </form>
      </div>
    </Element>
  );
}
