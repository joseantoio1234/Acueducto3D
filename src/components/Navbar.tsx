import { Button } from "@/components/ui/button"; 

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex items-center justify-between">
      <h1 
        className="text-2xl font-black tracking-tighter drop-shadow-lg"
        style={{ color: 'var(--color-text-ies)' }}
      >
        IES Albarregas
      </h1>

      <div className="flex gap-4">
        <Button 
          variant="outline"
          className="h-14 px-10 text-lg font-semibold border-2 transition-colors duration-200"
          style={{
            backgroundColor: 'var(--color-btn-bg)',
            borderColor: 'var(--color-btn-hover)',
            color: 'var(--color-btn-text)',
          }}
          
        >
          Inicio
        </Button>
        
        <Button 
          variant="outline"
          className="h-14 px-10 text-lg font-semibold border-2 transition-colors duration-200 custom-btn-hover"
          style={{
            backgroundColor: 'var(--color-btn-bg)',
            borderColor: 'var(--color-btn-hover)',
            color: 'var(--color-btn-text)',
          }}
        >
          Proyecto
        </Button>
      </div>

    </nav>
  );
}