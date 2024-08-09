export default function Sidebar() {
  return (
    <div className="grid gap-4">
      <li className="list-none transition ease-in-out delay-150 hover:-translate-x-4 hover:scale-110">
        <a href="https://wa.me/1157815128" target="_blank">
          <img src="/icons/whatsapp.svg" alt='icono de whatsapp' width={20} height={20}></img>
        </a>
      </li>
      <li className="list-none transition ease-in-out delay-150 hover:-translate-x-4 hover:scale-110">
        <a href="https://www.facebook.com/bjjnorte" target="_blank">
          <img src="/icons/facebook.svg" alt='icono de facebook' width={20} height={20}></img>
        </a>
      </li>
      <li className="list-none transition ease-in-out delay-150 hover:-translate-x-4 hover:scale-110">
        <a href="https://www.instagram.com/sixbladesbjjbuenosaires/" target="_blank">
          <img src="/icons/instagram.svg" alt='icono de instagram' width={20} height={20}></img>
        </a>
      </li>
      <li className="list-none transition ease-in-out delay-150 hover:-translate-x-4 hover:scale-110">
        <a href="https://www.youtube.com/@teamjebusjiujitsu" target="_blank">
          <img src="/icons/youtube.svg" alt='icono de youtube' width={20} height={20}></img>
        </a>
      </li>
    </div>
  );
}
