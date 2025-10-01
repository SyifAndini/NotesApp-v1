import React from "react";
import { FiLogOut } from "react-icons/fi";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import ToggleTheme from "./ToggleTheme";
import ToggleLocale from "./ToggleLocale";
import { LocaleConsumer } from "../contexts/LocaleContext";

function Navigation({ authedUser, onLogout }) {
  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <header>
            <h1>
              <Link to="/">
                {locale === "id" ? "Aplikasi Catatan" : "Notes App"}
              </Link>
            </h1>
            <nav className="navigation">
              <ul>
                {authedUser && (
                  <li>
                    <Link to="/archives">
                      {locale === "id" ? "Catatan Arsip" : "Archived Notes"}
                    </Link>
                  </li>
                )}
                <li>
                  <ToggleTheme />
                </li>
                <li>
                  <ToggleLocale />
                </li>
                {authedUser && (
                  <li>
                    <button onClick={onLogout} className="button-logout">
                      {" "}
                      {authedUser.name}
                      <FiLogOut />
                    </button>
                  </li>
                )}
              </ul>
            </nav>
          </header>
        );
      }}
    </LocaleConsumer>
  );
}
Navigation.propTypes = {
  authedUser: PropTypes.object,
  onLogout: PropTypes.func.isRequired,
};

export default Navigation;
