import React from "react";
import RegisterInput from "../components/RegisterInput";
import { register } from "../utils/network-data";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { LocaleConsumer } from "../contexts/LocaleContext";

function RegisterPage() {
  const navigate = useNavigate();
  async function onRegisterHandler(user) {
    await register(user);
    alert("Akun baru berhasil dibuat! Silakan login.");
    navigate("/");
  }

  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <section className="register-page">
            <h2>
              {locale === "id"
                ? "Halo pengguna baru! Selamat datang di Aplikasi Catatan Pribadi."
                : "Hello new user! Welcome to your Personal Notes App."}
            </h2>
            <RegisterInput onRegister={onRegisterHandler} />
            <p>
              {locale === "id" ? "Sudah punya akun?" : "Already have account?"}{" "}
              <Link to="/">
                {locale === "id" ? "Masuk disini" : "Login here"}
              </Link>
            </p>
          </section>
        );
      }}
    </LocaleConsumer>
  );
}

export default RegisterPage;
