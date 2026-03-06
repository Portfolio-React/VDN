import "./Principal.css";
import Createur from "./Createur";
import createurs from "../data/createurs.json";

function Principal(props) {
  return (
    <main className="Principal">
      <section id="1">
        <h2>Qui sont les développeurs</h2>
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

      <section id="2">
        <h2>2</h2>
        <article>
          <div className="cadreImg"></div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Perspiciatis, magnam a assumenda minus placeat beatae quia
            voluptatem explicabo incidunt ipsum tempore, facilis quisquam
            sapiente qui esse officiis fuga? Vero ducimus inventore consequuntur
            nam hic minus repellendus saepe nostrum facilis dolores, adipisci,
            impedit repudiandae ut. Minus eius dolore expedita cum culpa.
          </p>
        </article>
      </section>

      <section id="3">
        <h2>3</h2>
        <article>
          <div className="cadreImg"></div>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique
            voluptas laboriosam nemo tempore perspiciatis iste harum. Ipsa hic
            fugiat obcaecati itaque dolore modi vero voluptatibus doloremque,
            quidem architecto voluptas et!
          </p>
        </article>
      </section>

      <section id="4">
        <h2>4</h2>
        <article>
          <div className="cadreImg"></div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut tempora
            laudantium vitae quia earum ab eaque corporis optio quidem, at
            obcaecati officiis magnam eius saepe autem iure rerum. Culpa
            repellat corrupti atque nemo odit veniam modi nam quae nesciunt
            error! Tempore corporis aliquam perspiciatis quasi ab molestiae
            dolore temporibus dicta incidunt autem aspernatur eligendi libero
            explicabo cumque doloremque, vitae doloribus!
          </p>
        </article>
      </section>

      <section id="5">
        <h2>5</h2>
        <article>
          <div classNames="cadreImg"></div>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas
            deleniti saepe iure optio illum nobis suscipit assumenda earum
            dignissimos accusamus, voluptates, dolorem tempora eaque ex vel modi
            id. Placeat, beatae.
          </p>
        </article>
      </section>
    </main>
  );
}

export default Principal;
