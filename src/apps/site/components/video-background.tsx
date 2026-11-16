// @ts-nocheck

export function VideoBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-30">
        <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/meme-YsFgArvKupGFiVXHqAJtg5V2M0PHsr.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
    </div>
  )
}
