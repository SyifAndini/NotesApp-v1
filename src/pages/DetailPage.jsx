import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useParams } from "react-router-dom";
import { getNote } from "../utils/network-data";
import DetailNote from "../components/DetailNote";
import { LocaleConsumer } from "../contexts/LocaleContext";

function DetailPage({ onArchive, onDelete }) {
  const { id } = useParams();
  const [note, setNote] = useState(null);

  useEffect(() => {
    async function fetchNote() {
      const { data } = await getNote(id);
      setNote(data);
    }
    fetchNote();
  }, [id]);

  if (!note) {
    return (
      <LocaleConsumer>
        {({ locale }) => {
          return (
            <p>{locale === "id" ? "Memuat catatan..." : "Loading note..."}</p>
          );
        }}
      </LocaleConsumer>
    );
  }

  return (
    <section>
      <DetailNote
        title={note.title}
        body={note.body}
        createdAt={note.createdAt}
        archived={note.archived}
        onArchive={() => onArchive(note.id, note.archived)}
        onDelete={() => onDelete(note.id)}
      />
    </section>
  );
}

DetailPage.propTypes = {
  onArchive: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default DetailPage;
