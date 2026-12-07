import { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import DevisWidget from "@/components/DevisWidget";
import JsonLd from "@/components/JsonLd";
import RelatedServices from "@/components/RelatedServices";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Dépannage adoucisseur d'eau dans l'Yonne – devis gratuit",
  description:
    "Dépannage et réparation d'adoucisseur d'eau dans l'Yonne : décrivez la panne et comparez jusqu'à 3 devis de professionnels. Auxerre, Sens, Joigny et tout le 89.",
  alternates: {
    canonical: "/depannage-adoucisseur",
  },
  openGraph: {
    title: "Dépannage adoucisseur d'eau dans l'Yonne – devis gratuit",
    description:
      "Dépannage et réparation d'adoucisseur d'eau dans l'Yonne : jusqu'à 3 devis de professionnels de votre secteur.",
    url: `${siteConfig.domain}/depannage-adoucisseur`,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Dépannage d'adoucisseur d'eau",
  provider: {
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.name,
  },
  areaServed: {
    "@type": "State",
    name: siteConfig.departement.departementName,
  },
  description:
    "Mise en relation avec des professionnels du dépannage d'adoucisseurs d'eau dans le département de l'Yonne.",
};

export default function DepannagePage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      
      <Section className="bg-gradient-to-br from-primary-50 to-white py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Dépannage d'adoucisseur d'eau dans l'Yonne
        </h1>
        <p className="text-lg text-gray-700 max-w-3xl">
          Votre adoucisseur d'eau ne fonctionne plus correctement ? Décrivez la panne : votre
          demande est transmise à des professionnels du dépannage de votre secteur, partout dans
          l'{siteConfig.departement.departementName}, qui vous recontactent pour diagnostiquer et
          réparer l'appareil.
        </p>
      </Section>

      <Section>
        <div className="max-w-4xl mx-auto space-y-12">
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Problèmes courants avec un adoucisseur d'eau
            </h2>
            <div className="text-gray-700 space-y-4">
              <p>
                Plusieurs problèmes peuvent affecter le fonctionnement d'un adoucisseur d'eau.
                Voici les pannes les plus courantes :
              </p>
              
              <div className="space-y-4">
                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    L'adoucisseur ne se régénère plus
                  </h3>
                  <p>
                    Causes possibles : problème de programmation, vanne défectueuse, résine
                    saturée, problème électrique. Un professionnel peut diagnostiquer et réparer
                    le problème.
                  </p>
                </div>

                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Eau non adoucie ou mal adoucie
                  </h3>
                  <p>
                    L'eau reste dure malgré l'adoucisseur. Causes possibles : résine usée ou
                    saturée, problème de régénération, réglages incorrects, vanne défectueuse.
                  </p>
                </div>

                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Fuite d'eau
                  </h3>
                  <p>
                    Présence d'eau autour de l'adoucisseur. Causes possibles : joint défectueux,
                    raccordement mal serré, vanne qui fuit, réservoir fissuré. Intervention
                    urgente recommandée.
                  </p>
                </div>

                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Consommation excessive de sel
                  </h3>
                  <p>
                    Le sel se consomme trop rapidement. Causes possibles : régénération trop
                    fréquente, problème de programmation, fuite dans le bac à sel.
                  </p>
                </div>

                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Bruit anormal
                  </h3>
                  <p>
                    L'adoucisseur fait des bruits inhabituels. Causes possibles : problème de
                    vanne, résine qui bouge, problème de pompe, encrassement.
                  </p>
                </div>

                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Eau salée au robinet
                  </h3>
                  <p>
                    L'eau a un goût salé. Causes possibles : problème de régénération, vanne qui
                    reste ouverte, résine saturée. Problème à résoudre rapidement.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Diagnostic et réparation par un professionnel
            </h2>
            <div className="text-gray-700 space-y-4">
              <p>
                En cas de panne, il est recommandé de faire appel à un professionnel qui pourra :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong>Diagnostiquer le problème :</strong> Identification précise de la cause
                  de la panne grâce à un diagnostic complet
                </li>
                <li>
                  <strong>Proposer une solution :</strong> Réparation, remplacement de pièces, ou
                  remplacement de l'appareil si nécessaire
                </li>
                <li>
                  <strong>Planifier l'intervention :</strong> le délai dépend du professionnel
                  et de sa disponibilité — précisez l'urgence dans votre demande
                </li>
                <li>
                  <strong>Garantir la réparation :</strong> Travaux garantis avec pièces de
                  qualité
                </li>
              </ul>
              <p>
                Ne tentez pas de réparer vous-même un adoucisseur, surtout en cas de problème
                électrique ou de fuite. Un professionnel dispose des compétences et des outils
                nécessaires pour intervenir en toute sécurité. Pour éviter les pannes, pensez à programmer un{" "}
                <Link href="/entretien-adoucisseur" className="text-primary-600 hover:text-primary-700 font-medium underline">
                  entretien régulier de votre adoucisseur
                </Link>.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Panne urgente : les bons réflexes
            </h2>
            <div className="text-gray-700 space-y-4">
              <p>
                En cas de panne critique (fuite importante, eau salée, panne totale), voici
                comment limiter les dégâts en attendant le professionnel :
              </p>
              <div className="bg-primary-50 p-6 rounded-lg">
                <ul className="list-disc list-inside space-y-2">
                  <li>Fermez la vanne d'arrivée ou passez l'adoucisseur en position bypass</li>
                  <li>Débranchez l'appareil en cas de fuite près de la prise électrique</li>
                  <li>Signalez l'urgence dans votre demande de devis</li>
                  <li>Exigez un devis écrit avant toute intervention</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Quand remplacer plutôt que réparer ?
            </h2>
            <div className="text-gray-700 space-y-4">
              <p>
                Parfois, il est plus économique de remplacer un adoucisseur plutôt que de le
                réparer. C'est le cas notamment si :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>L'appareil est très ancien (plus de 15 ans)</li>
                <li>Le coût de réparation dépasse 50% du prix d'un nouvel appareil</li>
                <li>Plusieurs pannes se succèdent</li>
                <li>L'appareil est obsolète et les pièces sont difficiles à trouver</li>
                <li>La consommation d'énergie est excessive</li>
              </ul>
              <p>
                Un professionnel peut vous conseiller sur l'opportunité de réparer ou de remplacer
                votre adoucisseur en fonction de votre situation. Si un remplacement est nécessaire, consultez la page{" "}
                <Link href="/adoucisseur" className="text-primary-600 hover:text-primary-700 font-medium underline">
                  installation d'adoucisseur dans l'Yonne
                </Link> et les{" "}
                <Link href="/prix-adoucisseur" className="text-primary-600 hover:text-primary-700 font-medium underline">
                  tarifs pour l'achat et la pose d'un adoucisseur
                </Link>.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Dépannage adoucisseur dans l'Yonne : zones d'intervention
            </h2>
            <div className="text-gray-700 space-y-4">
              <p>
                Vous pouvez demander des devis de dépannage d'adoucisseur partout dans
                l'Yonne. Chaque zone présente des caractéristiques d'eau différentes :
              </p>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
                {[
                  { href: "/villes/auxerre", label: "Auxerre (89000)", detail: "eau dure 25-35 TH" },
                  { href: "/villes/sens", label: "Sens (89100)", detail: "eau très dure 28-38 TH" },
                  { href: "/villes/joigny", label: "Joigny (89300)", detail: "eau dure 26-36 TH" },
                  { href: "/villes/avallon", label: "Avallon (89200)", detail: "eau dure 24-34 TH" },
                  { href: "/villes/migennes", label: "Migennes (89400)", detail: "eau très dure 27-37 TH" },
                  { href: "/villes/tonnerre", label: "Tonnerre (89700)", detail: "eau dure 25-35 TH" },
                  { href: "/villes/moneteau", label: "Monéteau (89470)", detail: "eau dure 25-34 TH" },
                  { href: "/villes/villeneuve-sur-yonne", label: "Villeneuve-sur-Yonne (89500)", detail: "eau très dure 28-38 TH" },
                ].map((ville) => (
                  <li key={ville.href} className="bg-gray-50 rounded-lg p-3">
                    <Link href={ville.href} className="text-primary-600 hover:text-primary-700 font-medium underline block">
                      {ville.label}
                    </Link>
                    <span className="text-sm text-gray-500">{ville.detail}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                Votre ville ne figure pas dans cette liste ? La demande de devis est ouverte à
                toutes les communes de l'Yonne (89).
              </p>
            </div>
          </section>

          <section>
            <RelatedServices currentService="depannage-adoucisseur" />
          </section>
        </div>
      </Section>

      <Section className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
            Besoin d'une intervention de dépannage ?
          </h2>
          <p className="text-center text-gray-700 mb-8">
            Décrivez la panne de votre adoucisseur d'eau : votre demande est transmise à des
            professionnels du dépannage dans l'Yonne, qui vous recontactent.
          </p>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <DevisWidget refererCode="depannage" />
          </div>
        </div>
      </Section>
    </>
  );
}













