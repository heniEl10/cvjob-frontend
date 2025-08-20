"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import JobSearchBar from "@/app/ui/home/search-jobs";
import JobList from "@/app/ui/home/job-list";
import JobDetails from "@/app/ui/home/job-details";
import { JobPosting } from "@/app/lib/definitions";
import { fetchJobs, fetchJobById } from "@/app/lib/data";

export default function JobsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <JobsContent />
    </Suspense>
  );
}

function JobsContent() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    const keywords = searchParams.get("keywords") || "";
    const location = searchParams.get("location") || "";
    const category = searchParams.get("category") || "";
    const jobId = searchParams.get("jobId");

    if (jobId) {
      loadJobById(jobId);
      loadJobs(keywords, location, category);
    } else {
      loadJobs(keywords, location, category);
    }

    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [searchParams]);

  const loadJobs = async (
    keywords: string,
    location: string,
    category: string,
  ) => {
    try {
      const fetchedJobs = await fetchJobs(keywords, location, category);
      setJobs(fetchedJobs);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  const loadJobById = async (jobId: string) => {
    try {
      const job = await fetchJobById(jobId);
      setSelectedJob(job);
    } catch (error) {
      console.error("Error fetching job by ID:", error);
    }
  };

  const handleSearch = async (
    keywords: string,
    location: string,
    category: string,
  ) => {
    await loadJobs(keywords, location, category);
  };

  const handleJobSelect = (job: JobPosting) => {
    setSelectedJob(job);
  };

  return (
    <div className="container mx-auto px-4 h-screen flex flex-col">
      <JobSearchBar onSearch={handleSearch} />
      <div className="flex flex-1 mt-8 overflow-hidden flex-col md:flex-row">
        <div
          className={`${
            isMobileView && selectedJob ? "hidden" : "block"
          } md:w-1/3 md:pr-4 overflow-hidden`}
        >
          <JobList jobs={jobs} onJobSelect={handleJobSelect} />
        </div>
        <div
          className={`${
            isMobileView && !selectedJob ? "hidden" : "block"
          } md:w-2/3 md:pl-4 overflow-hidden`}
        >
          <JobDetails job={selectedJob} onBack={() => setSelectedJob(null)} />
        </div>
      </div>
    </div>
  );
}
