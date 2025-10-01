import React from "react";
import PropTypes from "prop-types";
import useInput from "../hooks/useInput";
import { useNavigate } from "react-router-dom";
import { LocaleConsumer } from "../contexts/LocaleContext";

function LoginInput({ onLogin }) {
  const [email, handleEmailChange] = useInput("");
  const [password, handlePasswordChange] = useInput("");
  const navigate = useNavigate();

  function onSubmitEventHandler(event) {
    event.preventDefault();
    const user = {
      email,
      password,
    };
    onLogin(user);
    navigate("/");
  }
  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <form onSubmit={onSubmitEventHandler} className="input-login">
            <label htmlFor="email">
              {locale === "id" ? "Alamat Surel" : "Email"}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              required
            />
            <label htmlFor="pass">
              {locale === "id" ? "Kata Sandi" : "Password"}
            </label>
            <input
              id="pass"
              type="password"
              value={password}
              onChange={handlePasswordChange}
              required
            />
            <button>{locale === "id" ? "Masuk" : "Login"}</button>
          </form>
        );
      }}
    </LocaleConsumer>
  );
}

LoginInput.propTypes = {
  onLogin: PropTypes.func.isRequired,
};

export default LoginInput;
