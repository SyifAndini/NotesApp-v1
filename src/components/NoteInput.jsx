import React from "react";
import { FaCheck } from "react-icons/fa6";
import { LocaleConsumer } from "../contexts/LocaleContext";

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: "",
      body: "",
    };
    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    this.setState(() => {
      return {
        title: event.target.value,
      };
    });
  }

  onBodyChangeEventHandler(event) {
    this.setState(() => {
      return {
        body: event.target.value,
      };
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.addNote(this.state);
    this.setState({ title: "", body: "" });
    this.props.navigate("/");
  }

  render() {
    return (
      <LocaleConsumer>
        {({ locale }) => {
          return (
            <form
              className="add-new-page__input"
              onSubmit={this.onSubmitEventHandler}
            >
              <input
                type="text"
                placeholder={
                  locale === "id" ? "Judul catatan ..." : "Note title ..."
                }
                value={this.state.title}
                onChange={this.onTitleChangeEventHandler}
                required
                className="add-new-page__input__title"
              />
              <textarea
                className="add-new-page__input__body"
                placeholder={
                  locale === "id"
                    ? "Tuliskan catatanmu disini ..."
                    : "Write your notes here ..."
                }
                value={this.state.body}
                onChange={this.onBodyChangeEventHandler}
                required
              ></textarea>
              <button type="submit" className="action add-new-page__action">
                <FaCheck />
              </button>
            </form>
          );
        }}
      </LocaleConsumer>
    );
  }
}

export default NoteInput;
