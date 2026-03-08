import "./Createur.css";

function Createur({ id, nom, pronom, role1, role2, interet, site }) {
  return (
    <article className="Createur">
      <span className="nom">{nom}</span>
      <span className="image">
        <img src={`/h26-tp1-skyler/images/createurs/${id}.jpg`} alt={nom} />
      </span>
      <div className="info-createur">
        <span className="pronom">{pronom}</span>
        <span className="role1">{role1}</span>
        <span className="role2">{role2}</span>
        <span className="interet">{interet}</span>
        <span className="site">{site}</span>
      </div>
    </article>
  );
}

export default Createur;
