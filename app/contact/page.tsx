import { Metadata } from "next";
import Section from "@/components/Section";
import DevisWidget from "@/components/DevisWidget";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact - Devis gratuit adoucisseur d'eau dans l'Yonne",
  description:
    "Demandez jusqu'à 3 devis gratuits d'adoucisseur d'eau dans l'Yonne : installation, entretien, dépannage. Auxerre, Sens, Joigny, Avallon, Migennes et tout le 89.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact - Devis gratuit adoucisseur d'eau dans l'Yonne",
    description:
      "Demandez jusqu'à 3 devis gratuits d'adoucisseur d'eau dans l'Yonne.",
    url: `${siteConfig.domain}/contact`,
  },
};

export default function ContactPage() {
  const villesDesservies = siteConfig.departement.mainCities.join(", ");
  return (
    <Section className="py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
          Contactez-nous
        </h1>
        <p className="text-lg text-gray-700 text-center mb-12 max-w-2xl mx-auto">
          Un projet d'installation, d'entretien ou de dépannage d'adoucisseur d'eau dans l'Yonne ?
          Décrivez-le dans le formulaire ci-dessous : votre demande est transmise à des
          professionnels de votre secteur, qui vous proposent leurs devis gratuits.
        </p>

        <div className="flex flex-col gap-12">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Informations de contact
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-primary-600 hover:text-primary-700"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Zone d'intervention</h3>
                <p className="text-gray-700">
                  Tout le département de l'Yonne ({villesDesservies} et de nombreuses autres communes)
                </p>
              </div>
            </div>
          </div>

          <div className="order-first bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Demande de devis gratuite
            </h2>
            <DevisWidget refererCode="contact" />
          </div>
        </div>
      </div>
    </Section>
  );
}













