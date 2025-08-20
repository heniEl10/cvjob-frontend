"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/ui/components/dialog";
import { uploadResume } from "@/app/lib/data";
import { useRouter } from "next/navigation";
import { FileUpIcon, X } from "lucide-react";
import { useState } from "react";

const ImportResumeDialog = () => {
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (files.length === 0) return;

    setIsUploading(true);
    setUploadStatus(null);

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("resume", file);
    });

    try {
      await uploadResume(formData);
      setUploadStatus("Les CV ont été importés avec succès.");
      router.refresh();
      setTimeout(() => {
        setIsOpen(false);
        setFiles([]);
        setUploadStatus(null);
      }, 2000);
    } catch (error) {
      console.error("Error uploading resumes:", error);
      setUploadStatus(
        "Une erreur s'est produite lors de l'importation des CV.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="import-button" onClick={() => setIsOpen(true)}>
          <FileUpIcon className="w-5 h-5 mr-2" />
          Importer des CV
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Importer de nouveaux CV</DialogTitle>
          <DialogDescription>
            Vous pouvez importer un ou plusieurs CV en format PDF.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <form
            className="grid grid-cols-4 items-center gap-4"
            onSubmit={handleSubmit}
          >
            <div className="sm:col-span-4">
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <div className="flex text-sm text-gray-600">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-primary-200 hover:text-primary-100 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-100"
                    >
                      <span>Importer un fichier</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        multiple
                        accept=".pdf"
                        onChange={handleFileChange}
                      />
                    </label>
                    <p className="pl-1">ou glissez et déposez</p>
                  </div>
                  <p className="text-xs text-gray-500">PDF jusqu&apos;à 10MB</p>
                </div>
              </div>
            </div>
            {files.length > 0 && (
              <div className="sm:col-span-4">
                <h4 className="text-sm font-medium text-gray-900">
                  Fichiers sélectionnés:
                </h4>
                <ul className="mt-2 divide-y divide-gray-200">
                  {files.map((file, index) => (
                    <li
                      key={index}
                      className="py-2 flex justify-between items-center"
                    >
                      <span className="text-sm text-gray-500">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {uploadStatus && (
              <div
                className={`sm:col-span-4 text-sm ${uploadStatus.includes("succès") ? "text-green-600" : "text-red-600"}`}
              >
                {uploadStatus}
              </div>
            )}
            <DialogFooter className="col-span-4">
              <button
                type="submit"
                className="save-button"
                disabled={isUploading || files.length === 0}
              >
                {isUploading ? "Importation..." : "Importer"}
              </button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ImportResumeDialog;
