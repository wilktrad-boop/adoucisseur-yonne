import { Metadata } from "next";
import Section from "@/components/Section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité - RGPD",
  description: "Politique de confidentialité et protection des données personnelles du site adoucisseur-yonne.fr",
  alternates: {
    canonical: "/politique-confidentialite",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <Section className="py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Politique de confidentialité
        </h1>

        <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Introduction
            </h2>
            <p>
              La présente politique de confidentialité a pour objet d'informer les utilisateurs
              du site {siteConfig.domain} sur la manière dont {siteConfig.name} collecte, utilise
              et protège les informations personnelles qui lui sont communiquées.
            </p>
            <p>
              Cette politique est conforme au Règlement Général sur la Protection des Données
              (RGPD) et à la loi Informatique et Libertés.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Demandes de devis : qui collecte vos données
            </h2>
            <p>
              Le formulaire de demande de devis affiché sur ce site est fourni et opéré par
              ViteUnDevis.com (ForumConstruire SARL, La Teste-de-Buch), notre partenaire de mise en
              relation. Les données que vous y saisissez (nom, prénom, adresse, code postal, ville,
              téléphone, e-mail, description du projet) sont collectées directement par
              ViteUnDevis.com : elles ne sont ni reçues ni conservées par {siteConfig.name}.
            </p>
            <p>
              ViteUnDevis.com transmet votre demande à des professionnels de votre secteur afin
              qu'ils vous proposent leurs devis. Le traitement de ces données, leur durée de
              conservation et l'exercice de vos droits sont décrits dans la{" "}
              <a
                href="https://www.viteundevis.com/societe/confidentialite.php"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 underline"
              >
                politique de confidentialité de ViteUnDevis.com
              </a>
              , qui indique aussi la{" "}
              <a
                href="https://www.viteundevis.com/societe/confidentialite.php#partenaires"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 underline"
              >
                liste des partenaires susceptibles de vous contacter
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Consentement au contact téléphonique
            </h2>
            <p>
              Conformément à la loi n° 2025-594 du 30 juin 2025, vous n'êtes contacté par téléphone
              qu'après avoir coché, dans le formulaire, la case dédiée au consentement téléphonique.
              Cette case n'est jamais pré-cochée et reste distincte de l'acceptation des conditions
              d'utilisation. Vous pouvez retirer ce consentement à tout moment auprès de
              ViteUnDevis.com. Vous pouvez également vous inscrire sur la liste d'opposition au
              démarchage téléphonique{" "}
              <a
                href="https://www.bloctel.gouv.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 underline"
              >
                bloctel.gouv.fr
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Données traitées par {siteConfig.name}
            </h2>
            <p>
              {siteConfig.name} ne traite que les messages que vous lui adressez directement par
              e-mail ({siteConfig.contact.email}), pour y répondre. Ils sont conservés le temps
              nécessaire à cette réponse, et au plus 3 ans après le dernier échange.
            </p>
            <p>
              La mesure d'audience du site est réalisée avec Rybbit, un outil sans cookie qui
              produit des statistiques de visite anonymes (pages vues, provenance, type
              d'appareil) et ne conserve pas votre adresse IP.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Base légale
            </h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Demande de devis : votre consentement, recueilli par ViteUnDevis.com dans son
                formulaire
              </li>
              <li>Réponse à vos e-mails : les mesures précontractuelles que vous sollicitez</li>
              <li>Statistiques de visite anonymes : notre intérêt légitime à améliorer le site</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Partage des données
            </h2>
            <p>
              {siteConfig.name} ne vend ni ne transmet de données personnelles. Les demandes de
              devis sont transmises aux professionnels par ViteUnDevis.com, dans les conditions
              décrites dans sa politique de confidentialité.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. Vos droits
            </h2>
            <p>
              Conformément au RGPD, vous disposez des droits suivants :
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Droit d'accès :</strong> Vous pouvez obtenir une copie de vos données
                personnelles
              </li>
              <li>
                <strong>Droit de rectification :</strong> Vous pouvez corriger vos données
                inexactes ou incomplètes
              </li>
              <li>
                <strong>Droit à l'effacement :</strong> Vous pouvez demander la suppression de
                vos données
              </li>
              <li>
                <strong>Droit à la limitation :</strong> Vous pouvez demander la limitation du
                traitement de vos données
              </li>
              <li>
                <strong>Droit à la portabilité :</strong> Vous pouvez récupérer vos données dans
                un format structuré
              </li>
              <li>
                <strong>Droit d'opposition :</strong> Vous pouvez vous opposer au traitement de
                vos données
              </li>
              <li>
                <strong>Droit de retirer votre consentement :</strong> À tout moment, vous pouvez
                retirer votre consentement au traitement de vos données
              </li>
            </ul>
            <p>
              Pour exercer ces droits, contactez-nous à l'adresse : {siteConfig.contact.email}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              8. Cookies
            </h2>
            <p>
              Ce site ne dépose lui-même aucun cookie de suivi ou de publicité, et sa mesure
              d'audience (Rybbit) fonctionne sans cookie.
            </p>
            <p>
              Le formulaire de demande de devis est chargé depuis viteundevis.com. Il fait appel à
              des ressources externes (bibliothèque jQuery et police Roboto hébergées par Google) et
              ViteUnDevis.com peut déposer ses propres cookies, notamment pour identifier le site
              d'où provient la demande. Ces cookies relèvent de la{" "}
              <a
                href="https://www.viteundevis.com/societe/confidentialite.php"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 underline"
              >
                politique de ViteUnDevis.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              9. Sécurité des données
            </h2>
            <p>
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour
              protéger vos données personnelles contre tout accès non autorisé, perte, destruction
              ou altération.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              10. Contact
            </h2>
            <p>
              Pour toute question concernant cette politique de confidentialité ou le traitement
              de vos données personnelles, vous pouvez nous contacter :
            </p>
            <p>
              <strong>Email :</strong> {siteConfig.contact.email}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              11. Réclamation
            </h2>
            <p>
              Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une
              réclamation auprès de la Commission Nationale de l'Informatique et des Libertés
              (CNIL) :
            </p>
            <p>
              <strong>CNIL</strong>
              <br />
              3 Place de Fontenoy - TSA 80715
              <br />
              75334 PARIS CEDEX 07
              <br />
              Téléphone : 01 53 73 22 22
              <br />
              Site web : www.cnil.fr
            </p>
          </section>

          <section>
            <p className="text-sm text-gray-500 mt-8">
              Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")}
            </p>
          </section>
        </div>
      </div>
    </Section>
  );
}

