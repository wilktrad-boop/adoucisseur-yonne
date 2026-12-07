"use client";

import { useEffect } from "react";

/*
 * Formulaire de demande de devis ViteUnDevis (marque blanche, widget JS métier).
 *
 * Code généré dans l'espace affilié ViteUnDevis (« Marque blanche / Widget JS »,
 * widget dédié, détection manuelle, catégorie 154 « Adoucisseur d'eau »).
 * Le formulaire, la case de consentement téléphonique (loi n° 2025-594) et la
 * collecte des données sont entièrement gérés par ViteUnDevis : on ne touche
 * ni au contenu du formulaire ni aux données saisies.
 *
 * Règles :
 * - un seul widget par page (l'id du conteneur est fixé par le script) ;
 * - les leads doivent rester exclusifs à ViteUnDevis : ne pas ajouter d'autre
 *   formulaire ni de copie des demandes vers un tiers.
 */
const VUD_CONTAINER_ID = "vfc0afb46b4d";
const VUD_SCRIPT_URL = "https://www.viteundevis.com/fc0afb46b4/2433/154/";

declare global {
  interface Window {
    vud_partenaire_id?: string;
    vud_categorie_id?: string;
    vud_on_devis_sent?: () => void;
    rybbit?: { event: (name: string, properties?: Record<string, string | number>) => void };
  }
}

interface DevisWidgetProps {
  /** Code de suivi transmis à ViteUnDevis (statistiques par page dans l'espace affilié). */
  refererCode: string;
  className?: string;
}

export default function DevisWidget({ refererCode, className = "" }: DevisWidgetProps) {
  useEffect(() => {
    const conteneur = document.getElementById(VUD_CONTAINER_ID);
    if (!conteneur) return;
    // Le conteneur n'a pas d'enfant géré par React : le script y ajoute le formulaire.
    // On le vide pour ne jamais afficher deux formulaires après une navigation.
    conteneur.innerHTML = "";

    window.vud_partenaire_id = "2433";
    window.vud_categorie_id = "154";
    // Appelé par le script ViteUnDevis quand la demande de devis est envoyée.
    window.vud_on_devis_sent = () => {
      window.rybbit?.event("devis_envoye", { page: window.location.pathname });
    };

    const script = document.createElement("script");
    script.src = VUD_SCRIPT_URL;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [refererCode]);

  // referer_code : attribut lu par le script ViteUnDevis.
  const attributs = { referer_code: refererCode } as Record<string, string>;

  return (
    <div className={className}>
      <div id={VUD_CONTAINER_ID} className="min-h-[320px]" {...attributs} />
      <p className="mt-4 text-xs text-gray-500 text-center">
        Formulaire opéré par notre partenaire{" "}
        <a
          href="https://www.viteundevis.com/societe/confidentialite.php"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          ViteUnDevis.com
        </a>
        , qui transmet votre demande à des professionnels de votre secteur.{" "}
        <a href="/politique-confidentialite" className="underline">
          Politique de confidentialité
        </a>
      </p>
    </div>
  );
}
