import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <h1>Contact</h1>

      <p>Pour toute information, contactez-nous.</p>

      <ul className="contact-infos">
        <li>
          <span>Adresse :</span> Campus Universitaire BP 05, Mahdia, Tunisie
        </li>
        <li>
          <span>Email :</span> <a href="mailto:isima@isima.rnu.tn">isima@isima.rnu.tn</a>
        </li>
        <li>
          <span>Téléphone :</span> +216 73 683 100
        </li>
        <li>
          <span>Fax :</span> +216 73 683 120
        </li>
      </ul>

      <a className="contact-site" href="https://isima.rnu.tn/fr" target="_blank" rel="noreferrer">
        Site officiel de l'ISIMA
      </a>
    </section>
  );
}

export default Contact;
