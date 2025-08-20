import {
  BlogPost,
  Candidate,
  JobPosting,
  Recruiter,
  Resume,
} from "@/app/lib/definitions";
// import { unstable_noStore as noStore } from "next/cache";
import axiosClient from "@/app/lib/axiosClient";
import { cache } from "react";

export async function fetchCandidates(
  page = 1,
  pageSize = 10,
  searchTerm = "",
) {
  try {
    const response = await axiosClient.get(
      `/admin/candidates/?page=${page}&page_size=${pageSize}&search=${searchTerm}`,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error fetching the candidates!", error);
    throw error;
  }
}

export async function fetchRecruiters(
  page = 1,
  pageSize = 10,
  searchTerm = "",
) {
  try {
    const response = await axiosClient.get(
      `/admin/recruiters/?page=${page}&page_size=${pageSize}&search=${searchTerm}`,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error fetching the recruiters!", error);
    throw error;
  }
}

export async function updateCandidate(candidate: Candidate) {
  try {
    const response = await axiosClient.put(
      `/admin/candidates/${candidate.id}/`,
      candidate,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error!", error);
    throw error;
  }
}

export async function updateRecruiter(recruiter: Recruiter) {
  try {
    const response = await axiosClient.put(
      `/admin/recruiters/${recruiter.id}/`,
      recruiter,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error!", error);
    throw error;
  }
}

export async function deleteCandidate(id: number) {
  try {
    const response = await axiosClient.delete(`/admin/candidates/${id}/`);
    return response.data;
  } catch (error) {
    console.error("There was an error!", error);
    throw error;
  }
}

export async function deleteRecruiter(id: number) {
  try {
    const response = await axiosClient.delete(`/admin/recruiters/${id}/`);
    return response.data;
  } catch (error) {
    console.error("There was an error!", error);
    throw error;
  }
}

export async function fetchResumes(
  page = 1,
  pageSize = 10,
  searchTerm = "",
  educationFilter = "all",
) {
  try {
    const response = await axiosClient.get(
      `/admin/resumes/?page=${page}&page_size=${pageSize}&search=${searchTerm}&education=${educationFilter}`,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error fetching the resumes!", error);
    throw error;
  }
}

export async function updateResume(resume: Resume) {
  try {
    const response = await axiosClient.put(
      `/admin/resumes/${resume.id}/`,
      resume,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error!", error);
    throw error;
  }
}

export async function deleteResume(id: number) {
  try {
    const response = await axiosClient.delete(`/admin/resumes/${id}/`);
    return response.data;
  } catch (error) {
    console.error("There was an error!", error);
    throw error;
  }
}

export async function downloadResume(id: number): Promise<Blob> {
  try {
    const response = await axiosClient.get(`/admin/resumes/${id}/download/`, {
      responseType: "blob",
    });
    if (response.data instanceof Blob) {
      return response.data;
    } else {
      throw new Error("Response is not a Blob");
    }
  } catch (error) {
    console.error("There was an error downloading the resume:", error);
    throw error;
  }
}

export async function uploadResume(formData: FormData) {
  try {
    const response = await axiosClient.post(
      "/admin/resumes/upload/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return response.data;
  } catch (error) {
    console.error("There was an error!", error);
    throw error;
  }
}

export async function fetchCVRegistrationRate(period: string = "week") {
  try {
    const response = await axiosClient.get(
      `/stats/cv-registration-rate/?period=${period}/`,
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching CV registration rate!", error);
    throw error;
  }
}

export async function fetchApplicationRate(period: string = "week") {
  try {
    const response = await axiosClient.get(
      `/stats/application-rate/?period=${period}/`,
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching application rate!", error);
    throw error;
  }
}

export async function fetchAdminStats() {
  try {
    const response = await axiosClient.get("/admin/stats/");
    return response.data;
  } catch (error) {
    console.error("Error fetching admin stats!", error);
    throw error;
  }
}

export async function fetchRecruiterStats() {
  try {
    const response = await axiosClient.get("/recruiter/stats/");
    return response.data;
  } catch (error) {
    console.error("Error fetching recruiter stats!", error);
    throw error;
  }
}

export async function fetchCandidateStats() {
  try {
    const response = await axiosClient.get("/candidate/stats/");
    return response.data;
  } catch (error) {
    console.error("Error fetching candidate stats!", error);
    throw error;
  }
}

export const fetchLocations = cache(async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/locations/`,
      { next: { revalidate: 7200 } }, // 2 hours
    );
    if (!response.ok) {
      throw new Error("Failed to fetch locations");
    }
    return response.json();
  } catch (error) {
    console.error("Error fetching locations!", error);
    throw error;
  }
});

export const fetchCategories = cache(async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/categories/`,
      { next: { revalidate: 7200 } }, // Cache for 2 hours
    );
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    return response.json();
  } catch (error) {
    console.error("Error fetching categories!", error);
    throw error;
  }
});

export async function fetchJobs(
  keywords?: string,
  location?: string,
  category?: string,
) {
  const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/job-postings/`;
  const params = new URLSearchParams();
  if (keywords) params.append("keywords", keywords);
  if (location) params.append("location", location);
  if (category) params.append("category", category);

  const url = `${apiUrl}?${params.toString()}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching jobs!", error);
    throw error;
  }
}

export async function fetchJobPostings(
  page = 1,
  pageSize = 10,
  searchTerm = "",
) {
  try {
    const response = await axiosClient.get(
      `/admin/jobs/?page=${page}&page_size=${pageSize}&search=${searchTerm}`,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error fetching jobs!", error);
    throw error;
  }
}

export async function fetchMyJobPostings(
  page = 1,
  pageSize = 10,
  searchTerm = "",
) {
  try {
    const response = await axiosClient.get(
      `/recruiter/jobs/?page=${page}&page_size=${pageSize}&search=${searchTerm}`,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error fetching my jobs!", error);
    throw error;
  }
}

export async function createJobPosting(formData: FormData) {
  try {
    const response = await axiosClient.post("/admin/jobs/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("There was an error creating the job posting!", error);
    throw error;
  }
}

export async function createMyJobPosting(formData: FormData) {
  try {
    const response = await axiosClient.post("/recruiter/jobs/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("There was an error creating the job posting!", error);
    throw error;
  }
}

export async function updateJobPosting(formData: FormData) {
  const id = formData.get("id");
  if (!id) {
    throw new Error("Job ID is missing in the form data");
  }
  try {
    const response = await axiosClient.put(`/admin/jobs/${id}/`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("There was an error updating the job posting!", error);
    throw error;
  }
}

export async function updateMyJobPosting(formData: FormData) {
  const id = formData.get("id");
  if (!id) {
    throw new Error("Job ID is missing in the form data");
  }
  try {
    const response = await axiosClient.put(`/recruiter/jobs/${id}/`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("There was an error updating the job posting!", error);
    throw error;
  }
}

export async function deleteJobPosting(id: number) {
  try {
    const response = await axiosClient.delete(`/admin/jobs/${id}/`);
    return response.data;
  } catch (error) {
    console.error("There was an error deleting the job posting!", error);
    throw error;
  }
}

export async function deleteMyJobPosting(id: number) {
  try {
    const response = await axiosClient.delete(`/recruiter/jobs/${id}/`);
    return response.data;
  } catch (error) {
    console.error("There was an error deleting the job posting!", error);
    throw error;
  }
}

export async function fetchJobPostingApplicants(jobId: number) {
  try {
    const response = await axiosClient.get(`/admin/jobs/${jobId}/applicants/`);
    return response.data;
  } catch (error) {
    console.error("There was an error fetching job posting applicants!", error);
    throw error;
  }
}

export async function fetchMyJobPostingApplicants(jobId: number) {
  try {
    const response = await axiosClient.get(
      `/recruiter/jobs/${jobId}/applicants/`,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error fetching job posting applicants!", error);
    alert("Une erreur s'est produite lors de la récupération des candidats");
    throw error;
  }
}

export async function updateApplicationStatus(
  applicationId: number,
  newStatus: string,
) {
  try {
    const response = await axiosClient.patch(
      `/applications/${applicationId}/update_status/`,
      {
        status: newStatus,
      },
    );
    return response.data;
  } catch (error) {
    console.error("There was an error updating application status!", error);
    alert(
      "Une erreur s'est produite lors de la mise à jour du statut de l'application",
    );
    throw error;
  }
}

export async function checkIfApplied(jobId: number) {
  try {
    const response = await axiosClient.get(
      `/candidate/${jobId}/check_application/`,
    );
    return response.data;
  } catch (error) {
    console.error("There was an error checking if applied!", error);
    alert("Une erreur s'est produite lors de la vérification de l'application");
    throw error;
  }
}

export async function apply(jobId: number) {
  try {
    const response = await axiosClient.post(`/candidate/${jobId}/apply/`);
    return response.data;
  } catch (error) {
    console.error("There was an error applying to the job!", error);
    throw error;
  }
}

export async function fetchResume() {
  try {
    const response = await axiosClient.get<Resume>("/candidate/my_resume/");
    return response.data;
  } catch (error) {
    console.error("There was an error fetching the resume!", error);
    throw error;
  }
}

export async function uploadMyResume(formData: FormData) {
  try {
    const response = await axiosClient.post(
      "/candidate/upload_resume/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return response.data;
  } catch (error) {
    console.error("There was an error uploading the resume!", error);
    throw error;
  }
}

export async function updateMyResume(resume: Resume) {
  try {
    const response = await axiosClient.put("/candidate/my_resume/", resume);
    return response.data;
  } catch (error) {
    console.error("There was an error updating the resume!", error);
    throw error;
  }
}

export async function fetchMyApplications() {
  try {
    const response = await axiosClient.get("/candidate/list_applications/");
    return response.data;
  } catch (error) {
    console.error("There was an error fetching my applications!", error);
    throw error;
  }
}

export async function getLatestJobPosts(): Promise<JobPosting[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  try {
    const response = await fetch(`${baseUrl}/job-postings/latest/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching latest job posts:", error);
    throw error;
  }
}

export async function fetchJobById(jobId: string): Promise<JobPosting> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  try {
    const response = await fetch(`${baseUrl}/job-postings/${jobId}/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching job by ID:", error);
    throw error;
  }
}
