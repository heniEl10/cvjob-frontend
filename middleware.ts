import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export default async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const isAuthenticated = !!token;
  const role = token?.role as string;
  const ROUTES = {
    guest: ["/signin", "/signup/candidate", "/signup/recruiter"],
    recruiter: ["/recruiter/dashboard"],
    admin: ["/admin/dashboard"],
    candidate: ["/candidate/dashboard"],
  };
  const canAccess = (route: string, role: string) => {
    switch (role) {
      case "RECRUITER":
        return ROUTES.recruiter.includes(route);
      case "ADMIN":
        return ROUTES.admin.includes(route);
      case "CANDIDATE":
        return ROUTES.candidate.includes(route);
      default:
        return false;
    }
  };
  const redirectByRole = (role: string) => {
    switch (role) {
      case "RECRUITER":
        return "/recruiter/dashboard";
      case "ADMIN":
        return "/admin/dashboard";
      case "CANDIDATE":
        return "/candidate/dashboard";
      default:
        return "/signin";
    }
  };
  const protectedRoutes = [
    ...ROUTES.recruiter,
    ...ROUTES.admin,
    ...ROUTES.candidate,
  ];

  if (protectedRoutes.includes(req.nextUrl.pathname) && !isAuthenticated) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  if (
    protectedRoutes.includes(req.nextUrl.pathname) &&
    !canAccess(req.nextUrl.pathname, role)
  ) {
    return NextResponse.redirect(new URL(redirectByRole(role), req.url));
  }

  if (
    ROUTES.candidate.includes(req.nextUrl.pathname) &&
    isAuthenticated &&
    role !== "CANDIDATE"
  ) {
    return NextResponse.redirect(new URL(redirectByRole(role), req.url));
  }
}
