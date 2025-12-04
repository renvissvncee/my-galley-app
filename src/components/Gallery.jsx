import { useState } from "react";
import ImageViewer from "./ImageViewer";
import { images } from "../data/images";

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Галерея изображений</h2>

      <ImageViewer
        image={images[currentIndex]}
        onNext={nextImage}
        onPrev={prevImage}
      />

      <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        {images.map((img, index) => (
          <img
            key={img.id}
            src={img.url}
            alt={img.title}
            onClick={() => setCurrentIndex(index)}
            style={{
              width: 100,
              height: 70,
              objectFit: "cover",
              margin: "0 5px",
              border:
                index === currentIndex ? "3px solid blue" : "2px solid gray",
              cursor: "pointer"
            }}
          />
        ))}
      </div>
    </div>
  );
}
