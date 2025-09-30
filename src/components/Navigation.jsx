import React from "react";
import { Link } from "react-router-dom";

function Navigation() {
  return (
    <header>
      <nav className="navigation">
        <ul>
          <li>
            <Link to="/">Aplikasi Catatan</Link>
          </li>
          <li>
            <Link to="/archives">Arsip</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;
