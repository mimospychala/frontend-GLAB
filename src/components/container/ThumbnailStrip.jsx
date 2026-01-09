export default function ThumbnailStrip({ urls, active, onSelect }) {
  return (
    <div className="d-flex flex-wrap gap-2">
      {urls.map((u, i) => (
        <button
          key={i}
          type="button"
          className={`btn p-0 border ${u === active ? "border-primary" : "border-light"}`}
          onClick={() => onSelect(u)}
          style={{ borderWidth: 2 }}
        >
          <img
            src={u}
            alt=""
            className="rounded"
            style={{ width: 90, height: 60, objectFit: "cover" }}
          />
        </button>
      ))}
    </div>
  );
}
