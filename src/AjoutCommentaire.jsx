import "./AjoutCommentaire.css";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    clr1: "#050f0c",
    clr2: "#0c231b",
    clr3: "#143d2e",
    clr4: "#2d5f47",
    clr5: "#66aa7a",
    clr6: "#c9e7cf",
    clr7: "#041919",
    clr8: "#092b2a",
    clr9: "#0a403e",
    clr10: "#166b64",
    clr11: "#269481",
    clr12: "#6cd9c5",
  },
});

function AjoutCommentaire(props) {
  return (
    <div className="AjoutCommentaire">
      <Box component="form" noValidate autoComplete="off">
        <h2>Donnez nous votre avis</h2>

        <div className="input-pseudo">
          <TextField
            size="small"
            required
            id="outlined-required"
            label="Pseudo"
            defaultValue="Entrez votre pseudo"
          />
        </div>

        <div className="input-commentaire">
          <TextField
            required
            color="clr6"
            focused
            id="outlined-multiline-static"
            label="Commentaire"
            multiline
            rows={4}
            defaultValue="Écrivez votre commentaire ici"
          />
        </div>
        <Button
          className="btn-soumettre"
          color="clr6"
          variant="outlined"
          href="#outlined-buttons"
          type="submit"
        >
          PARTAGER MON AVIS
        </Button>
      </Box>
    </div>
  );
}

export default AjoutCommentaire;
