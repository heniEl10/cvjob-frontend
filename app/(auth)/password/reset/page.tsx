"use client";
import axiosClient from "@/app/lib/axiosClient";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Logo } from "@/app/ui/components/logo";

const Page = () => {
  const token = useSearchParams().get("token");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const handleReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      email: String(formData.get("email")),
      new_password: String(formData.get("new_password")),
      new_password_confirmation: String(
        formData.get("new_password_confirmation"),
      ),
      token: token,
    };

    axiosClient
      .post("/password/reset", payload)
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch((error) => {
        setError("Une erreur s'est produite. Veuillez réessayer plus tard.");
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
            <form className="space-y-6" onSubmit={handleReset}>
              {message && (
                <div className="text-center text-green-500 text-sm mb-2">
                  {message}
                </div>
              )}
              {error && (
                <div className="text-center text-red-500 text-sm mb-2">
                  {error}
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
                />
              </div>
              <div>
                <label htmlFor="password" className="form-label">
                  Mot de passe
                </label>
                <input
                  className="form-input"
                  type="password"
                  id="new_password"
                  name="new_password"
                  placeholder="Votre mot de passe ..."
                />
              </div>
              <div>
                <label htmlFor="password_confirmation" className="form-label">
                  Confirmer le mot de passe
                </label>
                <input
                  className="form-input"
                  type="password"
                  id="new_password_confirmation"
                  name="new_password_confirmation"
                  placeholder="Confirmez votre mot de passe ..."
                />
              </div>

              <div>
                <button type="submit" className="submit-button">
                  Réinitialiser le mot de passe
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
