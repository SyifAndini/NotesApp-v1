import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchNotes from "../components/SearchNotes";
import NoteList from "../components/NoteList";
import { getArchivedNotes } from "../utils/local-data";
import PropTypes from "prop-types";

function ArchivePage({ notes, onDelete, onArchive }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultKeyword = searchParams.get("keyword") || "";
  const [keyword, setKeyword] = useState(defaultKeyword);

  const archivedNotes = getArchivedNotes(notes);
  const filteredNotes = archivedNotes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div>
      <h2>Arsip Catatan</h2>
      <SearchNotes
        keyword={keyword}
        onSearch={(k) => {
          setKeyword(k);
          setSearchParams({ keyword: k });
        }}
      />
      <NoteList
        notes={filteredNotes}
        onDelete={onDelete}
        onArchive={onArchive}
      />
    </div>
  );
}

ArchivePage.propTypes = {
  notes: PropTypes.arrayOf(PropTypes.object).isRequired,
  onDelete: PropTypes.func.isRequired,
  onArchive: PropTypes.func.isRequired,
};

export default ArchivePage;
