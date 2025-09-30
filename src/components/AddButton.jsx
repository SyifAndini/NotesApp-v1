import React from "react";
import { Link } from "react-router-dom";
function AddButton() {
  return (
    <button className="note-app__add-button action">
      <Link to="/notes/new">Tambah</Link>
    </button>
  );
}

export default AddButton;
