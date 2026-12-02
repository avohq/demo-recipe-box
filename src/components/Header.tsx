import { currentUser } from "../session";
import { LogoMark, SearchIcon } from "./icons";

export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="/">
          <LogoMark />
          <span>Recipe Box</span>
        </a>
        <nav className="nav">
          <a className="active" href="/">Discover</a>
          <a href="/collections">Collections</a>
          <a href="/shopping-list">Shopping list</a>
        </nav>
        <label className="search">
          <SearchIcon />
          <input placeholder="Search recipes" aria-label="Search recipes" />
        </label>
        <div className="avatar" aria-label="Account" title={currentUser.email}>JL</div>
      </div>
    </header>
  );
}
