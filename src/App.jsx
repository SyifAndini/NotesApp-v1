import React from "react";
import {
  getAllNotes,
  deleteNote,
  archiveNote,
  unarchiveNote,
  addNote,
} from "/src/utils/local-data";
import { Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import HomePage from "./pages/HomePage";
import ArchivePage from "./pages/ArchivePage";
import AddNotePage from "./pages/AddNotePage";
import DetailPage from "./pages/DetailPage";
import Page404 from "./pages/Page404";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { notes: getAllNotes() };

    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
  }

  onDeleteHandler(id) {
    deleteNote(id);
    this.setState({ notes: getAllNotes() });
  }

  onArchiveHandler(id) {
    const note = this.state.notes.find((n) => n.id === id);
    if (note.archived) unarchiveNote(id);
    else archiveNote(id);
    this.setState({ notes: getAllNotes() });
  }

  onAddNoteHandler(newNote) {
    addNote(newNote);
    this.setState({ notes: getAllNotes() });
  }

  render() {
    return (
      <>
        <Navigation />
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                notes={this.state.notes} // pass semua notes
                onDelete={this.onDeleteHandler}
                onArchive={this.onArchiveHandler}
              />
            }
          />
          <Route
            path="/archives"
            element={
              <ArchivePage
                notes={this.state.notes}
                onDelete={this.onDeleteHandler}
                onArchive={this.onArchiveHandler}
              />
            }
          />
          <Route
            path="/notes/new"
            element={<AddNotePage addNote={this.onAddNoteHandler} />}
          />
          <Route path="/notes/:id" element={<DetailPage />} />
          <Route path="*" element={<Page404 />} />
        </Routes>
      </>
    );
  }
}

export default App;
