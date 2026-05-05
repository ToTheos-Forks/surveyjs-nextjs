import Link from 'next/link'
import Image from "next/image";

export default function Header() {
  return (
    <header className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
      <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] dark:invert h-8"
          src="/next.svg"
          alt="Next.js Logo"
          width={180}
          height={37}
          priority
        />
      </Link>
      <nav className="font-medium flex flex-row space-x-6">
        <a
          className="text-blue-700 hover:underline dark:text-blue-400"
          href="https://surveyjs.io/form-library/documentation/overview"
          target="_blank"
          rel="noopener noreferrer"
        >
          Docs
        </a>
        <a
          className="text-blue-700 hover:underline dark:text-blue-400"
          href="https://github.com/surveyjs/surveyjs-nextjs"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}