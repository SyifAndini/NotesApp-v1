import React from "react";
import PropTypes from "prop-types";
import { FiTrash } from "react-icons/fi";

function DeleteButton({ onDelete }) {
  return (
    <button className="note-item__delete-button action" onClick={onDelete}>
      <FiTrash />
    </button>
  );
}

DeleteButton.propTypes = {
  onDelete: PropTypes.func.isRequired,
};

export default DeleteButton;
