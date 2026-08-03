import Link from "next/link";
import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-wide flex flex-col items-start justify-between gap-6 px-6 py-12 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold text-ink">Maanya Pandey</p>
          <p className="mt-1 text-sm text-muted">
            Electrical Engineering · San José State University
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="px-3 py-3 text-muted transition-colors hover:text-accent"
          >
            Email
          </a>
          <Link
            href="/resume"
            className="px-3 py-3 text-muted transition-colors hover:text-accent"
          >
            Resume
          </Link>
          <Link
            href="/contact"
            className="px-3 py-3 text-muted transition-colors hover:text-accent"
          >
            Contact
          </Link>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} Maanya Pandey
      </div>
    </footer>
  );
}
