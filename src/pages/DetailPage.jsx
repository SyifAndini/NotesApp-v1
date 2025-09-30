import React from "react";
import { useParams } from "react-router-dom";
import { getNote } from "../utils/local-data";
import DetailNote from "../components/DetailNote";

function DetailPage() {
  const { id } = useParams();
  const note = getNote(id);

  return (
    <DetailNote
      title={note.title}
      body={note.body}
      createdAt={note.createdAt}
    />
  );
}

export default DetailPage;
