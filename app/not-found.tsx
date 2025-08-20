import Link from "next/link";
import { Logo } from "@/app/ui/components/logo";

export default function NotFound() {
  return (
    <div className="h-screen min-h-full pt-16 pb-12 flex flex-col bg-primary-600">
      <main className="flex-grow flex flex-col justify-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8">
          <div className="text-center">
            <p className="mt-2 text-9xl font-extrabold text-white tracking-tight sm:text-9xl">
              404
            </p>
            <p className="mt-2 text-base text-white">
              La page que vous recherchez n&apos;existe pas.
            </p>
            <div className="mt-6">
              <Link
                href="/"
                className="text-base font-medium text-white hover:text-background-100 mb-4"
              >
                Retour à l&apos;accueil<span aria-hidden="true"> &rarr;</span>
              </Link>
              <div className="flex-shrink-0 flex justify-center">
                <Logo />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
