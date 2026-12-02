import { currentUser } from "../session";
import { LogoMark } from "./icons";

export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="/">
          <LogoMark />
          <span>Recipe Box</span>
        </a>
        <div className="avatar" title={currentUser.email}>JL</div>
      </div>
    </header>
  );
}
