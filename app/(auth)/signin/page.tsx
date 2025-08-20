"use client";
import { getCsrfToken, signIn } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import Error from "../error/page";
import { Logo } from "@/app/ui/components/logo";

const SignInPage = () => {
  const handleSignin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = e.currentTarget.email.value;
    const password = e.currentTarget.password.value;
    const csrfToken = (await getCsrfToken()) as string;
    await signIn("credentials", {
      email,
      password,
      callbackUrl: "/admin/dashboard",
      csrfToken,
    });
  };

  return (
    <div className="h-screen">
      <div className="min-h-full flex flex-col justify-center py-10 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Logo />
        </div>
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <Error />
            <form
              className="space-y-6"
              method="post"
              action="/api/auth/callback/credentials"
              onSubmit={handleSignin}
            >
              <div>
                <label htmlFor="email" className="form-label">
                  E-mail
                </label>
                <input
                  className="form-input"
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Votre e-mail ..."
                />
              </div>
              <div>
                <label htmlFor="password" className="form-label">
                  Mot de passe
                </label>
                <input
                  className="form-input"
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Votre mot de passe ..."
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-diesel-800 focus:ring-diesel-800 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="remember-me"
                    className="ml-2 block text-sm text-gray-900"
                  >
                    Se souvenir de moi
                  </label>
                </div>
                <div className="text-sm">
                  <Link
                    href="/password/forgot"
                    className="font-medium text-diesel-900 hover:text-diesel-950"
                  >
                    Mot de passe oublié ?
                  </Link>
                </div>
              </div>
              <div className="text-center">
                <Link
                  href="/signup/candidate"
                  className="text-sm font-medium text-diesel-950 hover:underline"
                >
                  Pas de compte ? S&apos;inscrire
                </Link>
              </div>
              <div>
                <button type="submit" className="submit-button">
                  Se connecter
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
