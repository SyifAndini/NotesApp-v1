import React from "react";
import NoteList from "./NoteList";
import PropTypes from "prop-types";

function ActiveList({ activeNotes, onDelete, onArchive }) {
  return (
    <section>
      <NoteList notes={activeNotes} onArchive={onArchive} onDelete={onDelete} />
    </section>
  );
}
ActiveList.propTypes = {
  activeNotes: PropTypes.arrayOf(PropTypes.object).isRequired,
  onArchive: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ActiveList;
