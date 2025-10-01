import React from "react";
import PropTypes from "prop-types";
import LoginInput from "../components/LoginInput";
import { login } from "../utils/network-data";
import { Link, useNavigate } from "react-router-dom";
import { LocaleConsumer } from "../contexts/LocaleContext";

function LoginPage({ loginSuccess }) {
  const navigate = useNavigate();
  async function onLoginHandler(user) {
    const { error, data } = await login(user);
    if (!error) {
      loginSuccess(data);
      navigate("/");
    }
  }

  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <section className="login-page">
            <h2>
              {locale === "id"
                ? "Selamat datang di Aplikasi Catatan Pribadi."
                : "Welcome to the Personal Notes App."}
            </h2>
            <LoginInput onLogin={onLoginHandler} />
            <p>
              {locale === "id"
                ? "Belum punya akun? "
                : "Don't have an account? "}
              <Link to="/register">
                {locale === "id" ? "Daftar di sini" : "Register here"}
              </Link>
            </p>
          </section>
        );
      }}
    </LocaleConsumer>
  );
}

LoginPage.propTypes = {
  loginSuccess: PropTypes.func.isRequired,
};

export default LoginPage;
