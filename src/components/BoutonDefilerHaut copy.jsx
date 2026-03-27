import "./BoutonDefilerHaut.css";

function BoutonDefilerHaut(props) {
  const defilerHaut = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="BoutonDefilerHaut">
      <button className="boutonDefilerHaut" onClick={defilerHaut}>
        <i className="fa-solid fa-arrow-up"></i>
      </button>
    </div>
  );
}

export default BoutonDefilerHaut;
