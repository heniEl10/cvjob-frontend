"use client";
import { useEffect, useState } from "react";
import { fetchResume } from "@/app/lib/data";
import { Resume } from "@/app/lib/definitions";
import UploadResumeDialog from "@/app/ui/candidates/UploadResumeDialog";
import EditResumeDialog from "@/app/ui/candidates/EditResumeDialog";

const MonCV = () => {
  const [resume, setResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchResumeData = async () => {
    try {
      const data = await fetchResume();
      setResume(data);
    } catch (err: any) {
      if (err.response && err.response.status === 404) {
        setError("Vous n'avez pas encore de CV.");
      } else {
        setError("Une erreur s'est produite lors du chargement de votre CV.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumeData();
  }, []);

  const handleResumeUpdate = (updatedResume: Resume) => {
    setResume(updatedResume);
  };

  if (loading) return <div className="text-center mt-8">Chargement...</div>;
  if (error || !resume) {
    return (
      <div className="container mx-auto p-4 text-center">
        <p className="text-red-500 mb-4">{error || "Aucun CV trouvé."}</p>
        <UploadResumeDialog onResumeUpdate={handleResumeUpdate} />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <section className="mb-8">
        <h2 className="text-2xl text-gray-800 font-bold mb-4">
          Informations personnelles
        </h2>
        <p>
          <strong>Nom:</strong>
          <span className="text-gray-500 ml-3">{resume.name || "-"}</span>
        </p>
        <p>
          <strong>Email:</strong>
          <span className="text-gray-500 ml-3">{resume.email}</span>
        </p>
        <p>
          <strong>Téléphone:</strong>
          <span className="text-gray-500 ml-3">
            {resume.mobile_number || "-"}
          </span>
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl text-gray-800 font-bold mb-4">
          Expérience professionnelle
        </h2>
        {resume.experience.split("\n").map((exp, index) => (
          <div key={index} className="mb-4">
            <h3 className="text-lg font-semibold">{exp.split(",")[0]}</h3>
            <p className="text-gray-600">{exp.split(",").slice(1).join(",")}</p>
          </div>
        ))}
      </section>

      <section className="mb-8">
        <h2 className="text-2xl text-gray-800 font-bold mb-4">Éducation</h2>
        {resume.education.split("\n").map((edu, index) => (
          <div key={index} className="mb-2">
            <p className="font-semibold text-gray-500">{edu}</p>
          </div>
        ))}
      </section>

      <section className="mb-8">
        <h2 className="text-2xl text-gray-800 font-bold mb-4">Compétences</h2>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
          {resume.skills.split(",").map((skill, index) => (
            <span
              key={index}
              className="bg-gray-200 px-3 py-1 rounded-full text-sm text-center"
            >
              {skill.trim()}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl text-gray-800 font-bold mb-4">
          Gérer votre CV
        </h2>
        <div className="flex space-x-4">
          <UploadResumeDialog onResumeUpdate={handleResumeUpdate} />
          <EditResumeDialog
            resume={resume}
            onResumeUpdate={handleResumeUpdate}
          />
        </div>
      </section>
    </div>
  );
};

export default MonCV;
