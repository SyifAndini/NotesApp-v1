import React from "react";
import NoteItem from "./NoteItem";
import PropTypes from "prop-types";
import { LocaleConsumer } from "../contexts/LocaleContext";

function NoteList({ notes }) {
  if (notes.length === 0) {
    return (
      <LocaleConsumer>
        {({ locale }) => {
          return (
            <div className="notes-list-empty">
              <p>
                {locale === "id"
                  ? "Ups. Tidak ada catatan disini."
                  : "Oops. No notes here."}
              </p>
            </div>
          );
        }}
      </LocaleConsumer>
    );
  }
  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          id={note.id}
          title={note.title}
          body={note.body}
          createdAt={note.createdAt}
          archived={note.archived}
        />
      ))}
    </div>
  );
}

NoteList.propTypes = {
  notes: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default NoteList;
