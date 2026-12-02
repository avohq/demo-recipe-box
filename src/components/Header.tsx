import { currentUser } from "../session";
import { ListIcon, LogoMark } from "./icons";

interface Props {
  listCount: number;
  onOpenList: () => void;
}

export function Header({ listCount, onOpenList }: Props) {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="/">
          <LogoMark />
          <span>Recipe Box</span>
        </a>
        <button className="header-button" onClick={onOpenList}>
          <ListIcon />
          Shopping list
          {listCount > 0 && <span className="badge">{listCount}</span>}
        </button>
        <div className="avatar" title={currentUser.email}>JL</div>
      </div>
    </header>
  );
}
