import React from "react";
import DeleteButton from "./DeleteButton";
import ArchiveButton from "./ArchiveButton";
import { showFormattedDate } from "../utils";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

function NoteItem({
  id,
  title,
  body,
  createdAt,
  archived,
  onArchive,
  onDelete,
}) {
  return (
    <div className="note-item">
      <div className="note-item__content">
        <h3>
          <Link to={`/notes/${id}`}>{title}</Link>
        </h3>
        <small>{showFormattedDate(createdAt)}</small>
        <p>{body}</p>
      </div>
      <div className="note-item__action">
        <ArchiveButton onArchive={() => onArchive(id)} isArchived={archived} />
        <DeleteButton onDelete={() => onDelete(id)} />
      </div>
    </div>
  );
}

NoteItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  archived: PropTypes.bool.isRequired,
  onArchive: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default NoteItem;
