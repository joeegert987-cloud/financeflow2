export default function SearchResults({ results }) {
  if (!results || results.length === 0) return null;

  return (
    <div className="search-results">
      {results.map((item, index) => (
        <div key={index} className="search-result-item">
          <span className="result-type">{item.type}</span>
          <span className="result-name">{item.name}</span>
        </div>
      ))}
    </div>
  );
}
