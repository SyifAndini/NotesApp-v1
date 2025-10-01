import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchNotes from "../components/SearchNotes";
import NoteList from "../components/NoteList";
import PropTypes from "prop-types";
import { LocaleConsumer } from "../contexts/LocaleContext";

function ArchivePage({ notes, onDelete, onArchive }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultKeyword = searchParams.get("keyword") || "";
  const [keyword, setKeyword] = useState(defaultKeyword);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <div>
            <h2>{locale == "id" ? "Arsip Catatan" : "Archived Notes"}</h2>
            <SearchNotes
              keyword={keyword}
              onSearch={(k) => {
                setKeyword(k);
                setSearchParams({ keyword: k });
              }}
            />
            <NoteList notes={filteredNotes} />
          </div>
        );
      }}
    </LocaleConsumer>
  );
}

ArchivePage.propTypes = {
  notes: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default ArchivePage;
