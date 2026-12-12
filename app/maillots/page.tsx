import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Vestiaire 3D · Punjab F.C.",
  description: "Entrez dans le vestiaire du Punjab F.C. : un maillot par joueur, en 3D.",
}

// Le vestiaire 3D (projet Astro « vestuario-3d ») est compilé dans public/vestiaire.
// Il s'affiche ici sous le menu du site ; il reste aussi accessible en plein écran sur /vestiaire.
export default function MaillotsPage() {
  return (
    <main className="h-[calc(100dvh-110px)] w-full overflow-hidden bg-[#05070b]">
      <iframe
        src="/vestiaire"
        title="Punjab F.C. · Vestiaire 3D"
        className="h-full w-full border-0"
        allow="fullscreen; web-share; clipboard-write; autoplay"
        allowFullScreen
      />
    </main>
  )
}
