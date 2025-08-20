"use client";
import { useSearchParams } from "next/navigation";

const errors = {
  Signin: "Essayez de vous connecter avec un compte différent.",
  OAuthSignin: "Essayez de vous connecter avec un compte différent.",
  OAuthCallback: "Essayez de vous connecter avec un compte différent.",
  OAuthCreateAccount: "Essayez de vous connecter avec un compte différent.",
  EmailCreateAccount: "Essayez de vous connecter avec un compte différent.",
  Callback: "Essayez de vous connecter avec un compte différent.",
  OAuthAccountNotLinked:
    "Pour confirmer votre identité, connectez-vous avec le même compte que vous avez utilisé initialement.",
  EmailSignin: "Vérifiez votre adresse e-mail.",
  CredentialsSignin:
    "La connexion a échoué. Vérifiez que les détails fournis sont corrects.",
  default: "Impossible de se connecter.",
};

const Error = () => {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  const errorMessage =
    error && (errors[error as keyof typeof errors] ?? errors.default);

  return (
    <div className="alert alert-error text-center mb-4">
      <div className="text-sm font-medium text-red-600">{errorMessage}</div>
    </div>
  );
};

export default Error;
