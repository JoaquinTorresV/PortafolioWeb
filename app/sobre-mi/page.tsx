'use client';

import Link from 'next/link';

export default function SobreMi() {
  return (
    <div className="bg-[#f6f7f8] text-[#111418]">
      {/* Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e7eb] px-10 py-4 bg-[#f6f7f8] sticky top-0 z-50">
        <div className="flex items-center gap-3 text-[#111418]">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-tight font-display">Portfolio</h2>
        </div>
        <div className="flex flex-1 justify-end gap-8 items-center">
          <nav className="hidden md:flex items-center gap-9">
            <Link href="/sobre-mi" className="text-[#111418] text-sm font-medium leading-normal hover:text-primary transition-colors border-b-2 border-primary pb-0.5">
              Sobre mí
            </Link>
            <Link href="/proyectos" className="text-[#111418] text-sm font-medium leading-normal hover:text-primary transition-colors">
              Proyectos
            </Link>
            <a className="text-[#111418] text-sm font-medium leading-normal hover:text-primary transition-colors" href="#proceso">
              Proceso
            </a>
          </nav>
          <Link href="/contacto" className="flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
            <span className="truncate">Contacto</span>
          </Link>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 py-12 md:py-24">
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row gap-12 lg:gap-24 items-center mb-24">
          <div className="w-full md:w-1/2">
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/10 rounded-xl blur-2xl group-hover:bg-primary/20 transition-all duration-500"></div>
              <div
                className="relative aspect-[4/5] bg-center bg-no-repeat bg-cover rounded-xl shadow-2xl hover:shadow-xl transition-all duration-700"
                style={{
                  backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfscjwmsEz7AgWDOKxc5ybB_Gqg6UDsckyErMGuTLvSOH-n-nobL9ww636S8ePcz2eMioVEMM1lWzHRZl5Le71irHvymG5MaxYUsUY-akr4FJkh8joiqUaEd5dO9tgC5eLkIe-Jwy_hOx2ZW3PPb4s3buLAYkON0p917XVszcgfjP0sS1DunYJJHT7zYhs1QuPUY9zt6BAOXKxHtff-HaaGtiYB2eVNUcphoPMIejJhX1i-OK_Ictw_S_xU4OCUsS79L3cPAMO9CA")`
                }}
              ></div>
            </div>
          </div>

          <div className="w-full md:w-1/2 flex flex-col gap-6">
            <div>
              <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">
                Diseñador Web Independiente
              </span>
              <h1 className="text-4xl lg:text-5xl font-black text-[#111418] leading-[1.1] tracking-tight">
                Especialista en crear presencia digital para negocios locales.
              </h1>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-[#617589] text-lg leading-relaxed">
                Mi filosofía se basa en la claridad, la funcionalidad y el impacto visual directo. No solo diseño sitios web; construyo herramientas que ayudan a que los negocios de mi comunidad prosperen en el entorno digital.
              </p>
              <p className="text-[#617589] text-lg leading-relaxed">
                Entiendo los desafíos de las pequeñas empresas y traduzco su esencia en experiencias digitales memorables y modernas que generan confianza y resultados.
              </p>
            </div>

            <div className="pt-4">
              <Link
                href="/contacto"
                className="inline-flex min-w-[200px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-[#f0f2f4] text-[#111418] text-base font-bold hover:bg-primary hover:text-white transition-all duration-300"
              >
                Hablemos de tu proyecto
              </Link>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="mb-24" id="proceso">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl font-bold text-[#111418] mb-4">Mi Proceso</h2>
            <div className="h-1 w-12 bg-primary rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
                  </svg>
                </div>
                <span className="text-primary/40 font-black text-4xl">01</span>
              </div>
              <h3 className="text-xl font-bold text-[#111418]">Estrategia</h3>
              <p className="text-[#617589] leading-relaxed">
                Análisis profundo del mercado local, competencia y definición de objetivos claros para tu negocio.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82M12 5.16L6.48 8.32 12 11.48l5.52-3.16L12 5.16M12 2L2 6.5v11L12 22l10-4.5v-11L12 2z"/>
                  </svg>
                </div>
                <span className="text-primary/40 font-black text-4xl">02</span>
              </div>
              <h3 className="text-xl font-bold text-[#111418]">Diseño</h3>
              <p className="text-[#617589] leading-relaxed">
                Creación de una identidad visual única que resuene con tus clientes y mantenga una estética moderna.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.41,22.99 3.50612381,23.1 4.13399899,22.8429026 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13399899,1.16201783 C3.34915502,0.9 2.40734225,1.00636533 1.77946707,1.4776575 C0.994623095,2.10604706 0.837654326,3.0486314 1.15159189,3.99701575 L3.03521743,10.4380088 C3.03521743,10.5951061 3.34915502,10.7522035 3.50612381,10.7522035 L16.6915026,11.5376905 C16.6915026,11.5376905 17.1624089,11.5376905 17.1624089,12.0089826 C17.1624089,12.4744748 16.6915026,12.4744748 16.6915026,12.4744748 Z"/>
                  </svg>
                </div>
                <span className="text-primary/40 font-black text-4xl">03</span>
              </div>
              <h3 className="text-xl font-bold text-[#111418]">Lanzamiento</h3>
              <p className="text-[#617589] leading-relaxed">
                Puesta en marcha, optimización para buscadores (SEO) y acompañamiento continuo en tu crecimiento.
              </p>
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="mb-24 py-16 px-8 rounded-[2rem] bg-gray-100">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-2xl font-bold text-[#111418]">Tecnologías y Herramientas</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
            {['Figma', 'Tailwind CSS', 'React', 'Astro', 'Framer Motion', 'Webflow', 'Next.js', 'TypeScript'].map((tech) => (
              <span key={tech} className="px-6 py-3 rounded-full bg-white shadow-sm border border-gray-100 font-medium text-sm text-[#111418] hover:border-primary transition-colors">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative overflow-hidden rounded-[2.5rem] bg-primary p-12 md:p-20 text-center text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          <div className="relative z-10 flex flex-col items-center gap-8">
            <h2 className="text-3xl md:text-5xl font-black max-w-2xl">
              ¿Listo para llevar tu negocio al siguiente nivel?
            </h2>
            <p className="text-white/80 text-lg max-w-lg">
              Agenda una llamada de 15 minutos para descubrir cómo podemos mejorar tu presencia online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/contacto"
                className="bg-white text-primary px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                Empieza un proyecto
              </Link>
              <Link
                href="/proyectos"
                className="bg-primary/20 backdrop-blur-md border border-white/30 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-primary/40 transition-colors"
              >
                Ver proyectos
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="size-5 text-primary">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 2C12.95 2 4 10.95 4 22s8.95 20 20 20 20-8.95 20-20S35.05 2 24 2zm0 36c-8.82 0-16-7.18-16-16s7.18-16 16-16 16 7.18 16 16-7.18 16-16 16z"/>
              </svg>
            </div>
            <span className="font-bold text-[#111418]">Portfolio</span>
          </Link>
          <div className="flex gap-8 text-sm text-[#617589]">
            <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">Behance</a>
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
          </div>
          <p className="text-sm text-[#617589]">© 2026 Diseñador Web Local. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
