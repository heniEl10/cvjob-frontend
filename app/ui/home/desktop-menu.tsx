import { desktopMenu } from "@/app/lib/definitions";
import Link from "next/link";
import {
  ArrowLeftEndOnRectangleIcon,
  ArrowRightEndOnRectangleIcon,
} from "@heroicons/react/24/outline";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ButtonSkeleton } from "@/app/ui/components/skeletons";

const DesktopMenu = () => {
  const { status, data: session } = useSession();
  const pathname = usePathname();

  return (
    <div className="hidden lg:flex flex-1 items-center justify-end">
      <div className="flex items-center lg:ml-8">
        {desktopMenu.map((item) => (
          <div key={item.name} className="flow-root">
            <Link
              href={item.href}
              className={clsx(item.className, {
                "text-primary-600": pathname === item.href,
              })}
            >
              {item.name}
            </Link>
          </div>
        ))}
        {status === "loading" && <ButtonSkeleton />}
        {status === "authenticated" && (
          <>
            <div className="flow-root">
              <Link href="/admin/dashboard" className="desktop-button-outline">
                Bienvenue, {session.user?.name} 👋
              </Link>
            </div>
            <div className="flow-root">
              <Link href="/signout" className="desktop-button">
                <ArrowLeftEndOnRectangleIcon className="h-6 w-6 mr-2" />
                Se déconnecter
              </Link>
            </div>
          </>
        )}
        {status === "unauthenticated" && (
          <>
            <div className="flow-root">
              <Link href="/signup/recruiter" className="desktop-button-outline">
                Espace recruteur
              </Link>
            </div>
            <div className="flow-root">
              <Link href="/signup/candidate" className="desktop-button-outline">
                Espace candidat
              </Link>
            </div>
            <div className="flow-root">
              <Link href="/signin" className="desktop-button">
                <ArrowRightEndOnRectangleIcon className="h-6 w-6 mr-2" />
                Se connecter
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DesktopMenu;
