export default function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-secondary border-t-primary animate-spin" />
        <p className="font-cormorant text-primary text-sm tracking-widest uppercase">
          Carregando...
        </p>
      </div>
    </div>
  )
}
