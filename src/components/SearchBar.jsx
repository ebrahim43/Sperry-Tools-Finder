
function SearchBar({ tool, setTool, searchFun, clearSearch, suggestions, selectSuggestion }) {
  return (
    <section className="search-section">
      <span className="section-label">EQUIPMENT DIRECTORY</span>
      <h1>Find Your Tool</h1>
      <p>Quickly search and identify Sperry drilling equipment.</p>

      <form className="search-box" onSubmit={searchFun}>
        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Search by tool name..."
          value={tool}
          onChange={(e) => setTool(e.target.value)}
          aria-label="Search for a tool"
        />

        {tool && (
          <button
            type="button"
            className="clear-btn"
            onClick={clearSearch}
          >
            ×
          </button>
        )}

        <button type="submit" className="search-btn">
          Search
        </button>

        {suggestions.length > 0 && (
          <ul className="suggestions">
            {suggestions.map((item) => (
              <li
                key={item.key}
                onClick={() => selectSuggestion(item.key)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        )}
      </form>

      <span className="search-hint">
        Example: Stan Motor, AFR, Pulser, Float Sub
      </span>
    </section>
  )
}

export default SearchBar
