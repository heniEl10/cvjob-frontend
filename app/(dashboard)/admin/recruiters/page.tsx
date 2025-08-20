"use client";

import { useState, useEffect } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import EditRecruiterDialog from "@/app/ui/recruiters/EditRecruiterDialog";
import DeleteRecruiterDialog from "@/app/ui/recruiters/DeleteRecruiterDialog";
import { fetchRecruiters } from "@/app/lib/data";
import { Recruiter } from "@/app/lib/definitions";
import { TableSkeleton } from "@/app/ui/components/skeletons";

const RecruitersPage = () => {
  const [recruiters, setRecruiters] = useState<Recruiter[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [pageSize, setPageSize] = useState(10);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentSearch, setCurrentSearch] = useState("");

  useEffect(() => {
    const loadRecruiters = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchRecruiters(
          currentPage,
          pageSize,
          currentSearch,
        );
        setRecruiters(data.results);
        setTotalPages(data.total_pages);
      } catch (error) {
        setError("Échec du chargement des recruteurs. Veuillez réessayer.");
      }
      setIsLoading(false);
    };

    loadRecruiters();
  }, [currentPage, pageSize, currentSearch]);

  const handleRecruiterUpdate = (updatedRecruiter: Recruiter) => {
    setRecruiters((prevRecruiters) =>
      prevRecruiters.map((recruiter) =>
        recruiter.id === updatedRecruiter.id ? updatedRecruiter : recruiter,
      ),
    );
  };

  const handleRecruiterDelete = (deletedRecruiterId: number) => {
    setRecruiters((prevRecruiters) =>
      prevRecruiters.filter((recruiter) => recruiter.id !== deletedRecruiterId),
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
                        placeholder="Rechercher un recruteur..."
                      />
                    </form>
                  </div>
                  <div className="ml-3">
                    <select
                      value={pageSize}
                      onChange={handlePageSizeChange}
                      className="block w-full py-2 pl-3 pr-10 text-base border-gray-300 focus:outline-none focus:ring-primary-700 focus:border-primary-700 sm:text-sm rounded-md"
                    >
                      <option value="5">5 recruteurs par page</option>
                      <option value="10">10 recruteurs par page</option>
                      <option value="20">20 recruteurs par page</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            {recruiters.length > 0 ? (
              <>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Nom du recruteur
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
                          Entreprise
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Poste
                        </th>
                        <th scope="col" className="sr-only">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recruiters.map((recruiter, recruiterIdx) => (
                        <tr
                          key={recruiter.id}
                          className={
                            recruiterIdx % 2 === 0 ? "bg-white" : "bg-gray-50"
                          }
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {recruiter.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {recruiter.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {recruiter.company}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {recruiter.position}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end items-center">
                              <EditRecruiterDialog
                                recruiter={recruiter}
                                onRecruiterUpdate={handleRecruiterUpdate}
                              />
                              <span className="mx-2"></span>
                              <DeleteRecruiterDialog
                                recruiter={recruiter}
                                onRecruiterDelete={handleRecruiterDelete}
                              />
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
                Aucun recruteur trouvé.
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

export default RecruitersPage;
