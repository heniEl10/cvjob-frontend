// This file contains type definitions for the system data.
// It describes the shape of the data, and what data type each property should accept.

import { CalendarIcon, HomeIcon, UsersIcon } from "@heroicons/react/24/outline";
import { Building2Icon, FileTextIcon, Rss, SquareCheck } from "lucide-react";

export type Candidate = {
  id: number;
  email: string;
  name: string;
  resume?: Resume;
};

export type Resume = {
  id: number;
  resume?: string;
  name: string;
  email: string;
  mobile_number: string;
  education: string;
  skills: string;
  experience: string;
  user?: number;
};

export type Recruiter = {
  id: number;
  name: string;
  email: string;
  company: string;
  position: string;
};

export interface Location {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface JobPosting {
  id?: number;
  title: string;
  description: string;
  type: string;
  city: string;
  company: string;
  status?: boolean;
  company_logo?: string;
  number_of_candidates?: number;
  category: string;
  created_on?: string;
}

export interface Application {
  id: number;
  resume: Resume;
  job_title: string;
  candidate_name: string;
  candidate_email: string;
  status: string;
  applied_on: string;
}

export interface BlogPost {
  id: number;
  title: string;
  content: string;
  slug: string;
  excerpt: string;
  thumbnail: string | null;
  created_at: string;
  updated_at: string;
  author: string;
}

export const adminNavigation = [
  {
    name: "Tableau de bord",
    href: "/admin/dashboard",
    icon: HomeIcon,
  },
  {
    name: "CVthèque",
    href: "/admin/resumes",
    icon: FileTextIcon,
  },
  {
    name: "Gestion des candidats",
    href: "/admin/candidates",
    icon: UsersIcon,
  },
  {
    name: "Gestion des recruteurs",
    href: "/admin/recruiters",
    icon: Building2Icon,
  },
  {
    name: "Gestion des offres",
    href: "/admin/offers",
    icon: CalendarIcon,
  },
  {
    name: "Blog",
    href: "/admin/blog",
    icon: Rss,
  },
];

export const recruiterNavigation = [
  {
    name: "Tableau de bord",
    href: "/recruiter/dashboard",
    icon: HomeIcon,
  },
  {
    name: "Mes offres",
    href: "/recruiter/offers",
    icon: CalendarIcon,
  },
];

export const candidateNavigation = [
  {
    name: "Tableau de bord",
    href: "/candidate/dashboard",
    icon: HomeIcon,
  },
  {
    name: "Mon CV",
    href: "/candidate/resume",
    icon: FileTextIcon,
  },
  {
    name: "Mes candidatures",
    href: "/candidate/applications",
    icon: SquareCheck,
  },
];

export const userNavigation = [
  {
    name: "Votre profil",
    href: "#",
  },
  {
    name: "Paramètres",
    href: "#",
  },
  {
    name: "Se déconnecter",
    href: "/signout",
  },
];

export const desktopMenu = [
  {
    name: "Accueil",
    href: "/",
    className: "desktop-navbar-item",
  },
  {
    name: "Offres d'emploi",
    href: "/offers",
    className: "desktop-navbar-item",
  },
  {
    name: "Blog",
    href: "/blog",
    className: "desktop-navbar-item",
  },
];

export const mobileMenu = [
  {
    name: "Accueil",
    href: "/",
    className: "mobile-navbar-item",
  },
  {
    name: "Offres d'emploi",
    href: "/offers",
    className: "mobile-navbar-item",
  },
];
