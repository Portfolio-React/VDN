import "./Principal.css";
import Createur from "./Createur";
import createurs from "../data/createurs.json";

function Principal(props) {
  return (
    <main className="Principal">
      <section id="1">
        <h2>La voie du Nexus</h2>
        {/* Ici il y aura la bannière avec Le titre, le type de jeu, les étiquettes descriptives, un lien non actif vers le jeu */}
        {/* Une autre partie pourrais développer un peu les 5 mots */}
        <p></p>
      </section>
      <section id="2">
        <h2>Synopsis</h2>
        <article className="synopsis">
          <p>
            Il y a des milliers d'années, une météorite de glace s'est écrasée
            sur la planète, provoquant une montée des eaux et la chute des
            civilisation. Les survivants ont fui vers les montagnes. Un
            millénaire plus tard, un archéologue nommé Gilvex découvre un
            cristal mystérieux : le Nexus d'Obsidienne. Fasciné, il le garde.
            Peu à peu, le cristal lui envoie des visions de porteur de
            fragments: le Nexus d'Émeraude et le Nexus d'Aurora. Poussé par une
            voix étrange, Gilvex est appelé à plonger dans les ruines
            sous-marines pour retrouver la météorite.
          </p>
          <div className="item">
            <div className="temporaire">Image à venir</div>
          </div>
          <div className="item">
            <div className="temporaire">Image à venir</div>
          </div>
          <p>
            Une fois la météorite retrouvée, Gilvex utilisa le Nexus
            d'Obsidienne pour l'ouvrir et libéra l'entité qui lui parlait :
            Tartarus. Celui-ci lui promit le pouvoir d'arrêter les deux autres
            porteurs des Nexus d'Aurora et d'Émeraude en échange de son corps.
            Il lui révéla aussi que réunir les trois cristaux permettrait de
            reformer le Nexus d'Oblivion, donnant une puissance divine. Manipulé
            et persuadé de sauver le monde, Gilvex accepta. Mais Tartarus prit
            le contrôle, remonta à la surface… et commença sa conquête.
          </p>
          <p>
            Les deux porteurs de cristaux s'unirent contre lui et réussirent à
            sceller Tartarus toujours dans le corps de Gilvex au fond de
            l'océan. Dans un ultime geste pour se protéger, Tartarus fit
            remonter les eaux et engloutit de nouveau les terres ancestrales. Au
            fil des années, plusieurs duos de héros, choisis par les deux
            cristaux restants, ont tenté de le vaincre… mais aucun n'a réussi à
            l'anéantir définitivement.
          </p>
          <div className="item">
            <div className="temporaire">Image à venir</div>
          </div>
          <div className="item">
            <div className="temporaire">Image à venir</div>
          </div>
          <p>
            Des milliers d'années plus tard, les montagnes sont devenues
            surpeuplées. L'humanité s'adapte et construit des cités sur l'océan.
            C'est à cette époque qu'émergent deux nouveaux héros : Aïron,
            technicien des infrastructures sous-marines, et Maxina, ingénieure
            spécialisée en équipement d'exploration. Après avoir retrouvé les
            Nexus d'Aurora et d'Émeraude, guidés par les souvenirs des anciens
            porteurs, ils plongent vers les abysses, déterminés à mettre fin une
            fois pour toutes à Tartarus.
          </p>
        </article>
      </section>

      <section id="3">
        <h2>Annonces</h2>
        <p>Restez à l'affût des dernières mises à jour et annonces du jeu.</p>
        <article>{/* ici il y aura le dev blog */}</article>
      </section>

      <section id="4">
        <h2>Gallerie</h2>
        <article>
          <div className="gallerie">
            {/* contiendra la gallerie des screens shots du jeu lorsque nous auront les screenshots */}
            <div className="item">
              <div className="temporaire">Image à venir</div>
            </div>
            <div className="item">
              <div className="temporaire">Image à venir</div>
            </div>
            <div className="item">
              <div className="temporaire">Image à venir</div>
            </div>
            <div className="item">
              <div className="temporaire">Image à venir</div>
            </div>
            <div className="item">
              <div className="temporaire">Image à venir</div>
            </div>
            <div className="item">
              <div className="temporaire">Image à venir</div>
            </div>
            <div className="item">
              <div className="temporaire">Image à venir</div>
            </div>
            <div className="item">
              <div className="temporaire">Image à venir</div>
            </div>
            <div className="item">
              <div className="temporaire">Image à venir</div>
            </div>
          </div>
        </article>
      </section>

      <section id="5">
        <h2>L'équipe de développement</h2>
        <div className="equipe">
          {createurs.map((createur) => (
            <Createur
              key={createur.id}
              id={createur.id}
              nom={createur.nom}
              pronom={createur.pronom}
              role1={createur.role1}
              role2={createur.role2}
              interet={createur.interet}
              site={createur.site}
              {...props}
            />
          ))}
        </div>
      </section>

      {/* faire commentaire, ajouter commentaire et Plébiscite de la communauté */}
    </main>
  );
}

export default Principal;
