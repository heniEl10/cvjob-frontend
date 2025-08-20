import { useState, useEffect } from "react";
import { useTransition, animated, config } from "react-spring";
import Image from "next/image";
import Link from "next/link";
import JobSearchBar from "@/app/ui/home/search-jobs";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const images = [
  {
    src: "/slider-1.jpg",
    alt: "CVJob Illustration",
    title: "Révolutionnez votre recrutement avec CVJob",
    description: "Trouver le bon candidat pour le bon poste!",
  },
  {
    src: "/slider-2.jpg",
    alt: "CVJob Illustration",
    title: "Statistiques et Insights",
    description:
      "Des statistiques détaillées pour suivre l'évolution de vos offres et améliorer votre processus de recrutement.",
  },
  {
    src: "/slider-3.jpg",
    alt: "CVJob Illustration",
    title: "Recherche d'Emploi Simplifiée",
    description:
      "Trouvez des offres correspondant à votre profil et postulez en un clic.",
  },
];

const HeroComponent = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const transitions = useTransition(index, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
    config: config.molasses,
  });

  const nextSlide = () =>
    setIndex((prevIndex) => (prevIndex + 1) % images.length);
  const prevSlide = () =>
    setIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);

  return (
    <div className="w-full bg-background-400" id="hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative h-[500px] md:h-[600px] overflow-hidden rounded-b-xl">
          {transitions((style, i) => (
            <animated.div
              style={style}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={images[i].src}
                alt={images[i].alt}
                layout="fill"
                objectFit="cover"
                priority
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    {images[i].title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8">
                    {images[i].description}
                  </p>
                  <Link
                    href="/#how-it-works"
                    className="bg-orange-500 text-white py-3 px-8 rounded-full text-lg font-semibold hover:bg-orange-600 transition duration-300"
                  >
                    Comment ça marche?
                  </Link>
                </div>
              </div>
            </animated.div>
          ))}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full p-2 transition duration-300"
          >
            <ChevronLeftIcon className="h-6 w-6 text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full p-2 transition duration-300"
          >
            <ChevronRightIcon className="h-6 w-6 text-white" />
          </button>
        </div>
        <JobSearchBar />
      </div>
    </div>
  );
};

export default HeroComponent;
