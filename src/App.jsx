import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import {
  getActiveNotes,
  getArchivedNotes,
  deleteNote,
  archiveNote,
  unarchiveNote,
  addNote,
  getUserLogged,
  putAccessToken,
} from "./utils/network-data";

import Navigation from "./components/Navigation";
import HomePage from "./pages/HomePage";
import ArchivePage from "./pages/ArchivePage";
import AddNotePage from "./pages/AddNotePage";
import DetailPage from "./pages/DetailPage";
import Page404 from "./pages/Page404";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";

import { useNavigate } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LocaleProvider } from "./contexts/LocaleContext";

function withNavigation(Component) {
  return function WrappedComponent(props) {
    const navigate = useNavigate();
    return <Component {...props} navigate={navigate} />;
  };
}

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      authedUser: null,
      initializing: true,
      activeNotes: [],
      archivedNotes: [],
      redirectAfterAction: false,
      theme: localStorage.getItem("theme") || "light",
      toggleTheme: () => {
        this.setState((prevState) => {
          const newTheme = prevState.theme === "light" ? "dark" : "light";
          localStorage.setItem("theme", newTheme);
          return { theme: newTheme };
        });
      },
      locale: localStorage.getItem("locale") || "id",
      toggleLocale: () => {
        this.setState((prevState) => {
          const newLocale = prevState.locale === "id" ? "en" : "id";
          localStorage.setItem("locale", newLocale);
          return { locale: newLocale };
        });
      },
    };

    this.onLoginSuccess = this.onLoginSuccess.bind(this);
    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onLogoutHandler = this.onLogoutHandler.bind(this);
  }

  async componentDidMount() {
    try {
      const { data: user } = await getUserLogged();
      const { data: active } = await getActiveNotes();
      const { data: archived } = await getArchivedNotes();

      this.setState({
        authedUser: user,
        activeNotes: active,
        archivedNotes: archived,
        initializing: false,
      });
    } catch (err) {
      this.setState({ initializing: false });
    }
  }

  componentDidUpdate(prevState) {
    if (prevState.theme !== this.state.theme) {
      document.documentElement.setAttribute("data-theme", this.state.theme);
      document.documentElement.setAttribute("lang", this.state.locale);
    }

    if (this.state.redirectAfterAction) {
      this.props.navigate("/");
      this.setState({ redirectAfterAction: false });
    }
  }

  async onLogoutHandler() {
    this.setState({ authedUser: null });
    putAccessToken("");
    window.alert("Berhasil logout");
    this.props.navigate("/");
  }

  async onLoginSuccess({ accessToken }) {
    putAccessToken(accessToken);
    const { data: user } = await getUserLogged();
    const { data: active } = await getActiveNotes();
    const { data: archived } = await getArchivedNotes();

    this.setState({
      authedUser: user,
      activeNotes: active,
      archivedNotes: archived,
    });
  }

  async onDeleteHandler(id) {
    await deleteNote(id);
    const { data: active } = await getActiveNotes();
    const { data: archived } = await getArchivedNotes();
    this.setState({
      activeNotes: active,
      archivedNotes: archived,
      redirectAfterAction: true,
    });
    window.alert("Catatan berhasil dihapus!");
  }

  async onArchiveHandler(id, isArchived) {
    if (isArchived) {
      await unarchiveNote(id);
      window.alert("Catatan berhasil dipindahkan ke catatan aktif!");
    } else {
      await archiveNote(id);
      window.alert("Catatan berhasil diarsipkan!");
    }
    const { data: active } = await getActiveNotes();
    const { data: archived } = await getArchivedNotes();
    this.setState({
      activeNotes: active,
      archivedNotes: archived,
      redirectAfterAction: true,
    });
  }

  async onAddNoteHandler(note) {
    await addNote(note);
    const { data: active } = await getActiveNotes();
    this.setState({ activeNotes: active, redirectAfterAction: true });
    window.alert("Catatan berhasil ditambahkan!");
  }

  render() {
    if (this.state.initializing) {
      return <p>Loading...</p>;
    }

    return (
      <ThemeProvider
        value={{ theme: this.state.theme, toggleTheme: this.state.toggleTheme }}
      >
        <LocaleProvider
          value={{
            locale: this.state.locale,
            toggleLocale: this.state.toggleLocale,
          }}
        >
          <div className="app-container">
            <Navigation
              authedUser={this.state.authedUser}
              onLogout={this.onLogoutHandler}
            />
            <main>
              <Routes>
                <Route
                  path="/"
                  element={
                    this.state.authedUser ? (
                      <HomePage
                        notes={this.state.activeNotes}
                        onDelete={this.onDeleteHandler}
                        onArchive={(id) => this.onArchiveHandler(id, false)}
                      />
                    ) : (
                      <LoginPage loginSuccess={this.onLoginSuccess} />
                    )
                  }
                />
                <Route path="/register" element={<RegisterPage />} />
                <Route
                  path="/archives"
                  element={
                    this.state.authedUser ? (
                      <ArchivePage
                        notes={this.state.archivedNotes}
                        onDelete={this.onDeleteHandler}
                        onArchive={(id) => this.onArchiveHandler(id, true)}
                      />
                    ) : (
                      <Navigate to="/" replace />
                    )
                  }
                />
                <Route
                  path="/notes/new"
                  element={
                    this.state.authedUser ? (
                      <AddNotePage addNote={this.onAddNoteHandler} />
                    ) : (
                      <Navigate to="/" replace />
                    )
                  }
                />
                <Route
                  path="/notes/:id"
                  element={
                    this.state.authedUser ? (
                      <DetailPage
                        onDelete={this.onDeleteHandler}
                        onArchive={this.onArchiveHandler}
                      />
                    ) : (
                      <Navigate to="/" replace />
                    )
                  }
                />
                <Route path="*" element={<Page404 />} />
              </Routes>
            </main>
          </div>
        </LocaleProvider>
      </ThemeProvider>
    );
  }
}

export default withNavigation(App);
