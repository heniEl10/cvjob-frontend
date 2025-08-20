import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { checkIfApplied, apply } from "@/app/lib/data";
import { CheckSquare, Send } from "lucide-react";

interface ApplyButtonProps {
  jobId: number;
  onApplyStatusChange: (status: boolean) => void;
}

const ApplyButton: React.FC<ApplyButtonProps> = ({
  jobId,
  onApplyStatusChange,
}) => {
  const router = useRouter();
  const { status, data } = useSession();
  const [hasApplied, setHasApplied] = useState<boolean>(false);

  useEffect(() => {
    if (status === "authenticated" && data?.user.role === "candidate") {
      checkApplicationStatus();
    }
  }, [status, jobId]);

  const checkApplicationStatus = async () => {
    try {
      const data = await checkIfApplied(jobId);
      setHasApplied(data.has_applied);
      onApplyStatusChange(data.has_applied);
    } catch (error) {
      console.error("Error checking application status:", error);
    }
  };

  const applyToJob = async () => {
    if (status === "unauthenticated") {
      router.push("/signin");
    } else if (!hasApplied) {
      try {
        await apply(jobId);
        setHasApplied(true);
        onApplyStatusChange(true);
      } catch (error) {
        console.error("Error applying to job:", error);
        alert("Une erreur s'est produite lors de la postulation");
      }
    }
  };

  return (
    <button
      onClick={applyToJob}
      className={`px-6 py-2 rounded-full transition-colors duration-300 ${
        hasApplied
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-primary-700 hover:bg-orange-300"
      } text-white`}
      disabled={hasApplied}
    >
      {hasApplied ? (
        <>
          <CheckSquare className="inline-block mr-2" size={18} />
          <span className="mr-2 font-semibold">Déjà postulé</span>
        </>
      ) : (
        <>
          <Send className="inline-block mr-2" size={18} />
          <span className="mr-2 font-semibold">Postuler</span>
        </>
      )}
    </button>
  );
};

export default ApplyButton;
