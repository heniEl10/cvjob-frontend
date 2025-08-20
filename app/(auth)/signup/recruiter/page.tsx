"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/app/ui/components/logo";
import { getCsrfToken, signIn } from "next-auth/react";

const SignUpPage = () => {
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    company: "",
    position: "",
  });

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({ name: "", email: "", password: "", company: "", position: "" });

    const formData = new FormData(e.currentTarget);
    const newRecruiter = {
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      password_confirmation: String(formData.get("password_confirmation")),
      company: String(formData.get("company")),
      position: String(formData.get("position")),
    };

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/signup/recruiter/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newRecruiter),
        },
      );

      const data = await response.json();

      if (response.status === 201) {
        const csrfToken = (await getCsrfToken()) as string;
        await signIn("credentials", {
          email: newRecruiter.email,
          password: newRecruiter.password,
          callbackUrl: "/recruiter/dashboard",
          csrfToken,
        });
      } else {
        // Handle errors
        if (data.error) {
          if (typeof data.error === "object") {
            setErrors(data.error);
          } else {
            setErrors({
              name: data.error,
              email: "",
              password: "",
              company: "",
              position: "",
            });
          }
        } else {
          setErrors({
            name: "Une erreur s'est produite. Veuillez réessayer.",
            email: "",
            password: "",
            company: "",
            position: "",
          });
        }
      }
    } catch (error: any) {
      console.error("Signup error:", error);
      setErrors({
        name: "Une erreur s'est produite. Veuillez réessayer.",
        email: "",
        password: "",
        company: "",
        position: "",
      });
    }
  };

  return (
    <div className="h-screen">
      <div className="min-h-full flex flex-col justify-center py-4 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Logo />
          <h3 className="text-center text-2xl font-bold text-gray-600 mt-2">
            Créer un compte recruteur
          </h3>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-6 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={handleSignup}>
              {errors.name && (
                <div className="text-center text-red-500 text-sm mb-2">
                  {errors.name}
                </div>
              )}
              <div>
                <label htmlFor="name" className="form-label">
                  Nom
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Votre nom ..."
                  required
                />
              </div>
              {errors.email && (
                <div className="text-center text-red-500 text-sm mb-2">
                  {errors.email}
                </div>
              )}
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
                  required
                />
              </div>
              {errors.password && (
                <div className="text-center text-red-500 text-sm mb-2">
                  {errors.password}
                </div>
              )}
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
                  required
                />
              </div>
              <div>
                <label htmlFor="password_confirmation" className="form-label">
                  Confirmer le mot de passe
                </label>
                <input
                  className="form-input"
                  type="password"
                  id="password_confirmation"
                  name="password_confirmation"
                  placeholder="Confirmer votre mot de passe ..."
                  required
                />
              </div>
              {errors.company && (
                <div className="text-center text-red-500 text-sm mb-2">
                  {errors.company}
                </div>
              )}
              <div>
                <label htmlFor="company" className="form-label">
                  Entreprise
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="company"
                  name="company"
                  placeholder="Nom de votre entreprise ..."
                  required
                />
              </div>
              {errors.position && (
                <div className="text-center text-red-500 text-sm mb-2">
                  {errors.position}
                </div>
              )}
              <div>
                <label htmlFor="position" className="form-label">
                  Poste
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="position"
                  name="position"
                  placeholder="Votre poste dans l'entreprise ..."
                  required
                />
              </div>

              <div className="text-center">
                <Link
                  href="/signin"
                  className="text-sm font-medium text-diesel-950 hover:underline"
                >
                  Vous avez déjà un compte ? Connectez-vous
                </Link>
              </div>

              <div>
                <button type="submit" className="submit-button">
                  S&apos;inscrire
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
