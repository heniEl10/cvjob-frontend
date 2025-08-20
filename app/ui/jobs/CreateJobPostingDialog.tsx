"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/app/ui/components/dialog";
import { PlusIcon } from "@heroicons/react/24/outline";
import { JobPosting } from "@/app/lib/definitions";
import { createJobPosting } from "@/app/lib/data";
import { useState } from "react";

const CreateJobPostingDialog = ({
  onJobPostingCreate,
}: {
  onJobPostingCreate: (newJobPosting: JobPosting) => void;
}) => {
  const [isCreating, setIsCreating] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsCreating(true);
    const formData = new FormData(e.currentTarget);
    try {
      const createdJobPosting = await createJobPosting(formData);
      onJobPostingCreate(createdJobPosting);
    } catch (error) {
      console.error("Failed to create job:", error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="import-button">
          <PlusIcon className="w-5 h-5 mr-2" />
          Créer une nouvelle offre d&apos;emploi
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Créer une nouvelle offre d&apos;emploi</DialogTitle>
          <DialogDescription>
            Remplissez les informations de la nouvelle offre d&apos;emploi
            ci-dessous.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <form
            className="grid grid-cols-4 items-center gap-4"
            onSubmit={handleSubmit}
          >
            <label htmlFor="title" className="form-label text-right">
              Titre
            </label>
            <input
              id="title"
              name="title"
              type="text"
              className="form-input col-span-3"
              placeholder="Titre de l'offre d'emploi"
              required
            />
            <label htmlFor="description" className="form-label text-right">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              className="form-input col-span-3"
              placeholder="Description de l'offre d'emploi"
              required
            />
            <label htmlFor="type" className="form-label text-right">
              Type de contrat
            </label>
            <input
              id="type"
              name="type"
              type="text"
              className="form-input col-span-3"
              placeholder="CDI, CDD, Stage, etc."
              required
            />
            <label htmlFor="city" className="form-label text-right">
              Ville
            </label>
            <input
              id="city"
              name="city"
              type="text"
              className="form-input col-span-3"
              placeholder="Casablanca, Rabat, etc."
              required
            />
            <label htmlFor="company" className="form-label text-right">
              Entreprise
            </label>
            <input
              id="company"
              name="company"
              type="text"
              className="form-input col-span-3"
              placeholder="Nom de l'entreprise"
              required
            />
            <label htmlFor="category" className="form-label text-right">
              Catégorie
            </label>
            <input
              id="category"
              name="category"
              type="text"
              className="form-input col-span-3"
              placeholder="Développement, Marketing, etc."
              required
            />
            <label htmlFor="status" className="form-label text-right">
              Statut
            </label>
            <select
              id="status"
              name="status"
              className="form-select col-span-3"
              required
            >
              <option value="true">Ouvert</option>
              <option value="false">Fermé</option>
            </select>
            <label htmlFor="company_logo" className="form-label text-right">
              Logo de l&apos;entreprise
            </label>
            <input
              id="company_logo"
              name="company_logo"
              type="file"
              accept="image/*"
              className="form-input col-span-3"
            />
            <label
              htmlFor="number_of_candidates"
              className="form-label text-right"
            >
              N/personnes souhaitées
            </label>
            <input
              id="number_of_candidates"
              name="number_of_candidates"
              type="number"
              className="form-input col-span-3"
              placeholder="Nombre de candidats souhaités"
            />
            <DialogFooter className="col-span-4">
              <DialogClose asChild>
                <button
                  type="submit"
                  className="save-button"
                  disabled={isCreating}
                >
                  {isCreating ? "Création..." : "Créer"}
                </button>
              </DialogClose>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateJobPostingDialog;
