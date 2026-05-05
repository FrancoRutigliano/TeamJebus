import { Element } from "react-scroll";
import { InlineWidget } from "react-calendly";

export default function Contact() {
  return (
    <Element name="contacto">
      <div className="bg-red-600 p-6 flex flex-col justify-center items-center min-h-screen lg:py-20">
        <h4 className="title text-4xl italic font-medium mb-6 text-white">Agendá tu clase</h4>
        <div className="w-full max-w-4xl">
          <InlineWidget
            url="https://calendly.com/jesusjvila/jiu-jitsu-experiencie"
            styles={{ height: "700px", borderRadius: "8px" }}
          />
        </div>
      </div>
    </Element>
  );
}
