import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CVJob - Votre solution de recrutement en ligne",
    short_name: "CVJob",
    description:
      "Découvrez CVJob: Votre plateforme de recrutement avancée pour l'analyse de CV, la gestion des candidats et les offres d'emploi au Marooc.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#71A121",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
    categories: [
      "entreprise",
      "productivité",
      "ressources humaines",
      "recrutement",
      "emploi",
      "stage",
      "formation",
      "Maroc",
      "portail d'emploi",
      "analyse de CV",
      "gestion des candidats",
      "Jobboard",
    ],
    lang: "fr-MA", // Français du Maroc
    orientation: "any",
    prefer_related_applications: false,
  };
}
