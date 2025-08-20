import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightFromLine } from "lucide-react";

interface FeatureProps {
  icon: string;
  title: string;
  description: string;
  animate: boolean;
  delay: number;
}

const Feature: React.FC<FeatureProps> = ({
  icon,
  title,
  description,
  animate,
  delay,
}) => {
  return (
    <div
      className={`flex items-start transition-all duration-1000 ease-out ${
        animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-primary-500 text-2xl mr-4 flex-shrink-0">{icon}</div>
      <div>
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

const FAQSection: React.FC = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-background-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row mb-16">
          <div className="lg:w-1/2 lg:pr-8 mb-8 lg:mb-0">
            <h4
              className={`text-sm font-semibold text-primary-600 mb-2 transition-all duration-1000 ease-out ${
                animate
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              RECRUTEURS
            </h4>
            <h2
              className={`text-3xl font-bold mb-8 transition-all duration-1000 ease-out ${
                animate
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              Vous êtes un Recruteur ?
            </h2>
            <div className="space-y-8">
              <Feature
                icon="⇄"
                title="Processus Simplifié"
                description="Toutes les candidatures reçues sont centralisées pour un suivi simplifié et efficace."
                animate={animate}
                delay={200}
              />
              <Feature
                icon="◊"
                title="Recherche de Talents"
                description="Trouvez les meilleurs talents dans notre base de données et contactez-les directement."
                animate={animate}
                delay={400}
              />
              <Feature
                icon="⟳"
                title="Statistiques et Insights"
                description="Des statistiques détaillées pour suivre l'évolution de vos offres et améliorer votre processus de recrutement."
                animate={animate}
                delay={600}
              />
            </div>
            <Link
              href="/signup/recruiter"
              className={`mt-8 inline-flex bg-primary-600 text-white font-bold py-2 px-4 rounded-md hover:bg-primary-700 transition duration-300 items-center ${
                animate
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: "800ms" }}
            >
              Espace Recruteur
              <ArrowRightFromLine className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <div
            className={`lg:w-1/2 transition-all duration-1000 ease-out ${
              animate ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
            style={{ transitionDelay: "1000ms" }}
          >
            <Image
              src="/slider14.webp"
              alt="recruiter"
              className="w-full h-auto rounded-lg"
              width={800}
              height={600}
            />
          </div>
        </div>
        <div className="flex flex-col-reverse lg:flex-row">
          <div
            className={`lg:w-1/2 transition-all duration-1000 ease-out ${
              animate
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
            style={{ transitionDelay: "1200ms" }}
          >
            <Image
              src="/candidate.jpg"
              alt="candidate"
              className="w-full h-auto rounded-lg"
              width={400}
              height={500}
            />
          </div>
          <div className="lg:w-1/2 lg:pl-8 mb-8 lg:mb-0">
            <h4
              className={`text-sm font-semibold text-primary-600 mb-2 transition-all duration-1000 ease-out ${
                animate
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: "1400ms" }}
            >
              CANDIDATS
            </h4>
            <h2
              className={`text-3xl font-bold mb-8 transition-all duration-1000 ease-out ${
                animate
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: "1500ms" }}
            >
              Vous êtes un Candidat ?
            </h2>
            <div className="space-y-8">
              <Feature
                icon="⇄"
                title="Recherche d'Emploi Simplifiée"
                description="Découvrez les offres d'emploi qui correspondent à votre profil et suivez l'évolution de vos candidatures."
                animate={animate}
                delay={1600}
              />
              <Feature
                icon="◊"
                title="Suivi Personnalisé"
                description="Un tableau de bord personnalisé pour suivre l'évolution de vos candidatures et rester informé des dernières offres."
                animate={animate}
                delay={1800}
              />
              <Feature
                icon="⟳"
                title="Visibilité Améliorée"
                description="Un profil complet pour mettre en avant vos compétences et attirer l'attention des recruteurs."
                animate={animate}
                delay={2000}
              />
            </div>
            <Link
              href="/signup/candidate"
              className={`mt-8 inline-flex bg-primary-600 text-white font-bold py-2 px-4 rounded-md hover:bg-primary-700 transition duration-300 items-center ${
                animate
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: "2200ms" }}
            >
              Espace Candidat
              <ArrowRightFromLine className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
