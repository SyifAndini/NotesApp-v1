import PropTypes from "prop-types";
import React from "react";
import { FaTrash } from "react-icons/fa";

function DeleteButton({ onDelete }) {
  return (
    <button className="note-item__delete-button action" onClick={onDelete}>
      <FaTrash />
    </button>
  );
}

DeleteButton.propTypes = {
  onDelete: PropTypes.func.isRequired,
};

export default DeleteButton;
