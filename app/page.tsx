'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-[#f6f7f8] text-[#111418] transition-colors duration-300">
      {/* TopNavBar */}
      <div className="layout-container flex flex-col">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e7eb] px-10 py-4 bg-[#f6f7f8] sticky top-0 z-50">
          <div className="flex items-center gap-3 text-[#111418]">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <h2 className="text-xl font-bold leading-tight tracking-tight font-display">Portfolio</h2>
          </div>
          <div className="flex flex-1 justify-end gap-8 items-center">
            <nav className="hidden md:flex items-center gap-9">
              <Link href="/sobre-mi" className="text-[#111418] text-sm font-medium leading-normal hover:text-primary transition-colors">Sobre mí</Link>
              <Link href="/proyectos" className="text-[#111418] text-sm font-medium leading-normal hover:text-primary transition-colors">Proyectos</Link>
            </nav>
            <Link href="/contacto" className="flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
              <span className="truncate">Contacto</span>
            </Link>
          </div>
        </header>

        <main className="flex flex-col items-center">
          {/* HeroSection */}
          <section className="w-full max-w-[1200px] px-4 md:px-10 py-12 md:py-20">
            <div className="@container">
              <div 
                className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-start justify-center px-8 md:px-16" 
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuD6HSyLdWdkxbeita5v1OyV5pIYDlb4l26gNRW-qN2jtnRWrUzDSvQmSlI0frWeZgWPv9LMQp_XbTRKj3NJDKnShjjItXfROg1frdMjNxg21MOQz58R1t4o1aiFs_NOCNrw-rTUOpCqUbGCd8b15JtT-4rOYg8VnsuzZck19DYTHM0Z4ZjysMwhLMlV9E-4pcOgDJyUVPvdM60deofhhwY_3BC0LUZk4Jxi3DMZfwGE-mx1Et3WMp5vLtpDRu31kkwyCrB8rBPjdyk")`
                }}
              >
                <div className="flex flex-col gap-4 text-left max-w-[600px]">
                  <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl">
                    Diseño web que impulsa tu negocio
                  </h1>
                  <h2 className="text-gray-200 text-base font-normal leading-relaxed @[480px]:text-xl">
                    Creamos sitios web funcionales, estéticos y optimizados para nichos específicos. Tu presencia digital, elevada al siguiente nivel.
                  </h2>
                </div>
                <Link href="/proyectos" className="flex min-w-[140px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg hover:shadow-primary/20 transition-all">
                  <span className="truncate">Ver Proyectos</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Filters Section (Chips) */}
          <section className="w-full max-w-[1200px] px-4 md:px-10 mb-8">
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 px-2">Filtrar por categoría</h3>
              <div className="flex gap-3 p-2 flex-wrap">
                <div className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-6 cursor-pointer shadow-sm">
                  <p className="text-sm font-semibold leading-normal">Todos</p>
                </div>
                <div className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-gray-200 px-6 cursor-pointer hover:bg-gray-50 transition-colors">
                  <p className="text-[#111418] text-sm font-medium leading-normal">Nutricionistas</p>
                </div>
                <div className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-gray-200 px-6 cursor-pointer hover:bg-gray-50 transition-colors">
                  <p className="text-[#111418] text-sm font-medium leading-normal">Clínicas</p>
                </div>
                <div className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-gray-200 px-6 cursor-pointer hover:bg-gray-50 transition-colors">
                  <p className="text-[#111418] text-sm font-medium leading-normal">Tatuajes</p>
                </div>
                <div className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-gray-200 px-6 cursor-pointer hover:bg-gray-50 transition-colors">
                  <p className="text-[#111418] text-sm font-medium leading-normal">Electricistas</p>
                </div>
                <div className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-gray-200 px-6 cursor-pointer hover:bg-gray-50 transition-colors">
                  <p className="text-[#111418] text-sm font-medium leading-normal">Barberías</p>
                </div>
              </div>
            </div>
          </section>

          {/* ImageGrid / Project Showcase */}
          <section className="w-full max-w-[1200px] px-4 md:px-10 mb-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1 */}
              <Link href="/proyectos/nutricionista" className="group flex flex-col gap-4 pb-6 transition-all duration-300 hover:-translate-y-1">
                <div 
                  className="relative w-full aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-xl shadow-sm border border-gray-100 overflow-hidden" 
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDEo8Ur0HQTBCl4SnhglfsIpVqp0v8uKMfMRETIKFUNL0StkX0JSsTE8MHzBdFM_AMlDdz5cAeay2SJCWcbXg2WRREtC7bgzvIh-Q3GoxG-D0nch5HQEVFX57Sz3kcle2c3_ASfKRUT6vb0n8smRLr7XC8QeaLldAnVHbtLRhA70zMTX--1yGZP28xtmrdszvefOQZ76a51oFSt16YD6iuKp6KC0Vqm_hBFtly1O_LVvKZiSCDJk9EmkWBBW4hMfGObl1Ovuu2qUMo")`
                  }}
                >
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm">Ver Caso</span>
                  </div>
                </div>
                <div className="px-2">
                  <p className="text-[#111418] text-lg font-bold leading-normal">Nutricionistas</p>
                  <p className="text-[#617589] text-sm font-normal leading-normal">Diseño web minimalista y clean para profesionales de la salud.</p>
                </div>
              </Link>

              {/* Card 2 */}
              <Link href="/proyectos/clinica" className="group flex flex-col gap-4 pb-6 transition-all duration-300 hover:-translate-y-1">
                <div 
                  className="relative w-full aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-xl shadow-sm border border-gray-100 overflow-hidden" 
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDSvXCIEq2563dXOxBujKywnO-fOjyX0mwU4fQCVa5ucW6nSmF_MgH1rF2dbTzM7qj8853YuJsHsqLXrpyoxDf4UXhoJcDVS8R-Z1aXG8GbO-z8PSR9anbkpe49qOU33ndU7oM39CUV_EW3-5A42nMk4RlW7Eg-7HkblEa75YIIOZV78ym1e30DycYMLqApDtSi2Bq-IAs9DCUiziM3DFnkPmO9Wt1UNyt79tzCAjmfxEzw7kgidwHYXCHCMCFlNj9a58mX0nBVi8A")`
                  }}
                >
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm">Ver Caso</span>
                  </div>
                </div>
                <div className="px-2">
                  <p className="text-[#111418] text-lg font-bold leading-normal">Clínicas</p>
                  <p className="text-[#617589] text-sm font-normal leading-normal">Interfaz médica limpia enfocada en la confianza del paciente.</p>
                </div>
              </Link>

              {/* Card 3 */}
              <Link href="/proyectos/tatuajes" className="group flex flex-col gap-4 pb-6 transition-all duration-300 hover:-translate-y-1">
                <div 
                  className="relative w-full aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-xl shadow-sm border border-gray-100 overflow-hidden" 
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAE4qF7ziGFmURvWS9Bt9w8ySG2RjQ-s3SJfrahCR9iCWg0sdPM1pxa6GowJinrAG6XWRRee7IK5wAvLV1uOoZXvjpwpqi1pUFuZZ8_NQ1wME148UIpFIMh-HUzVvpW9K_CSiS4QzJ5-rA9jqpZ2g8t-h2aYdsD17dWFg1uTF20AjTRzUgzRYBfNMXBgYz_j0tAwLRtiUtJ9pRvyj6IeH5TcdwRG3nfngKrikMn2qNTwwvdxm3C6jD4Iba0Ug3jb3B2Wy1Q9sjQQk4")`
                  }}
                >
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm">Ver Caso</span>
                  </div>
                </div>
                <div className="px-2">
                  <p className="text-[#111418] text-lg font-bold leading-normal">Estudios de Tatuajes</p>
                  <p className="text-[#617589] text-sm font-normal leading-normal">Estilo visual audaz y galerías de alta resolución.</p>
                </div>
              </Link>

              {/* Card 4 */}
              <Link href="/proyectos/electricistas" className="group flex flex-col gap-4 pb-6 transition-all duration-300 hover:-translate-y-1">
                <div 
                  className="relative w-full aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-xl shadow-sm border border-gray-100 overflow-hidden" 
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDRWkuSHTcmQmXOeYJ_Q_TwjArVLt7Tdr791fDw6Yx1Bdt9GqAn7TCH_zRnKTQLCG13LJQHIoF7_OUwLEGvpefTXKK-9UNa-zyM21FrT8RBbNs3nKF2EBir3Fa20e1d9T6ixwWywms3-mGehIWclxae_jCOfj4kH6TzXP1x_7Qbx0PJ3Ek9cQqE_KLL2bAyHsTM0r8W9F_sI1txsJV7_hl6r7xDdmGepEfBHJoxgFZH-fcV6jdEOEIqB1nJuX2-LMZ1qj0c5eHkfAU")`
                  }}
                >
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm">Ver Caso</span>
                  </div>
                </div>
                <div className="px-2">
                  <p className="text-[#111418] text-lg font-bold leading-normal">Electricistas</p>
                  <p className="text-[#617589] text-sm font-normal leading-normal">Presencia profesional con enfoque en servicios y contacto rápido.</p>
                </div>
              </Link>

              {/* Card 5 */}
              <Link href="/proyectos/barberia" className="group flex flex-col gap-4 pb-6 transition-all duration-300 hover:-translate-y-1">
                <div 
                  className="relative w-full aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-xl shadow-sm border border-gray-100 overflow-hidden" 
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDBy8RF8uJuuoqTNI4Q37h2QMqiTv5MiFBHNYFz8IxwQSZr71RPBGYIQjvfSfkJqovb_U6WYF_TRpkx11K78MAGNPw5D4Eucaj3E9s1EqJa5tCHLLt8EMHa4gwSLG-Xw1-ko8GHcGmdSZMnXh6u2_nyNnZWuEmtPJ6YMFMsMIXUaNigmP4Iu5SJzxkMGH8n8cw9y7N7eY8BfDOhAq_Yd1h2PUUhY-kmJzG2SCgY7ZWFXKZ7E7DnaqUnOnpMzoUZ9B8HnyiApzfqY4k")`
                  }}
                >
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm">Ver Caso</span>
                  </div>
                </div>
                <div className="px-2">
                  <p className="text-[#111418] text-lg font-bold leading-normal">Barberías</p>
                  <p className="text-[#617589] text-sm font-normal leading-normal">Look clásico y moderno integrado con sistemas de reserva.</p>
                </div>
              </Link>

              {/* Card 6 (Empty/Add context) */}
              <div className="group flex flex-col items-center justify-center gap-4 pb-6 border-2 border-dashed border-gray-200 rounded-xl aspect-[4/3] bg-gray-50">
                <span className="material-symbols-outlined text-4xl text-gray-400">add_circle</span>
                <p className="text-gray-500 font-medium">¿Tu próximo proyecto?</p>
              </div>
            </div>
          </section>

          {/* CTASection */}
          <section className="w-full bg-[#f9fafb] py-20 px-4">
            <div className="max-w-[1200px] mx-auto text-center @container">
              <div className="flex flex-col items-center gap-8 px-4">
                <div className="flex flex-col gap-4">
                  <h2 className="text-[#111418] tracking-tight text-3xl font-black leading-tight @[480px]:text-5xl max-w-[800px]">
                    ¿Listo para transformar tu presencia digital?
                  </h2>
                  <p className="text-[#617589] text-lg font-normal leading-normal max-w-[600px] mx-auto">
                    Hablemos sobre tu próximo proyecto y cómo podemos ayudar a que tu negocio destaque en internet.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contacto" className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em] shadow-xl hover:scale-105 transition-transform">
                    <span className="truncate">Contactar ahora</span>
                  </Link>
                  <button className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-white border-2 border-primary text-primary text-lg font-bold leading-normal tracking-[0.015em] hover:bg-primary/5 transition-colors">
                    <span className="truncate">Ver portafolio PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="w-full border-t border-gray-200 py-12 px-10 bg-[#f6f7f8]">
          <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-7 h-7 bg-primary rounded-lg">
                  <span className="text-white font-bold text-base">P</span>
                </div>
                <span className="font-bold text-lg text-[#111418]">Portfolio</span>
              </div>
              <p className="text-sm text-[#617589]">© 2026 - Diseñado con precisión para el mundo digital.</p>
            </div>
            <div className="flex gap-6">
              <Link href="/contacto" className="text-gray-500 hover:text-primary transition-colors" title="Compartir">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                </svg>
              </Link>
              <Link href="/contacto" className="text-gray-500 hover:text-primary transition-colors" title="Correo">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </Link>
              <Link href="/proyectos" className="text-gray-500 hover:text-primary transition-colors" title="Portafolio">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
                </svg>
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
