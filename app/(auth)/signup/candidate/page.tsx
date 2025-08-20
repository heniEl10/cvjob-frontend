"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/app/ui/components/logo";
import { getCsrfToken, signIn } from "next-auth/react";

const SignUpPage = () => {
  const [errors, setErrors] = useState<string[]>([]);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors([]);

    const formData = new FormData(e.currentTarget);
    const newCandidate = {
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      password_confirmation: String(formData.get("password_confirmation")),
    };

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/signup/candidate/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newCandidate),
        },
      );

      const data = await response.json();

      if (response.status === 201) {
        const csrfToken = (await getCsrfToken()) as string;
        await signIn("credentials", {
          email: newCandidate.email,
          password: newCandidate.password,
          callbackUrl: "/candidate/resume",
          csrfToken,
        });
      } else {
        // Handle errors
        if (data.error) {
          if (Array.isArray(data.error)) {
            setErrors(data.error);
          } else if (typeof data.error === "object") {
            // @ts-ignore
            setErrors(Object.values(data.error).flat());
          } else {
            setErrors([data.error]);
          }
        } else {
          setErrors(["Une erreur s'est produite. Veuillez réessayer."]);
        }
      }
    } catch (error: any) {
      console.error("Signup error:", error);
      setErrors(["Une erreur s'est produite. Veuillez réessayer."]);
    }
  };

  return (
    <div className="h-screen">
      <div className="min-h-full flex flex-col justify-center py-10 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Logo />
          <h3 className="text-center text-2xl font-bold text-gray-600 mt-2">
            Créer un compte candidat
          </h3>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            {errors.length > 0 && (
              <div className="mb-4 text-center text-red-500 text-sm">
                {errors.map((error, index) => (
                  <p key={index}>{error}</p>
                ))}
              </div>
            )}
            <form className="space-y-6" onSubmit={handleSignup}>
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
