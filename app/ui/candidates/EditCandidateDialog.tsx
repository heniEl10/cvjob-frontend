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
import { Candidate } from "@/app/lib/definitions";
import { updateCandidate } from "@/app/lib/data";
import { useState } from "react";

const EditCandidateDialog = ({
  candidate,
  onCandidateUpdate,
}: {
  candidate: Candidate;
  onCandidateUpdate: (updatedCandidate: Candidate) => void;
}) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsUpdating(true);
    const formData = new FormData(e.currentTarget);
    const editedCandidate = {
      id: Number(formData.get("id")),
      name: String(formData.get("name")),
      email: String(formData.get("email")),
    };
    try {
      const updatedCandidate = await updateCandidate(editedCandidate);
      onCandidateUpdate(updatedCandidate);
    } catch (error) {
      console.error("Failed to update candidate:", error);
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
              defaultValue={candidate.id}
            />
            <label htmlFor="name" className="form-label text-right">
              Nom du candidat
            </label>
            <input
              id="name"
              type="text"
              className="form-input col-span-3"
              name="name"
              defaultValue={candidate.name}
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
              defaultValue={candidate.email}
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

export default EditCandidateDialog;
