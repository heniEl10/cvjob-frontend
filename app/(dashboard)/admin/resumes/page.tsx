"use client";

import { useState, useEffect } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import EditResumeDialog from "@/app/ui/resumes/EditResumeDialog";
import DeleteResumeDialog from "@/app/ui/resumes/DeleteResumeDialog";
import ImportResumeDialog from "@/app/ui/resumes/ImportResumeDialog";
import DownloadButton from "@/app/ui/resumes/DownloadResume";
import { fetchResumes } from "@/app/lib/data";
import { Resume } from "@/app/lib/definitions";
import { TableSkeleton } from "@/app/ui/components/skeletons";

const ResumesPage = () => {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [pageSize, setPageSize] = useState(5);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentSearch, setCurrentSearch] = useState("");
  const [educationFilter, setEducationFilter] = useState("all");

  useEffect(() => {
    const loadResumes = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchResumes(
          currentPage,
          pageSize,
          currentSearch,
          educationFilter === "all" ? "" : educationFilter,
        );
        setResumes(data.results);
        setTotalPages(data.total_pages);
      } catch (error) {
        console.error("Failed to fetch resumes:", error);
        setError("Échec du chargement des CV. Veuillez réessayer plus tard.");
      }
      setIsLoading(false);
    };

    loadResumes();
  }, [currentPage, pageSize, currentSearch, educationFilter]);

  const handleResumeUpdate = (updatedResume: Resume) => {
    setResumes((prevResumes) =>
      prevResumes.map((resume) =>
        resume.id === updatedResume.id ? updatedResume : resume,
      ),
    );
  };

  const handleResumeDelete = (deletedResumeId: number) => {
    setResumes((prevResumes) =>
      prevResumes.filter((resume) => resume.id !== deletedResumeId),
    );
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const handlePageSizeChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setPageSize(Number(event.target.value));
    setCurrentPage(1);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCurrentSearch(searchTerm);
    setCurrentPage(1);
  };

  const handleEducationFilterChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setEducationFilter(event.target.value);
    setCurrentPage(1);
  };

  if (isLoading) {
    return <TableSkeleton />;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className="flex flex-col">
      <div className="overflow-x-auto">
        <div className="py-2 align-middle inline-block min-w-full">
          <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
            <div className="bg-white px-6 py-3 flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-gray-200 sm:px-6">
              <div className="flex mb-2 justify-between w-full">
                <div className="flex">
                  <div className="lg:w-96 mb-2">
                    <form className="flex w-full" onSubmit={handleSearchSubmit}>
                      <label htmlFor="search" className="sr-only">
                        Search
                      </label>
                      <input
                        type="text"
                        name="search"
                        id="search"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="block w-full shadow-sm focus:ring-primary-700 focus:border-primary-700 sm:text-sm border-gray-300 rounded-md"
                        placeholder="Rechercher par compétence, formation, expérience ..."
                      />
                    </form>
                  </div>
                  <div className="ml-3">
                    <label htmlFor="filter" className="sr-only">
                      Formation
                    </label>
                    <select
                      id="education"
                      name="education"
                      value={educationFilter}
                      onChange={handleEducationFilterChange}
                      className="block w-full py-2 pl-3 pr-10 text-base border-gray-300 focus:outline-none focus:ring-primary-700 focus:border-primary-700 sm:text-sm rounded-md"
                    >
                      <option value="all">Toutes les formations</option>
                      <option value="1">BAC</option>
                      <option value="2">BAC+2 (DEUG, DUT, BTS)</option>
                      <option value="3">BAC+3 (Licence, Licence Pro)</option>
                      <option value="4">BAC+4 (Master 1)</option>
                      <option value="5">
                        BAC+5 (Master 2, Ingénieur, MBA)
                      </option>
                      <option value="8">BAC+8 (Doctorat)</option>
                    </select>
                  </div>
                  {/* Page size selector */}
                  <div className="ml-3">
                    <select
                      value={pageSize}
                      onChange={handlePageSizeChange}
                      className="block w-full py-2 pl-3 pr-10 text-base border-gray-300 focus:outline-none focus:ring-primary-700 focus:border-primary-700 sm:text-sm rounded-md"
                    >
                      <option value="3">3 CV par page</option>
                      <option value="5">5 CV par page</option>
                      <option value="10">10 CV par page</option>
                      <option value="15">15 CV par page</option>
                    </select>
                  </div>
                </div>
                <div className="ml-3">
                  <ImportResumeDialog />
                </div>
              </div>
            </div>
            {resumes.length > 0 ? (
              <>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Nom du candidat
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Email
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Numéro de téléphone
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Formation
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Compétences
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Expérience
                        </th>
                        <th scope="col" className="sr-only">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {resumes.map((resume, resumeIdx) => (
                        <tr
                          key={resume.id}
                          className={
                            resumeIdx % 2 === 0 ? "bg-white" : "bg-gray-50"
                          }
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {resume.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {resume.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {resume.mobile_number}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {resume.education &&
                              Array.from(
                                new Set(
                                  resume.education
                                    .split(",")
                                    .map((e) => e.trim()),
                                ),
                              ).map((education, index) => (
                                <span
                                  key={education}
                                  className="badge-education"
                                >
                                  {education}
                                </span>
                              ))}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {resume.skills &&
                              resume.skills.split(",").map((skill, index) => (
                                <span key={index} className="badge-skill">
                                  {skill.trim()}
                                </span>
                              ))}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {resume.experience}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end items-center">
                              <EditResumeDialog
                                resume={resume}
                                onResumeUpdate={handleResumeUpdate}
                              />
                              <span className="mx-2"></span>
                              <DeleteResumeDialog
                                resume={resume}
                                onResumeDelete={handleResumeDelete}
                              />
                              <span className="mx-2"></span>
                              <DownloadButton resume={resume} />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="p-4 text-center text-gray-500">
                Aucun CV trouvé.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pagination controls */}
      <nav className="border-t border-gray-200 px-4 flex items-center justify-between sm:px-0 my-4">
        <div className="-mt-px w-0 flex-1 flex px-6">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="border-t-2 border-transparent pt-4 pr-1 inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeftIcon
              className="mr-3 h-5 w-5 text-gray-400"
              aria-hidden="true"
            />
            Précédent
          </button>
        </div>
        <div className="hidden md:-mt-px md:flex">
          {[...Array(totalPages)].map((_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={pageNumber}
                onClick={() => handlePageChange(pageNumber)}
                className={`${
                  pageNumber === currentPage
                    ? "border-primary-100 text-primary-200"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                } border-t-2 pt-4 px-4 inline-flex items-center text-sm font-medium`}
                aria-current={pageNumber === currentPage ? "page" : undefined}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>
        <div className="-mt-px w-0 flex-1 flex justify-end px-6">
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="border-t-2 border-transparent pt-4 pl-1 inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Suivant
            <ArrowRightIcon
              className="ml-3 h-5 w-5 text-gray-400"
              aria-hidden="true"
            />
          </button>
        </div>
      </nav>
    </div>
  );
};

export default ResumesPage;
