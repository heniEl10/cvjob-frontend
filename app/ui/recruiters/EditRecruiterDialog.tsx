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
import { Recruiter } from "@/app/lib/definitions";
import { updateRecruiter } from "@/app/lib/data";
import { useState } from "react";

const EditRecruiterDialog = ({
  recruiter,
  onRecruiterUpdate,
}: {
  recruiter: Recruiter;
  onRecruiterUpdate: (updatedRecruiter: Recruiter) => void;
}) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsUpdating(true);
    const formData = new FormData(e.currentTarget);
    const editedRecruiter = {
      id: Number(formData.get("id")),
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      company: String(formData.get("company")),
      position: String(formData.get("position")),
    };
    try {
      const updatedRecruiter = await updateRecruiter(editedRecruiter);
      onRecruiterUpdate(updatedRecruiter);
    } catch (error) {
      console.error("Failed to update recruiter:", error);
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
          <DialogTitle>Modifier les informations du candidat</DialogTitle>
          <DialogDescription>
            Modifiez les informations du candidat ci-dessous.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <form
            className="grid grid-cols-4 items-center gap-4"
            onSubmit={handleSubmit}
          >
            <input
              id="id"
              type="hidden"
              name="id"
              defaultValue={recruiter.id}
            />
            <label htmlFor="name" className="form-label text-right">
              Nom du candidat
            </label>
            <input
              id="name"
              type="text"
              className="form-input col-span-3"
              name="name"
              defaultValue={recruiter.name}
              required
            />
            <label htmlFor="email" className="form-label text-right">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="form-input col-span-3"
              name="email"
              defaultValue={recruiter.email}
              required
            />
            <label htmlFor="company" className="form-label text-right">
              Entreprise
            </label>
            <input
              id="company"
              type="text"
              className="form-input col-span-3"
              name="company"
              defaultValue={recruiter.company}
              required
            />
            <label htmlFor="position" className="form-label text-right">
              Poste
            </label>
            <input
              id="position"
              type="text"
              className="form-input col-span-3"
              name="position"
              defaultValue={recruiter.position}
              required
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

export default EditRecruiterDialog;
