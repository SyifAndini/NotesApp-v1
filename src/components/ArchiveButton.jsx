import React from "react";
import PropTypes from "prop-types";
import { MdOutlineArchive, MdOutlineUnarchive } from "react-icons/md";

function ArchiveButton({ onArchive, isArchived }) {
  return (
    <button onClick={onArchive} className="note-item__archive-button action">
      {isArchived ? <MdOutlineUnarchive /> : <MdOutlineArchive />}
    </button>
  );
}

ArchiveButton.propTypes = {
  onArchive: PropTypes.func.isRequired,
  isArchived: PropTypes.bool.isRequired,
};

export default ArchiveButton;
