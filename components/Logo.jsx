import Image from "next/image";
import Link from "next/link";
export default function Logo() {
  return (
    <div className="hidden lg:flex">
      <Link aria-label="Home" href="/">
        <Image
          alt="Logo"
          width={100}
          height={24}
          priority
          src="/logo.svg"
          alt="Protocol"
          className="h-6 w-auto"
        />
      </Link>
    </div>
  );
}
