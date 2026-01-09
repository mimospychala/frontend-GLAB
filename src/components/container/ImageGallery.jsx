import { useMemo, useState } from "react";
import ThumbnailStrip from "./ThumbnailStrip.jsx";

export default function ImageGallery({ imageUrls = [] }) {
  const urls = useMemo(
    () => (imageUrls.length ? imageUrls : ["https://via.placeholder.com/900x450?text=Container"]),
    [imageUrls]
  );
  const [active, setActive] = useState(urls[0]);

  return (
    <div>
      <img
        src={active}
        alt=""
        className="w-100 rounded shadow-sm"
        style={{ height: 360, objectFit: "cover" }}
      />
      <div className="mt-3">
        <ThumbnailStrip urls={urls} active={active} onSelect={setActive} />
      </div>
    </div>
  );
}
