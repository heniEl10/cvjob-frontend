import Link from "next/link";
import { FaFacebook, FaYoutube, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-background-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <img src="/logo.png" alt="cvjob.ma" className="h-8 w-auto" />
          </div>
          <nav className="flex flex-wrap justify-center md:justify-end space-x-6">
            <Link
              href="/"
              className="text-sm text-gray-600 hover:text-green-600"
            >
              Accueil
            </Link>
            <Link
              href="/offers"
              className="text-sm text-gray-600 hover:text-green-600"
            >
              Offres d&apos;emploi
            </Link>
            <Link
              href="/blog"
              className="text-sm text-gray-600 hover:text-green-600"
            >
              Blog
            </Link>
            <Link
              href="/signup/recruiter"
              className="text-sm text-gray-600 hover:text-green-600"
            >
              Espace recruteur
            </Link>
            <Link
              href="/signup/candidate"
              className="text-sm text-gray-600 hover:text-green-600"
            >
              Espace candidat
            </Link>
          </nav>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 md:flex md:items-center md:justify-between">
          <div className="flex space-x-6 md:order-2">
            <Link
              href="https://www.facebook.com/HoussniJob/"
              className="text-gray-600 hover:text-green-600"
            >
              <span className="sr-only">Facebook</span>
              <FaFacebook className="h-6 w-6" />
            </Link>
            <Link
              href="https://www.youtube.com/channel/UCJyLSIFU8DlHu8Vatxflijw/playlists"
              className="text-gray-600 hover:text-green-600"
            >
              <span className="sr-only">YouTube</span>
              <FaYoutube className="h-6 w-6" />
            </Link>
            <Link
              href="https://www.linkedin.com/company/houssnijob-innovation/"
              className="text-gray-600 hover:text-green-600"
            >
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin className="h-6 w-6" />
            </Link>
            <Link
              href="https://www.instagram.com/houssnijobinnovation/"
              className="text-gray-600 hover:text-green-600"
            >
              <span className="sr-only">Instagram</span>
              <FaInstagram className="h-6 w-6" />
            </Link>
          </div>
          <p className="mt-8 text-base text-gray-600 md:mt-0 md:order-1">
            &copy; 2024 cvjob.ma. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
