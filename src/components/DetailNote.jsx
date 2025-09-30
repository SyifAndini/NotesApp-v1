import React from "react";
import { showFormattedDate } from "../utils";
import PropTypes from "prop-types";

function DetailNote({ title, body, createdAt }) {
  return (
    <div className="detail-page">
      <h2 className="detail-page__title">{title}</h2>
      <small className="detail-page__createdAt">
        {showFormattedDate(createdAt)}
      </small>
      <p className="detail-page__body">{body}</p>
    </div>
  );
}

DetailNote.propTypes = {
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
};

export default DetailNote;
