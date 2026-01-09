export default function SearchBar({ value, onChange, onSearch, placeholder = "Name suchen..." }) {
  return (
    <div className="figma-search-wrap">
      <input
        className="form-control figma-search-input"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
      />
      <button className="btn figma-search-btn" type="button" onClick={onSearch}>
        🔎
      </button>
    </div>
  );
}
