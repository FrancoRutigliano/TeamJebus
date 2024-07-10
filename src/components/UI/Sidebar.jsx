export default function Sidebar() {
  return (
    <div className="grid gap-4">
      <li className="list-none">
        <a href="#">
          <img src="/icons/x.svg" width={20} height={20}></img>
        </a>
      </li>
      <li className="list-none">
        <a href="#">
          <img src="/icons/facebook.svg" width={20} height={20}></img>
        </a>
      </li>
      <li className="list-none">
        <a href="#">
          <img src="/icons/instagram.svg" width={20} height={20}></img>
        </a>
      </li>
      <li className="list-none">
        <a href="#">
          <img src="/icons/youtube.svg" width={20} height={20}></img>
        </a>
      </li>
    </div>
  );
}
