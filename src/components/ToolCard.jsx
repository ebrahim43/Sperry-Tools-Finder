
function ToolCard({ desc, img, isNotFound }) {
  return (
    <div className={`tool-card ${isNotFound ? 'not-found' : ''}`}>
      {img && (
        <div className="tool-image">
          <img src={img} alt={desc} />
        </div>
      )}

      <div className="tool-info">
        <span className="tool-label">
          {isNotFound ? 'SEARCH RESULT' : 'EQUIPMENT DETAILS'}
        </span>

        <h2>{desc}</h2>

        {img && (
          <>
            <p>Sperry Drilling Equipment</p>

            <span className="available-status">
              <span className="status-dot"></span>
              Equipment identified
            </span>
          </>
        )}

        {isNotFound && (
          <p>
            No matching equipment found. Check the name and try again.
          </p>
        )}
      </div>
    </div>
  )
}

export default ToolCard
