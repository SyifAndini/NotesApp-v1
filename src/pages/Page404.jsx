import React from "react";
import { Link } from "react-router-dom";
import { LuSearchX } from "react-icons/lu";
import { LocaleConsumer } from "../contexts/LocaleContext";

function Page404() {
  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <div className="page-404">
            <LuSearchX className="page-404-icon" />
            <h2>{locale === "id" ? "Oh tidak!" : "Oh no!"}</h2>
            <p>
              {locale === "id"
                ? "Halaman yang Anda cari tidak ada"
                : "The page you are looking for doesn't exist"}
            </p>
            <p>
              {locale === "id"
                ? "Mari ke jalan yang benar..."
                : "Let me get you back on track"}
            </p>
            <Link to="/">
              {locale === "id" ? "Kembali ke Beranda" : "Back to HomePage"}
            </Link>
          </div>
        );
      }}
    </LocaleConsumer>
  );
}

export default Page404;
