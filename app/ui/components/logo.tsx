import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link href="/">
      <Image
        className={`mx-auto ${className}`}
        width={140}
        height={140}
        src="/logo.png"
        alt="cvjob"
      />
    </Link>
  );
}
