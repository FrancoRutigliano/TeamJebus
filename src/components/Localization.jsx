import { Element } from "react-scroll";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Icono personalizado de Leaflet
const customIcon = new L.Icon({
  iconUrl: '/icons/marker-icon.png',
  iconRetinaUrl: '/icons/marker-icon-2x.png',
  shadowUrl: '/icons/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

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
            <div className="relative">
              <MapContainer
                center={[-34.421458956474886, -58.58504846399042]}
                zoom={13}
                style={{ height: "600px", width: "100%" }}
              >
                <TileLayer
                  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Marker position={[-34.421458956474886, -58.58504846399042]}
                icon={customIcon}
                >
                  <Popup>
                    José Manuel Estrada 647, Tigre, Provincia de Buenos Aires,
                    Argentina
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
        </div>
      </div>
    </Element>
  );
}
