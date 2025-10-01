import React from "react";
import { LocaleConsumer } from "../contexts/LocaleContext";

function ToggleLocale() {
  return (
    <LocaleConsumer>
      {({ locale, toggleLocale }) => {
        return (
          <button className="toggle-locale" onClick={toggleLocale}>
            {locale === "id" ? "EN" : "ID"}
          </button>
        );
      }}
    </LocaleConsumer>
  );
}

export default ToggleLocale;
