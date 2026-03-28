import "./BoutonDefilerHaut.css";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import IconButton from "@mui/material/IconButton";

function BoutonDefilerHaut(props) {
  const defilerHaut = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="BoutonDefilerHaut">
      <IconButton
        className="boutonDefilerHaut"
        onClick={defilerHaut}
        size="large"
        color="inherit" // important si tu veux utiliser ta couleur CSS
      >
        <ArrowUpwardRoundedIcon fontSize="large" />
      </IconButton>
    </div>
  );
}

export default BoutonDefilerHaut;
