import React from "react";
import { Link } from "react-router-dom";

function Page404() {
  return (
    <div>
      <h2>Oh no!</h2>
      <p>The page you are looking for doesn't exist</p>
      <p>Let me get you back on track</p>
      <Link to="/">Back to HomePage</Link>
    </div>
  );
}

export default Page404;
