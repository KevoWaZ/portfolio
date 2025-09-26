import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Mon Portfolio</h1>
        <p className="mb-4">
          Bienvenue sur mon portfolio. Je suis développeur web fullstack,
          spécialisé en cybersécurité.
        </p>
        <p className="mb-4">Découvrez mon travail et mes projets en ligne.</p>
        <Link
          href="https://www.allscreen.ovh"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          Visiter AllScreen.ovh :
        </Link>
      </div>
    </main>
  );
}
