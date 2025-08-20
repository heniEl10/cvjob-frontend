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
import { Resume } from "@/app/lib/definitions";
import { updateMyResume } from "@/app/lib/data";

const EditResumeDialog = ({
  resume,
  onResumeUpdate,
}: {
  resume: Resume;
  onResumeUpdate: (updatedResume: Resume) => void;
}) => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const editedResume = {
      id: Number(formData.get("id")),
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      mobile_number: String(formData.get("phone")),
      education: String(formData.get("education")),
      skills: String(formData.get("skills")),
      experience: String(formData.get("experience")),
    };
    try {
      const updatedResume = await updateMyResume(editedResume);
      onResumeUpdate(updatedResume);
    } catch (error) {
      console.error("Failed to update resume:", error);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="table-button">
          <PencilSquareIcon className="w-5 h-5 mr-2" />
          Modifier CV
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Modifier les informations du CV!</DialogTitle>
          <DialogDescription>
            Modifiez les informations du CV ci-dessous.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <form
            className="grid grid-cols-4 items-center gap-4"
            onSubmit={handleSubmit}
          >
            <input id="id" type="hidden" name="id" defaultValue={resume.id} />
            <label htmlFor="name" className="form-label text-right">
              Nom du candidat
            </label>
            <input
              id="name"
              type="text"
              className="form-input col-span-3"
              name="name"
              defaultValue={resume.name}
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
              defaultValue={resume.email}
              required
            />
            <label htmlFor="mobile_number" className="form-label text-right">
              Téléphone
            </label>
            <input
              id="phone"
              type="text"
              className="form-input col-span-3"
              name="phone"
              defaultValue={resume.mobile_number}
            />
            <label htmlFor="education" className="form-label text-right">
              Formation
            </label>
            <input
              id="education"
              type="text"
              className="form-input col-span-3"
              name="education"
              defaultValue={resume.education}
            />
            <label htmlFor="skills" className="form-label text-right">
              Compétences
            </label>
            <textarea
              id="skills"
              className="form-input col-span-3 h-24"
              name="skills"
              defaultValue={resume.skills}
            />
            <label htmlFor="experience" className="form-label text-right">
              Expérience
            </label>
            <textarea
              id="experience"
              className="form-input col-span-3 h-24"
              name="experience"
              defaultValue={resume.experience}
            />
            <DialogFooter className="col-span-4">
              <DialogClose asChild>
                <button type="submit" className="save-button">
                  Enregistrer
                </button>
              </DialogClose>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditResumeDialog;
