import { NavLink } from "react-router-dom";
import { CloudSun } from "lucide-react";

export function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <CloudSun aria-hidden="true" />
        <span>Weather Desk</span>
      </div>
      <nav>
        <NavLink to="/">Weather</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}
