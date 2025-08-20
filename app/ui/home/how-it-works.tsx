import { useState, useEffect } from "react";
import { User, CheckSquare, FileText, List } from "lucide-react";
import { RoughNotation } from "react-rough-notation";
import { motion } from "framer-motion";

interface StepProps {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const Step = ({ number, icon, title, description }: StepProps) => (
  <motion.div
    className="flex flex-col items-center text-center max-w-[250px] p-6 bg-white rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: number * 0.1 }}
  >
    <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-4 rounded-full mb-6 shadow-md">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-gray-800">
      {number}. {title}
    </h3>
    <p className="text-gray-600">{description}</p>
  </motion.div>
);

const HowItWorksComponent = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const steps = [
    {
      icon: <User className="text-white" size={32} />,
      title: "Je crée un nouveau compte",
      description:
        "J'entre toutes les informations me concernant pour améliorer ma visibilité.",
    },
    {
      icon: <FileText className="text-white" size={32} />,
      title: "Je joins mon CV",
      description:
        "Je joins mon CV à mon profil et les champs seront automatiquement remplis.",
    },
    {
      icon: <CheckSquare className="text-white" size={32} />,
      title: "Je valide mon profil",
      description: "Je valide mon profil et je suis prêt à postuler.",
    },
    {
      icon: <List className="text-white" size={32} />,
      title: "Je postule",
      description: "Je postule aux offres qui m'intéressent.",
    },
  ];

  return (
    <div
      className="py-16 bg-gradient-to-b from-gray-50 to-background-100"
      id="how-it-works"
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-center mb-16 text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Comment ça{" "}
          <RoughNotation
            type="highlight"
            show={show}
            color="rgba(240, 130, 0, 0.3)"
            strokeWidth={2}
            animationDuration={800}
          >
            marche ?
          </RoughNotation>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Step
              key={index}
              number={index + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorksComponent;
