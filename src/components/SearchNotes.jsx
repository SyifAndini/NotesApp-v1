import React from "react";
import PropTypes from "prop-types";
import LocaleConsumer from "../contexts/LocaleContext";

function SearchNotes({ keyword, onSearch }) {
  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <div className="search-bar">
            <input
              type="text"
              placeholder={
                locale == "id" ? "Cari catatan ..." : "Search notes ..."
              }
              className="note-input__title"
              value={keyword}
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        );
      }}
    </LocaleConsumer>
  );
}

SearchNotes.propTypes = {
  keyword: PropTypes.string.isRequired,
  onSearch: PropTypes.func.isRequired,
};

export default SearchNotes;
