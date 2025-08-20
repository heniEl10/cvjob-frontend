"use client";
import { DownloadCloudIcon } from "lucide-react";
import { downloadResume } from "@/app/lib/data";
import { Resume } from "@/app/lib/definitions";
import { useRouter } from "next/navigation";

const DownloadResume = ({ resume }: { resume: Resume }) => {
  const router = useRouter();
  const handleClick = async () => {
    try {
      const blob = await downloadResume(resume.id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${resume.name}.pdf`);
      document.body.appendChild(link);
      link.click();
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      } else {
        document.body.removeChild(link);
      }
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading resume:", error);
    }
    router.refresh();
  };

  return (
    <button className="download-button-outline" onClick={handleClick}>
      <DownloadCloudIcon className="w-5 h-5 mr-2" />
      Télécharger
    </button>
  );
};

export default DownloadResume;
