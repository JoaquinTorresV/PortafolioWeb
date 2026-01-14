'use client';

import Link from 'next/link';

export default function Contacto() {
  const whatsappNumber = '+56932115412';
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\+/g, '')}?text=Hola,%20me%20gustaría%20hablar%20sobre%20un%20proyecto`;

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7f8]">
      {/* Header */}
      <header className="w-full border-b border-solid border-[#e8eaed] px-4 md:px-20 lg:px-40 py-4 bg-white">
        <div className="max-w-[960px] mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-[#111418] hover:opacity-80 transition-opacity">
            <div className="size-6 text-[#137fec]">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="4" fill="currentColor"/>
                <path d="M12 8h6c1.1 0 2 .9 2 2v3c0 1.1-.9 2-2 2h-4v7h-2V8zm2 2v3h4v-3h-4z" fill="white"/>
              </svg>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-tight">Diseñador Web</h2>
          </Link>
          <nav className="flex items-center gap-6 md:gap-10">
            <Link href="/" className="text-[#111418] hover:text-[#137fec] text-sm font-medium transition-colors">
              Inicio
            </Link>
            <Link href="/sobre-mi" className="text-[#111418] hover:text-[#137fec] text-sm font-medium transition-colors">
              Sobre mí
            </Link>
            <Link href="/proyectos" className="text-[#111418] hover:text-[#137fec] text-sm font-medium transition-colors">
              Proyectos
            </Link>
            <Link href="/contacto" className="text-[#137fec] text-sm font-bold border-b-2 border-[#137fec] pb-0.5">
              Contacto
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-[720px] w-full flex flex-col items-center text-center">
          {/* Availability Badge */}
          <div className="flex items-center gap-2 mb-6 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Disponible ahora
          </div>

          {/* Headline */}
          <h1 className="text-[#111418] tracking-tight text-4xl md:text-5xl font-bold leading-tight pb-4">
            Hablemos de tu próximo proyecto
          </h1>

          {/* Description */}
          <p className="text-[#4b5563] text-lg md:text-xl font-normal leading-relaxed mb-10 max-w-[600px]">
            Estoy disponible para nuevos desafíos. Elige el medio que prefieras para comunicarte, estaré encantado de conocer tu idea.
          </p>

          {/* WhatsApp Button */}
          <div className="flex flex-col items-center gap-6 w-full mb-12">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-w-[280px] max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-16 px-8 bg-[#25D366] text-white gap-3 shadow-lg hover:bg-[#20BA5A] transition-all active:scale-95"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span className="text-lg font-bold tracking-wide">Contactar por WhatsApp</span>
            </a>
          </div>

          {/* Separator */}
          <div className="flex items-center w-full max-w-[480px] gap-4 mb-10">
            <div className="h-px bg-gray-200 flex-1"></div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Otras opciones</span>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>

          {/* Secondary Options */}
          <div className="flex flex-wrap gap-4 w-full max-w-[520px] justify-center">
            <a
              href="mailto:contacto@diseñadorweb.com"
              className="flex items-center justify-center gap-2 min-w-[180px] cursor-pointer rounded-xl h-12 px-6 bg-white border border-gray-200 text-[#111418] text-sm font-bold transition-all hover:bg-gray-50 grow"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <span className="truncate">Enviar un email</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 min-w-[180px] cursor-pointer rounded-xl h-12 px-6 bg-white border border-gray-200 text-[#111418] text-sm font-bold transition-all hover:bg-gray-50 grow"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
              <span className="truncate">Ver LinkedIn</span>
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-[#e8eaed] text-center bg-white">
        <p className="text-gray-400 text-sm font-medium">
          © 2026 Diseñador Web. Hecho con <span className="text-red-500">❤</span> en Chile.
        </p>
      </footer>
    </div>
  );
}
