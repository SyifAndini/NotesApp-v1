import React from "react";
import NoteInput from "../components/NoteInput";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

function AddNotePage({ addNote }) {
  const navigate = useNavigate();
  return (
    <section>
      <NoteInput addNote={addNote} navigate={navigate} />
    </section>
  );
}

AddNotePage.propTypes = {
  addNote: PropTypes.func.isRequired,
};

export default AddNotePage;
