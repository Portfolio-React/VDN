import "./Gallerie.css";

function Gallerie() {
  const images = Array.from(
    { length: 9 },
    (_, index) => `./images/vdn-img${index + 1}.png`,
  );

  return (
    <div className='Gallerie'>
      {images.map((image, index) => (
        <div
          className='item'
          key={index}
        >
          <img
            src={image}
            alt={`Gallerie ${index + 1}`}
          />
        </div>
      ))}
    </div>
  );
}

export default Gallerie;
