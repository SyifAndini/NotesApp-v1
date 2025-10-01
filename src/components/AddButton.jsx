import React from "react";
import { useNavigate } from "react-router-dom";
import { IoAdd } from "react-icons/io5";

function AddButton() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/notes/new");
  };

  return (
    <button className="action" onClick={handleClick}>
      <IoAdd />
    </button>
  );
}

export default AddButton;
