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
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { JobPosting } from "@/app/lib/definitions";
import { updateMyJobPosting } from "@/app/lib/data";
import { useState } from "react";
import Image from "next/image";

const EditMyJobPostingDialog = ({
  job,
  onJobPostingUpdate,
}: {
  job: JobPosting;
  onJobPostingUpdate: (updatedJobPosting: JobPosting) => void;
}) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsUpdating(true);
    const formData = new FormData(e.currentTarget);
    formData.append("id", String(job.id));
    try {
      const updatedJobPosting = await updateMyJobPosting(formData);
      onJobPostingUpdate(updatedJobPosting);
    } catch (error) {
      console.error("Failed to update job:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="table-button">
          <PencilSquareIcon className="w-5 h-5 mr-2" />
          Modifier
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            Modifier les informations d&apos;offre d&apos;emploi
          </DialogTitle>
          <DialogDescription>
            Modifiez les informations de l&apos;offre d&apos;emploi ci-dessous.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <form
            className="grid grid-cols-4 items-center gap-4"
            onSubmit={handleSubmit}
            encType="multipart/form-data"
          >
            <input id="id" type="hidden" name="id" defaultValue={job.id} />
            <label htmlFor="title" className="form-label text-right">
              Titre
            </label>
            <input
              id="title"
              name="title"
              type="text"
              defaultValue={job.title}
              className="form-input col-span-3"
            />
            <label htmlFor="description" className="form-label text-right">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              defaultValue={job.description}
              className="form-input col-span-3"
            />
            <label htmlFor="type" className="form-label text-right">
              Type de contrat
            </label>
            <input
              id="type"
              name="type"
              type="text"
              defaultValue={job.type}
              className="form-input col-span-3"
            />
            <label htmlFor="city" className="form-label text-right">
              Ville
            </label>
            <input
              id="city"
              name="city"
              type="text"
              defaultValue={job.city}
              className="form-input col-span-3"
            />
            <label htmlFor="company" className="form-label text-right">
              Entreprise
            </label>
            <input
              id="company"
              name="company"
              type="text"
              defaultValue={job.company}
              className="form-input col-span-3"
            />
            <label htmlFor="status" className="form-label text-right">
              Statut
            </label>
            <select
              id="status"
              name="status"
              defaultValue={job.status!.toString()}
              className="form-select col-span-3"
            >
              {/* this is a boolean value => true: Open, false: Closed */}
              <option value="true">Ouvert</option>
              <option value="false">Fermé</option>
            </select>
            <label htmlFor="category" className="form-label text-right">
              Catégorie
            </label>
            <input
              id="category"
              name="category"
              type="text"
              defaultValue={job.category}
              className="form-input col-span-3"
            />
            <label htmlFor="company_logo" className="form-label text-right">
              Logo de l&apos;entreprise
            </label>
            <div className="col-span-3">
              {job.company_logo && (
                <Image
                  src={job.company_logo}
                  alt="Company Logo"
                  className="w-20 h-20 object-contain mb-2"
                />
              )}
              <input
                id="company_logo"
                name="company_logo"
                type="file"
                accept="image/*"
                className="form-input"
              />
            </div>
            <label
              htmlFor="number_of_candidates"
              className="form-label text-right"
            >
              Nombre de candidats
            </label>
            <input
              id="number_of_candidates"
              name="number_of_candidates"
              type="number"
              defaultValue={job.number_of_candidates}
              className="form-input col-span-3"
            />
            <DialogFooter className="col-span-4">
              <DialogClose asChild>
                <button
                  type="submit"
                  className="save-button"
                  disabled={isUpdating}
                >
                  {isUpdating ? "Enregistrement..." : "Enregistrer"}
                </button>
              </DialogClose>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditMyJobPostingDialog;
