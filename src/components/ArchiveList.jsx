import React from "react";
import NoteList from "./NoteList";
import PropTypes from "prop-types";

function ArchiveList({ archiveNotes, onArchive, onDelete }) {
  return (
    <section>
      <NoteList
        notes={archiveNotes}
        onArchive={onArchive}
        onDelete={onDelete}
      />
    </section>
  );
}

ArchiveList.propTypes = {
  archiveNotes: PropTypes.arrayOf(PropTypes.object).isRequired,
  onArchive: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ArchiveList;
