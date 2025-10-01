import React from "react";
import { showFormattedDate } from "../utils";
import PropTypes from "prop-types";
import ArchiveButton from "./ArchiveButton";
import DeleteButton from "./DeleteButton";

function DetailNote({ title, body, createdAt, archived, onArchive, onDelete }) {
  return (
    <div className="detail-page">
      <h2 className="detail-page__title">{title}</h2>
      <small className="detail-page__createdAt">
        {showFormattedDate(createdAt)}
      </small>
      <p className="detail-page__body">{body}</p>
      <div className="detail-page__action">
        <ArchiveButton onArchive={onArchive} isArchived={archived} />
        <DeleteButton onDelete={onDelete} />
      </div>
    </div>
  );
}

DetailNote.propTypes = {
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  archived: PropTypes.bool.isRequired,
  onArchive: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default DetailNote;
