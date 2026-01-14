'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// Datos de proyectos
const proyectosData: Record<string, {
  titulo: string;
  subtitulo: string;
  imagenHero: string;
  urlSitio: string;
  cliente: string;
  anio: string;
  rol: string;
  desafio: string;
  solucion: string;
  imagenDestacada: string;
  galeria: { url: string; titulo: string; descripcion: string }[];
  resultados: string[];
}> = {
  barberia: {
    titulo: "Barbería Tradicional",
    subtitulo: "Proyecto Web Responsivo",
    imagenHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDblDAFzEzRj0LkvSrkWVz7xf9RsWdXsx3mKb2RUxmxtHZhh8F6nlT8e4DFsUpq0InM_0uaSoXPl2wimYiRCs7dRgBcU-m3EeUe_BW32QIrgVYH2ondo0aGma1otZ_Wmo6KI4eEFQY0k9faM-AgjF_ibbB5HUGfMwScBP352ZP4TtzoirB8f_BMBJX6QFZq7bACUBC7RtxfPe33EQmDGpko59ArflCBpxFN_ikvcfdhjqA3Lg1SP4YPP4wHaN09ool5DW50-T9OzvA",
    urlSitio: "https://barberia-demo.com",
    cliente: "Barbería Classic & Co.",
    anio: "2023 - 2024",
    rol: "Diseño UI/UX & Desarrollo Frontend",
    desafio: "La barbería necesitaba una transformación digital completa. El principal reto era migrar de un sistema de citas puramente telefónico a una plataforma web moderna que reflejara su estética vintage pero con una funcionalidad de vanguardia. Los clientes actuales se sentían frustrados por la dificultad de agendar fuera del horario comercial, y el negocio perdía oportunidades valiosas durante la noche y los fines de semana.",
    solucion: "Diseñamos una experiencia de usuario minimalista centrada en la 'conversión de reserva'. Implementamos una paleta de colores oscuros con acentos dorados para evocar el lujo y la tradición. La arquitectura de la información se simplificó en tres pilares: Servicios, Portafolio de Cortes y Sistema de Reservas en Tiempo Real. Optimizamos el flujo para que un usuario pueda completar su reserva en menos de 30 segundos.",
    imagenDestacada: "https://lh3.googleusercontent.com/aida-public/AB6AXuC48twHZdfagD_ZlyzqoeuEv_bnR2Uxdshk6aO5Jh1F3faGM__Nwh1dubn3ME1hHNe2N3yxoEWuKwFEjo4nLukR6sk_TreQPZ3_riu2XP9y_ZdJ2pT1UO-k_Ip0ItcNPMjuIpwKvwRXAYHf1piOesqH9xAoPFOxBa08rw0ZUrwpC9KhXQS98x3ustGCgr3gFcxDJCdY8qk6Rz3fl8ytbGW7orHbnA-uI4afzJ92B3Lcqr9HUAKrbT8rTR6AWfnATWRY45zB_oRXRJo",
    galeria: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvd8AghU0mXQTos7Ie_dde5Jh6a-EBKRSdvv6hoU3KS6ic9T155H4hzvs3QBErDf1NQaTl7PX3oM0CpsLxPlVW4TdvMJtyWgU3W22RcR4g1HISAGIHds7NR-u5Oe-nPW7GwF6u6Ur705JoiWQSAaFvmkCxgvuUlBYjNKsSqMqigBV5MMfT-ef2t6cJOUbUAr-n296tDhd398yvDjo0hAxF-ZXti0k2hkoKop_FnsQoBpUW_lTnUjI_kmdly9MZWJ5znmPjZhkyEpM",
        titulo: "Página de Inicio",
        descripcion: "Enfoque en fotografía de alta calidad y propuesta de valor clara."
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLeBsqg5JjI_TNYphC8askz9wnZfrlKfRUupZg779VcLuQayv7Q2JOT8KqUmJ4usLUe1D6HPWjCvJz5Rmi_KJuIuSz4Q0W0o036RhUGGGvwdbhikz_COzA2T02a7g2kK2BM49plibmt0KzzGHawk9rebICYf4QYa-KHoUWTKS2IXzb3g_p0mD6jaU18xipb0t7a81pcKTU2DGc8-Rq27efTcytCMVD6VHl7njEruJlXnq4GRk_W5hu7l48XbGNw5Ll9CP3tEAX7PY",
        titulo: "Sistema de Reservas",
        descripcion: "Interfaz fluida con selección de profesional y horario disponible."
      }
    ],
    resultados: [
      "+40% en reservas online en el primer mes.",
      "Reducción del 60% en llamadas administrativas.",
      "Mejora en la identidad de marca percibida en redes sociales."
    ]
  },
  nutricionista: {
    titulo: "Nutrición Integral",
    subtitulo: "Plataforma Web para Profesional de la Salud",
    imagenHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEo8Ur0HQTBCl4SnhglfsIpVqp0v8uKMfMRETIKFUNL0StkX0JSsTE8MHzBdFM_AMlDdz5cAeay2SJCWcbXg2WRREtC7bgzvIh-Q3GoxG-D0nch5HQEVFX57Sz3kcle2c3_ASfKRUT6vb0n8smRLr7XC8QeaLldAnVHbtLRhA70zMTX--1yGZP28xtmrdszvefOQZ76a51oFSt16YD6iuKp6KC0Vqm_hBFtly1O_LVvKZiSCDJk9EmkWBBW4hMfGObl1Ovuu2qUMo",
    urlSitio: "#",
    cliente: "Dra. María González",
    anio: "2024",
    rol: "Diseño UI/UX & Desarrollo Full Stack",
    desafio: "La nutricionista necesitaba establecer su presencia digital con una imagen profesional que inspirara confianza. El reto era diferenciarse en un mercado saturado, comunicar credibilidad académica y al mismo tiempo mostrar cercanía humana. Los pacientes potenciales buscaban información sobre servicios, pero también necesitaban sentirse comprendidos antes de agendar su primera consulta.",
    solucion: "Creamos una plataforma limpia y profesional con una paleta de colores verdes y blancos que transmiten salud y frescura. Implementamos una sección de 'Servicios' detallada con iconografía custom, un blog educativo con artículos SEO-optimizados, y un formulario de contacto inteligente que pregunta sobre objetivos nutricionales. El diseño minimalista prioriza la legibilidad y la jerarquía visual clara.",
    imagenDestacada: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGx_b-RKcU7i2p5x-HF6iV0VEcadAdS4La8eOqdYNVRg8kJZatFnQOieO8lxUcqYDu2v503ocuCI07QPobW2UWidb3u59INqrQEjbtZiiISc6yM-MksJBozphSK3FV8iW9c-fk7MZH7eWM8pGIBMxvlzx8VW8_u5wBJO5Mrn3H2RZij99bQqcqj0F81bk3TYmxGO9-ILvn24FGN__ELfUqpL1l76OztY7qXZOYHV_oWqMGDVehQ2jUQY0jDg7L5RjbfNigvaTo4MA",
    galeria: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEo8Ur0HQTBCl4SnhglfsIpVqp0v8uKMfMRETIKFUNL0StkX0JSsTE8MHzBdFM_AMlDdz5cAeay2SJCWcbXg2WRREtC7bgzvIh-Q3GoxG-D0nch5HQEVFX57Sz3kcle2c3_ASfKRUT6vb0n8smRLr7XC8QeaLldAnVHbtLRhA70zMTX--1yGZP28xtmrdszvefOQZ76a51oFSt16YD6iuKp6KC0Vqm_hBFtly1O_LVvKZiSCDJk9EmkWBBW4hMfGObl1Ovuu2qUMo",
        titulo: "Página de Inicio",
        descripcion: "Hero section con mensaje claro y llamado a la acción destacado."
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGx_b-RKcU7i2p5x-HF6iV0VEcadAdS4La8eOqdYNVRg8kJZatFnQOieO8lxUcqYDu2v503ocuCI07QPobW2UWidb3u59INqrQEjbtZiiISc6yM-MksJBozphSK3FV8iW9c-fk7MZH7eWM8pGIBMxvlzx8VW8_u5wBJO5Mrn3H2RZij99bQqcqj0F81bk3TYmxGO9-ILvn24FGN__ELfUqpL1l76OztY7qXZOYHV_oWqMGDVehQ2jUQY0jDg7L5RjbfNigvaTo4MA",
        titulo: "Sección de Servicios",
        descripcion: "Grid de servicios con descripciones claras y pricing transparente."
      }
    ],
    resultados: [
      "+50% de consultas mensuales tras el lanzamiento.",
      "Posicionamiento como referente en nutrición deportiva en Google.",
      "Reducción del 70% en preguntas repetitivas gracias al contenido educativo."
    ]
  },
  clinica: {
    titulo: "Clínica Médica Vitalis",
    subtitulo: "Plataforma de Salud Integral",
    imagenHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSvXCIEq2563dXOxBujKywnO-fOjyX0mwU4fQCVa5ucW6nSmF_MgH1rF2dbTzM7qj8853YuJsHsqLXrpyoxDf4UXhoJcDVS8R-Z1aXG8GbO-z8PSR9anbkpe49qOU33ndU7oM39CUV_EW3-5A42nMk4RlW7Eg-7HkblEa75YIIOZV78ym1e30DycYMLqApDtSi2Bq-IAs9DCUiziM3DFnkPmO9Wt1UNyt79tzCAjmfxEzw7kgidwHYXCHCMCFlNj9a58mX0nBVi8A",
    urlSitio: "#",
    cliente: "Clínica Vitalis",
    anio: "2023",
    rol: "Diseño UI/UX & Desarrollo Full Stack",
    desafio: "La clínica enfrentaba una percepción anticuada y dificultades para que los pacientes encontraran información sobre especialistas y horarios disponibles. El sistema de citas era caótico, con pacientes llamando repetidamente sin obtener respuestas claras. Además, necesitaban transmitir profesionalismo médico sin perder la calidez humana que caracteriza su atención personalizada.",
    solucion: "Desarrollamos una plataforma robusta con sistema de gestión de citas integrado. Implementamos perfiles detallados de cada especialista con fotografías profesionales y currículums completos. La paleta azul transmite confianza médica, mientras que fotografías cálidas humanizan la experiencia. Creamos un flujo de reserva de 3 pasos que muestra disponibilidad en tiempo real y envía confirmaciones automáticas por email y SMS.",
    imagenDestacada: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1OeACJga4-a-vwHHWWC2SHorxMRaEt1SH1eAhokzyIen3PYQZ4P9k5Gp9_y0a8n2oQWcyWzppnVsUjXiWGpWfc02GtOy_zt7oRTiiS-UEhwaKDLxJN68iXtB7ZAxTueNhue573j2cJ4Cr7cSUlqawniSDmm96nEtdE0PpOQ6ySIg3D6KdqG4mypMPiLWVGG5w-9pBTVexbeU8Udza8TtRBAcuLfMYq9WBe6OoCIlek6v5gJtLFSMgfoLiqys9QI6h1nrZHrKnDCE",
    galeria: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSvXCIEq2563dXOxBujKywnO-fOjyX0mwU4fQCVa5ucW6nSmF_MgH1rF2dbTzM7qj8853YuJsHsqLXrpyoxDf4UXhoJcDVS8R-Z1aXG8GbO-z8PSR9anbkpe49qOU33ndU7oM39CUV_EW3-5A42nMk4RlW7Eg-7HkblEa75YIIOZV78ym1e30DycYMLqApDtSi2Bq-IAs9DCUiziM3DFnkPmO9Wt1UNyt79tzCAjmfxEzw7kgidwHYXCHCMCFlNj9a58mX0nBVi8A",
        titulo: "Dashboard de Especialidades",
        descripcion: "Vista organizada de todas las especialidades médicas disponibles."
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1OeACJga4-a-vwHHWWC2SHorxMRaEt1SH1eAhokzyIen3PYQZ4P9k5Gp9_y0a8n2oQWcyWzppnVsUjXiWGpWfc02GtOy_zt7oRTiiS-UEhwaKDLxJN68iXtB7ZAxTueNhue573j2cJ4Cr7cSUlqawniSDmm96nEtdE0PpOQ6ySIg3D6KdqG4mypMPiLWVGG5w-9pBTVexbeU8Udza8TtRBAcuLfMYq9WBe6OoCIlek6v5gJtLFSMgfoLiqys9QI6h1nrZHrKnDCE",
        titulo: "Sistema de Reservas Online",
        descripcion: "Calendario interactivo con disponibilidad en tiempo real por especialista."
      }
    ],
    resultados: [
      "+65% en reservas online, reduciendo la carga telefónica.",
      "Disminución del 40% en cancelaciones gracias a recordatorios automáticos.",
      "Mejora significativa en la satisfacción del paciente según encuestas post-visita."
    ]
  },
  tatuajes: {
    titulo: "Estudio de Tatuajes 'Tinta Negra'",
    subtitulo: "Portfolio Visual & Sistema de Consultas",
    imagenHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuAE4qF7ziGFmURvWS9Bt9w8ySG2RjQ-s3SJfrahCR9iCWg0sdPM1pxa6GowJinrAG6XWRRee7IK5wAvLV1uOoZXvjpwpqi1pUFuZZ8_NQ1wME148UIpFIMh-HUzVvpW9K_CSiS4QzJ5-rA9jqpZ2g8t-h2aYdsD17dWFg1uTF20AjTRzUgzRYBfNMXBgYz_j0tAwLRtiUtJ9pRvyj6IeH5TcdwRG3nfngKrikMn2qNTwwvdxm3C6jD4Iba0Ug3jb3B2Wy1Q9sjQQk4",
    urlSitio: "#",
    cliente: "Estudio Tinta Negra",
    anio: "2023 - 2024",
    rol: "Diseño UI/UX & Desarrollo Frontend",
    desafio: "El estudio de tatuajes tenía un Instagram activo pero no una web profesional. Perdían clientes de alto valor que buscaban validar la calidad del trabajo antes de agendar. El desafío era crear una galería visual impactante que funcionara como portfolio digital, mostrara los diferentes estilos de cada artista y facilitara las consultas sin revelar precios exactos (ya que cada diseño es único).",
    solucion: "Diseñamos una experiencia visual immersiva con galería de alta resolución en formato masonry, filtros por estilo (realismo, tradicional, geométrico, acuarela) y por artista. Implementamos una estética dark con tipografía bold y acentos rojos que reflejan la identidad rebelde pero profesional del estudio. El formulario de consulta incluye subida de referencias visuales y sección para describir la idea del tatuaje.",
    imagenDestacada: "https://lh3.googleusercontent.com/aida-public/AB6AXuAN2nPCZafaXSOq7Wp1-LPxNm7miQHvNr5wxf-p5ak6wZ2ViqMIZh_z6jG4dbr0DuJOl6xKPPSXbwJkMFgOv6gX6sxZIlXYMmrribeKwtSCxwHsP_mprCTxCmqDKQwaaxEDQYDIZI_Zec4sKvrcLEqg07BZPKskeKd2tjqWiOuV_pPftNkChhFrpdUZ1Dlgq7aKOXrUvjorBkcqo7IAVY89XhwQ0kaIgS8vUtBkyEN7iUgIo_7sLTkMMQnLZbMOO0pe374p35pWDa8",
    galeria: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAE4qF7ziGFmURvWS9Bt9w8ySG2RjQ-s3SJfrahCR9iCWg0sdPM1pxa6GowJinrAG6XWRRee7IK5wAvLV1uOoZXvjpwpqi1pUFuZZ8_NQ1wME148UIpFIMh-HUzVvpW9K_CSiS4QzJ5-rA9jqpZ2g8t-h2aYdsD17dWFg1uTF20AjTRzUgzRYBfNMXBgYz_j0tAwLRtiUtJ9pRvyj6IeH5TcdwRG3nfngKrikMn2qNTwwvdxm3C6jD4Iba0Ug3jb3B2Wy1Q9sjQQk4",
        titulo: "Galería Principal",
        descripcion: "Grid masonry con fotografía profesional de alta resolución de trabajos realizados."
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAN2nPCZafaXSOq7Wp1-LPxNm7miQHvNr5wxf-p5ak6wZ2ViqMIZh_z6jG4dbr0DuJOl6xKPPSXbwJkMFgOv6gX6sxZIlXYMmrribeKwtSCxwHsP_mprCTxCmqDKQwaaxEDQYDIZI_Zec4sKvrcLEqg07BZPKskeKd2tjqWiOuV_pPftNkChhFrpdUZ1Dlgq7aKOXrUvjorBkcqo7IAVY89XhwQ0kaIgS8vUtBkyEN7iUgIo_7sLTkMMQnLZbMOO0pe374p35pWDa8",
        titulo: "Perfiles de Artistas",
        descripcion: "Sección dedicada a cada tatuador con su estilo característico y portfolio individual."
      }
    ],
    resultados: [
      "+80% en consultas calificadas de clientes que ya vieron el portfolio.",
      "Incremento en proyectos de tamaño grande gracias a la credibilidad visual.",
      "Reducción de consultas no serias o fuera del presupuesto del estudio."
    ]
  },
  electricistas: {
    titulo: "Servicios Eléctricos Pro",
    subtitulo: "Web Corporativa para Empresa de Electricidad",
    imagenHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRWkuSHTcmQmXOeYJ_Q_TwjArVLt7Tdr791fDw6Yx1Bdt9GqAn7TCH_zRnKTQLCG13LJQHIoF7_OUwLEGvpefTXKK-9UNa-zyM21FrT8RBbNs3nKF2EBir3Fa20e1d9T6ixwWywms3-mGehIWclxae_jCOfj4kH6TzXP1x_7Qbx0PJ3Ek9cQqE_KLL2bAyHsTM0r8W9F_sI1txsJV7_hl6r7xDdmGepEfBHJoxgFZH-fcV6jdEOEIqB1nJuX2-LMZ1qj0c5eHkfAU",
    urlSitio: "#",
    cliente: "Electricistas Pro S.A.",
    anio: "2024",
    rol: "Diseño UI/UX & Desarrollo Frontend",
    desafio: "La empresa de electricistas enfrentaba una alta dependencia de referencias boca a boca y llamadas en frío, sin presencia digital profesional. Los clientes potenciales, especialmente empresas y condominios, buscaban validar credenciales, ver trabajos anteriores y solicitar cotizaciones online antes de contactar. El reto era transmitir profesionalismo, confianza y disponibilidad inmediata para emergencias 24/7.",
    solucion: "Desarrollamos una web corporativa con diseño limpio en colores azul y amarillo (evocando electricidad de forma profesional). Implementamos secciones clave: Servicios (residencial, comercial, industrial), Galería de Trabajos Realizados, Certificaciones y Licencias, y un Cotizador Online con campos específicos (tipo de servicio, urgencia, ubicación). Agregamos botón destacado de 'Emergencias 24/7' con WhatsApp directo y formulario de contacto con respuesta automática.",
    imagenDestacada: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRWkuSHTcmQmXOeYJ_Q_TwjArVLt7Tdr791fDw6Yx1Bdt9GqAn7TCH_zRnKTQLCG13LJQHIoF7_OUwLEGvpefTXKK-9UNa-zyM21FrT8RBbNs3nKF2EBir3Fa20e1d9T6ixwWywms3-mGehIWclxae_jCOfj4kH6TzXP1x_7Qbx0PJ3Ek9cQqE_KLL2bAyHsTM0r8W9F_sI1txsJV7_hl6r7xDdmGepEfBHJoxgFZH-fcV6jdEOEIqB1nJuX2-LMZ1qj0c5eHkfAU",
    galeria: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRWkuSHTcmQmXOeYJ_Q_TwjArVLt7Tdr791fDw6Yx1Bdt9GqAn7TCH_zRnKTQLCG13LJQHIoF7_OUwLEGvpefTXKK-9UNa-zyM21FrT8RBbNs3nKF2EBir3Fa20e1d9T6ixwWywms3-mGehIWclxae_jCOfj4kH6TzXP1x_7Qbx0PJ3Ek9cQqE_KLL2bAyHsTM0r8W9F_sI1txsJV7_hl6r7xDdmGepEfBHJoxgFZH-fcV6jdEOEIqB1nJuX2-LMZ1qj0c5eHkfAU",
        titulo: "Página Principal",
        descripcion: "Hero con llamado a la acción de emergencias y grid de servicios principales."
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRWkuSHTcmQmXOeYJ_Q_TwjArVLt7Tdr791fDw6Yx1Bdt9GqAn7TCH_zRnKTQLCG13LJQHIoF7_OUwLEGvpefTXKK-9UNa-zyM21FrT8RBbNs3nKF2EBir3Fa20e1d9T6ixwWywms3-mGehIWclxae_jCOfj4kH6TzXP1x_7Qbx0PJ3Ek9cQqE_KLL2bAyHsTM0r8W9F_sI1txsJV7_hl6r7xDdmGepEfBHJoxgFZH-fcV6jdEOEIqB1nJuX2-LMZ1qj0c5eHkfAU",
        titulo: "Formulario de Cotización",
        descripcion: "Sistema inteligente de solicitud de presupuesto con campos personalizados."
      }
    ],
    resultados: [
      "+55% en solicitudes de cotización desde el lanzamiento.",
      "Incremento del 30% en contratos corporativos gracias a la credibilidad visual.",
      "Reducción del 50% en consultas básicas gracias a la sección de FAQ detallada."
    ]
  }
};

export default function ProyectoDetallePage() {
  const params = useParams();
  const id = params.id as string;
  const [proyecto, setProyecto] = useState(proyectosData[id] || proyectosData.barberia);

  useEffect(() => {
    if (id && proyectosData[id]) {
      setProyecto(proyectosData[id]);
    }
  }, [id]);

  const handleVerSitio = () => {
    if (proyecto.urlSitio && proyecto.urlSitio !== '#') {
      window.open(proyecto.urlSitio, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#f6f7f8]">
      <div className="layout-container flex h-full grow flex-col">
        {/* Navigation Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 bg-white/80 backdrop-blur-md px-6 md:px-40 py-3 sticky top-0 z-50">
          <Link href="/" className="flex items-center gap-4 text-gray-900">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <h2 className="text-gray-900 text-lg font-bold leading-tight tracking-tight">Portafolio</h2>
          </Link>
          <div className="flex flex-1 justify-end gap-8">
            <div className="hidden md:flex items-center gap-9">
              <Link className="text-gray-700 text-sm font-medium hover:text-primary transition-colors" href="/proyectos">Proyectos</Link>
              <Link className="text-gray-700 text-sm font-medium hover:text-primary transition-colors" href="/sobre-mi">Sobre mí</Link>
            </div>
            <Link href="/proyectos" className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold transition-all hover:bg-primary/90">
              <span className="truncate">Volver a proyectos</span>
            </Link>
          </div>
        </header>

        <main className="flex flex-1 justify-center py-10">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1 px-4 md:px-0">
            {/* Hero Section with Desktop Mockup */}
            <div className="@container mb-12">
              <div className="@[480px]:px-0">
                <div 
                  className="bg-cover bg-center flex flex-col justify-end overflow-hidden bg-white rounded-xl shadow-2xl min-h-[500px] border border-gray-200" 
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0) 60%, rgba(0, 0, 0, 0.7) 100%), url("${proyecto.imagenHero}")`
                  }}
                >
                  <div className="flex p-8 items-end justify-between">
                    <div>
                      <p className="text-white tracking-light text-[32px] font-bold leading-tight">{proyecto.titulo}</p>
                      <p className="text-gray-200 text-sm font-medium mt-1 uppercase tracking-widest">{proyecto.subtitulo}</p>
                    </div>
                    <button 
                      onClick={handleVerSitio}
                      className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 rounded-lg px-6 py-2.5 flex items-center gap-2 font-semibold transition-all"
                    >
                      Ver sitio en vivo 
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Metadata */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-white rounded-xl border border-gray-200 mb-12">
              <div className="flex flex-col gap-1">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Cliente</p>
                <p className="text-gray-900 text-base font-medium">{proyecto.cliente}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Año</p>
                <p className="text-gray-900 text-base font-medium">{proyecto.anio}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Rol</p>
                <p className="text-gray-900 text-base font-medium">{proyecto.rol}</p>
              </div>
            </div>

            {/* Case Study Content */}
            <div className="space-y-16">
              {/* El Desafío */}
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-4">
                  <h2 className="text-gray-900 text-3xl font-bold leading-tight tracking-tight sticky top-24">El Desafío</h2>
                </div>
                <div className="md:col-span-8">
                  <p className="text-gray-700 text-lg font-normal leading-relaxed">
                    {proyecto.desafio}
                  </p>
                </div>
              </section>

              {/* Visual Spacer / Feature Image */}
              <div 
                className="rounded-xl overflow-hidden shadow-lg border border-gray-200 aspect-video bg-gray-100" 
                style={{
                  backgroundImage: `url('${proyecto.imagenDestacada}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />

              {/* La Solución */}
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-4">
                  <h2 className="text-gray-900 text-3xl font-bold leading-tight tracking-tight sticky top-24">La Solución</h2>
                </div>
                <div className="md:col-span-8">
                  <p className="text-gray-700 text-lg font-normal leading-relaxed">
                    {proyecto.solucion}
                  </p>
                </div>
              </section>

              {/* Vertical Showcase Gallery */}
              <div className="space-y-8">
                {proyecto.galeria.map((imagen, index) => (
                  <div key={index} className="group relative">
                    <div className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                      <img 
                        alt={imagen.titulo} 
                        className="w-full h-auto" 
                        src={imagen.url}
                      />
                    </div>
                    <div className="mt-4 px-2">
                      <h4 className="text-gray-900 font-bold">{imagen.titulo}</h4>
                      <p className="text-gray-500 text-sm italic">{imagen.descripcion}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Resultados */}
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-4">
                  <h2 className="text-gray-900 text-3xl font-bold leading-tight tracking-tight sticky top-24">Resultados</h2>
                </div>
                <div className="md:col-span-8">
                  <div className="space-y-6">
                    <p className="text-gray-700 text-lg font-normal leading-relaxed">
                      Tras el lanzamiento, el proyecto experimentó un crecimiento significativo.
                    </p>
                    <ul className="space-y-4">
                      {proyecto.resultados.map((resultado, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <svg className="w-6 h-6 text-primary bg-primary/10 p-1 rounded" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                          </svg>
                          <span className="text-gray-800 font-medium">{resultado}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </div>

            {/* Call to Action Footer */}
            <div className="mt-24 mb-16 py-12 border-t border-gray-200 flex flex-col items-center gap-8">
              <div className="text-center">
                <h3 className="text-gray-900 text-2xl font-bold mb-2">¿Te gusta este proyecto?</h3>
                <p className="text-gray-600">Podemos crear algo similar para tu negocio.</p>
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <button 
                  onClick={handleVerSitio}
                  className="bg-primary text-white font-bold py-4 px-10 rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                >
                  Ver sitio en vivo
                </button>
                <Link 
                  href="/contacto" 
                  className="bg-primary text-white font-bold py-4 px-10 rounded-xl hover:bg-primary/90 transition-all text-center shadow-lg shadow-primary/20"
                >
                  Contratar servicio
                </Link>
                <Link 
                  href="/proyectos" 
                  className="bg-white text-gray-900 font-bold py-4 px-10 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all text-center"
                >
                  Volver a proyectos
                </Link>
              </div>
            </div>
          </div>
        </main>

        {/* Small Footer */}
        <footer className="px-6 md:px-40 py-8 border-t border-gray-200 bg-white text-center">
          <p className="text-gray-500 text-sm">© 2026 Diseñador Portfolio. Diseñado con foco en el detalle.</p>
        </footer>
      </div>
    </div>
  );
}
