'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ProyectosPage() {
  const [filtroActivo, setFiltroActivo] = useState('todos');

  const categorias = [
    { id: 'todos', nombre: 'Todos', icono: 'M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z' },
    { id: 'nutricion', nombre: 'Nutrición', icono: 'M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z' },
    { id: 'salud', nombre: 'Salud', icono: 'M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z' },
    { id: 'arte', nombre: 'Arte', icono: 'M7 14c-1.66 0-3 1.34-3 3 0 1.31-1.16 2-2 2 .92 1.22 2.49 2 4 2 2.21 0 4-1.79 4-4 0-1.66-1.34-3-3-3zm13.71-9.37l-1.34-1.34c-.39-.39-1.02-.39-1.41 0L9 12.25 11.75 15l8.96-8.96c.39-.39.39-1.02 0-1.41z' },
    { id: 'servicios', nombre: 'Servicios', icono: 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z' },
    { id: 'belleza', nombre: 'Belleza', icono: 'M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm0 12c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3z' }
  ];

  return (
    <div className="flex min-h-screen bg-[#f6f7f8]">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-64 border-r border-gray-200 bg-white p-6 hidden lg:flex flex-col justify-between">
        <div className="flex flex-col gap-8">
          <Link href="/" className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="bg-primary w-10 h-10 rounded-lg flex items-center justify-center text-white">
              <span className="font-bold text-lg">P</span>
            </div>
            <div>
              <h1 className="text-base font-bold leading-none">Portfolio</h1>
              <p className="text-[#617589] text-xs font-normal">Web Designer</p>
            </div>
          </Link>
          
          <nav className="flex flex-col gap-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#617589] mb-2 px-3">Categorías</p>
            {categorias.map((categoria) => (
              <button
                key={categoria.id}
                onClick={() => setFiltroActivo(categoria.id)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group ${
                  filtroActivo === categoria.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-[#617589] hover:bg-gray-100'
                }`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d={categoria.icono}/>
                </svg>
                <span className="text-sm font-medium">{categoria.nombre}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <Link href="/contacto" className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary text-white h-11 px-4 text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
          <span>Contacto</span>
        </Link>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-4 md:p-8 lg:p-12">
        <div className="max-w-[1200px] mx-auto">
          {/* Page Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-2">
              <h2 className="text-[#111418] text-4xl md:text-5xl font-black leading-tight tracking-tight">Galería de Proyectos</h2>
              <p className="text-[#617589] text-lg font-normal max-w-xl leading-relaxed">
                Explora mi trabajo especializado por industria y nicho. Diseños modernos que potencian tu marca digital.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-[#617589]">Filtrar por:</span>
              <div className="flex bg-white p-1 rounded-lg border border-gray-200">
                <button className="px-4 py-1.5 text-xs font-bold bg-primary text-white rounded-md">Recientes</button>
                <button className="px-4 py-1.5 text-xs font-bold text-[#617589] hover:text-primary transition-colors">Popular</button>
              </div>
            </div>
          </div>

          {/* Chips for Mobile/Small Screens */}
          <div className="flex lg:hidden gap-3 mb-8 overflow-x-auto pb-2">
            {categorias.map((categoria) => (
              <button
                key={categoria.id}
                onClick={() => setFiltroActivo(categoria.id)}
                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 transition-all ${
                  filtroActivo === categoria.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white border border-gray-200 text-[#111418]'
                }`}
              >
                <p className="text-sm font-medium">{categoria.nombre}</p>
              </button>
            ))}
          </div>

          {/* Main Grid Section */}
          <div className="flex flex-col gap-12">
            {/* Featured Horizontal Project */}
            <div className="group relative overflow-hidden rounded-xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col md:flex-row items-stretch">
              <div className="md:w-3/5 overflow-hidden">
                <div 
                  className="w-full h-[300px] md:h-[400px] bg-center bg-no-repeat bg-cover transition-transform duration-700 group-hover:scale-105" 
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAN2nPCZafaXSOq7Wp1-LPxNm7miQHvNr5wxf-p5ak6wZ2ViqMIZh_z6jG4dbr0DuJOl6xKPPSXbwJkMFgOv6gX6sxZIlXYMmrribeKwtSCxwHsP_mprCTxCmqDKQwaaxEDQYDIZI_Zec4sKvrcLEqg07BZPKskeKd2tjqWiOuV_pPftNkChhFrpdUZ1Dlgq7aKOXrUvjorBkcqo7IAVY89XhwQ0kaIgS8vUtBkyEN7iUgIo_7sLTkMMQnLZbMOO0pe374p35pWDa8")`
                  }}
                />
              </div>
              <div className="md:w-2/5 p-8 md:p-12 flex flex-col justify-center">
                <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 inline-block">Arte &amp; Estilo</span>
                <h3 className="text-[#111418] text-2xl md:text-3xl font-bold leading-tight mb-4">Estudio de Tatuajes 'Tinta Negra'</h3>
                <p className="text-[#617589] text-base leading-relaxed mb-8">
                  Diseño web con estética 'edgy' pero minimalista para artistas locales. Optimizado para mostrar portafolios visuales de alto impacto.
                </p>
                <Link href="/proyectos/tatuajes" className="flex items-center justify-between w-full md:w-auto md:min-w-[160px] cursor-pointer overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-sm font-bold transition-all hover:gap-8 group/btn">
                  <span>Ver Proyecto</span>
                  <svg className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                  </svg>
                </Link>
              </div>
            </div>

            {/* Secondary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Project Card 2 */}
              <Link href="/proyectos/clinica" className="group flex flex-col gap-4">
                <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-gray-100">
                  <div 
                    className="absolute inset-0 bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105" 
                    style={{
                      backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1OeACJga4-a-vwHHWWC2SHorxMRaEt1SH1eAhokzyIen3PYQZ4P9k5Gp9_y0a8n2oQWcyWzppnVsUjXiWGpWfc02GtOy_zt7oRTiiS-UEhwaKDLxJN68iXtB7ZAxTueNhue573j2cJ4Cr7cSUlqawniSDmm96nEtdE0PpOQ6ySIg3D6KdqG4mypMPiLWVGG5w-9pBTVexbeU8Udza8TtRBAcuLfMYq9WBe6OoCIlek6v5gJtLFSMgfoLiqys9QI6h1nrZHrKnDCE")`
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#111418] px-6 py-2.5 rounded-full text-sm font-bold shadow-xl">Explorar</span>
                  </div>
                </div>
                <div className="px-1">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-[#111418] text-xl font-bold">Clínica Médica Vitalis</p>
                    <span className="px-3 py-1 bg-gray-100 text-[#617589] text-[10px] font-bold uppercase rounded-full">Salud</span>
                  </div>
                  <p className="text-[#617589] text-sm leading-relaxed">
                    Plataforma profesional y confiable con sistema de reservas integrado y perfiles de especialistas.
                  </p>
                </div>
              </Link>

              {/* Project Card 3 */}
              <Link href="/proyectos/nutricionista" className="group flex flex-col gap-4">
                <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-gray-100">
                  <div 
                    className="absolute inset-0 bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105" 
                    style={{
                      backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAGx_b-RKcU7i2p5x-HF6iV0VEcadAdS4La8eOqdYNVRg8kJZatFnQOieO8lxUcqYDu2v503ocuCI07QPobW2UWidb3u59INqrQEjbtZiiISc6yM-MksJBozphSK3FV8iW9c-fk7MZH7eWM8pGIBMxvlzx8VW8_u5wBJO5Mrn3H2RZij99bQqcqj0F81bk3TYmxGO9-ILvn24FGN__ELfUqpL1l76OztY7qXZOYHV_oWqMGDVehQ2jUQY0jDg7L5RjbfNigvaTo4MA")`
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#111418] px-6 py-2.5 rounded-full text-sm font-bold shadow-xl">Explorar</span>
                  </div>
                </div>
                <div className="px-1">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-[#111418] text-xl font-bold">Centro de Nutrición Holística</p>
                    <span className="px-3 py-1 bg-gray-100 text-[#617589] text-[10px] font-bold uppercase rounded-full">Bienestar</span>
                  </div>
                  <p className="text-[#617589] text-sm leading-relaxed">
                    Diseño fresco y vibrante que transmite salud y equilibrio. Enfoque en planes personalizados.
                  </p>
                </div>
              </Link>
            </div>

            {/* Small Multi-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/proyectos/barberia" className="flex flex-col gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" 
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCfTTbzZahpBef8N9njfcYlck5MfDKY-Ynb9tcIrR7t3sXxDI0d-Pt4-975IjTmLXSWSBLL2sFisFmFIMDMlfCG2MWUwStA75HPNw2HsycLjtFOj2Po4eOetChvrqJ-ViNPzA-m_MMb3jnOnSyn0q0jBT4Nl7SRmGBzuq4t9S1sWw5TPSHGSkp8WmNblfFYSKCUpxN9j2HqZbXn3W8ECDeZb7Z11emcCsiAkID6Sb7c9HOzuUDoPP8nSc_DeTICkhvmX22ffq4Iv1M")`
                  }}
                />
                <div>
                  <p className="text-[#111418] text-base font-bold leading-normal">Consultoría Legal Lex</p>
                  <p className="text-[#617589] text-xs font-medium uppercase tracking-tighter mt-1">Servicios Corporativos</p>
                </div>
              </Link>

              <Link href="/proyectos/barberia" className="flex flex-col gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" 
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHyF9WazHiieGWSrY3R9OCwmWs6Bl0LxV26e0QvDOe78J4em6PNAXP59gOT8HSTooaH6CjyNadCLrN7y6LzJUnIwQpPk7pWybaX-X-NJDq3CmHNujZsfaKqHBPLfINhVoO0Gg3evJUh-WY7pC5Hm39r8Pci0Vwc7D02gDeARKXNolS6XvUrtNNYv0mfg7ECwVmRUOcNOvu2qhu3Gffig2B_9imUhIc9DUWoJQ7Hpd1tyd8rp5WDTUK93HioMdrBojCteKXbeoF1zM")`
                  }}
                />
                <div>
                  <p className="text-[#111418] text-base font-bold leading-normal">Salón de Belleza Aura</p>
                  <p className="text-[#617589] text-xs font-medium uppercase tracking-tighter mt-1">Estética &amp; Cuidado</p>
                </div>
              </Link>

              <Link href="/proyectos/nutricionista" className="flex flex-col gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" 
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCr9oO9rHgOI8R-GH2ESsU6xd5Dkh_aRFHtg_15NlYa1TEY8kupxENBY3aVl40gNiljyHRzQL8qw_GFZytnU2NbrEweVUyjPWjJ1qYuzQasOmQcHxjNIC5gtQeSgxZ43Ioi5QsWqeQwkw8bItEO3bAkiLbzHLejZv64btmhioq5RyYhsnyAe4DBsqJmn8eS6Xpl8dErG1X42majeMLcqHT8J-dC6lwdPxrO7vW8Ur5B9k_gXfI95aIpeuSvsrUGZgwz8vbEoG24M3g")`
                  }}
                />
                <div>
                  <p className="text-[#111418] text-base font-bold leading-normal">Yoga &amp; Mente</p>
                  <p className="text-[#617589] text-xs font-medium uppercase tracking-tighter mt-1">Salud &amp; Mindfulness</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Footer Section */}
          <footer className="mt-20 pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6 pb-10">
            <p className="text-[#617589] text-sm">© 2026 Portfolio de Diseño Web. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a className="text-[#617589] hover:text-primary transition-colors" href="#">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                </svg>
              </a>
              <a className="text-[#617589] hover:text-primary transition-colors" href="#">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </a>
              <a className="text-[#617589] hover:text-primary transition-colors" href="#">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
                </svg>
              </a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
