import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchNotes from "../components/SearchNotes";
import NoteList from "../components/NoteList";
import { getActiveNotes } from "../utils/local-data";
import AddButton from "../components/AddButton";
import PropTypes from "prop-types";

function HomePage({ notes, onArchive, onDelete }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultKeyword = searchParams.get("keyword") || "";
  const [keyword, setKeyword] = useState(defaultKeyword);

  const activeNotes = getActiveNotes(notes);
  const filteredNotes = activeNotes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div>
      <h2>Catatan Aktif</h2>
      <SearchNotes
        keyword={keyword}
        onSearch={(k) => {
          setKeyword(k);
          setSearchParams({ keyword: k });
        }}
      />
      <NoteList
        notes={filteredNotes}
        onArchive={onArchive}
        onDelete={onDelete}
      />
      <AddButton />
    </div>
  );
}

HomePage.propTypes = {
  notes: PropTypes.arrayOf(PropTypes.object).isRequired,
  onArchive: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default HomePage;
