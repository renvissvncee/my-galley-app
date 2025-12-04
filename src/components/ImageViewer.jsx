export default function ImageViewer({ image, onNext, onPrev }) {
  return (
    <div>
      <img
        src={image.url}
        alt={image.title}
        style={{ width: 600, height: 400, objectFit: "cover" }}
      />

      <p>{image.title}</p>

      <div style={{ marginTop: 10 }}>
        <button onClick={onPrev}>⬅ Предыдущая</button>
        <button onClick={onNext} style={{ marginLeft: 10 }}>
          Следующая ➡
        </button>
      </div>
    </div>
  );
}
