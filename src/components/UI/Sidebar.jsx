export default function Sidebar() {
  return (
    <div className="grid gap-4">
      <li className="list-none transition ease-in-out delay-150 hover:-translate-x-4 hover:scale-110">
        <a href="#" target="_blank">
          <img src="/icons/x.svg" width={20} height={20}></img>
        </a>
      </li>
      <li className="list-none transition ease-in-out delay-150 hover:-translate-x-4 hover:scale-110">
        <a href="https://www.facebook.com/bjjnorte" target="_blank">
          <img src="/icons/facebook.svg" width={20} height={20}></img>
        </a>
      </li>
      <li className="list-none transition ease-in-out delay-150 hover:-translate-x-4 hover:scale-110">
        <a href="https://www.instagram.com/sixbladesbjjbuenosaires/" target="_blank">
          <img src="/icons/instagram.svg" width={20} height={20}></img>
        </a>
      </li>
      <li className="list-none transition ease-in-out delay-150 hover:-translate-x-4 hover:scale-110">
        <a href="https://www.youtube.com/@teamjebusjiujitsu" target="_blank">
          <img src="/icons/youtube.svg" width={20} height={20}></img>
        </a>
      </li>
    </div>
  );
}
