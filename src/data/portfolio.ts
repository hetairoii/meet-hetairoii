import universalAcademyImg from '../assets/universal-academy-screenshot.png'
import couchyImg from '../assets/couchy-logo.webp'
import arrowConMangoImg from '../assets/arrowconmango-screenshot.jpeg'
import aLosPitsImg from '../assets/a-los-pits-logo.webp'
import weddingImg from '../assets/wedding-screenshot.png'
import silvitutorImg from '../assets/silvitutor-screenshot.png'
import belovely1Img from '../assets/belovely1-screenshot.png'
import profileImg from '../assets/mati-hero.jpg'

import mun1Img from '../assets/about/mun-1.webp'
import mun2Img from '../assets/about/mun-2.webp'
import activismo1Img from '../assets/about/activismo-1.webp'
import activismo2Img from '../assets/about/activismo-2.webp'
import programacion1Img from '../assets/about/programacion-1.webp'
import programacion2Img from '../assets/about/programacion-2.webp'

export type Locale = 'es' | 'en'
export type ProjectCategory = 'all' | 'fullstack-ai' | 'mobile' | 'web'

export interface ProjectLink {
  label: string
  url: string
  kind: 'live' | 'repo'
}

export interface ProjectArchitectureItem {
  layer: string
  value: string
}

export interface ProjectItem {
  id: string
  name: string
  category: Exclude<ProjectCategory, 'all'>
  categoryLabel: string
  yearOrStatus: string
  role: string
  image: string
  imageFit: 'cover' | 'contain'
  imageBg?: string
  summary: string
  metrics?: string
  tech: string[]
  links: ProjectLink[]
  architecture: ProjectArchitectureItem[]
  highlights: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  highlights: string[]
}

export interface CertificationItem {
  title: string
  date: string
}

export interface CapabilityItem {
  index: string
  title: string
  description: string
  icon: 'layers' | 'smartphone' | 'cpu' | 'shield'
}

export interface StackRow {
  layer: string
  items: string[]
}

export interface AboutStory {
  id: string
  title: string
  subtitle: string
  description: string
  photos: { src: string; alt: string }[]
}

export interface PortfolioCopy {
  nav: {
    brand: string
    links: { label: string; href: string }[]
    cta: string
  }
  hero: {
    headline: string
    bio: string
    primaryCta: string
    portraitAlt: string
    metadata: string
  }
  projects: {
    heading: string
    subtitle: string
    filters: { id: ProjectCategory; label: string }[]
    prevLabel: string
    nextLabel: string
    detailsButton: string
    drawerClose: string
    drawerRoleLabel: string
    drawerArchLabel: string
    drawerHighlightsLabel: string
    drawerStackLabel: string
    items: ProjectItem[]
  }
  experience: {
    heading: string
    summary: string
    downloadCv: string
    workHeading: string
    educationHeading: string
    education: {
      institution: string
      degree: string
      graduation: string
      courseworkLabel: string
      coursework: string
    }
    certificationsHeading: string
    items: ExperienceItem[]
    certifications: CertificationItem[]
  }
  capabilities: {
    heading: string
    subtitle: string
    stackHeading: string
    items: CapabilityItem[]
    stack: StackRow[]
  }
  about: {
    heading: string
    subtitle: string
    items: AboutStory[]
  }
  contact: {
    heading: string
    subtitle: string
    copyEmailLabel: string
    copiedLabel: string
    qrButtonLabel: string
    qrModalTitle: string
    qrCaption: string
    pitchLabel: string
    pitchUrl: string
    copyright: string
  }
}

export const PROFILE_MEDIA = {
  portrait: profileImg,
}

export const CONTACT_INFO = {
  email: 'joserafaelmatiast@gmail.com',
  phone: '+58 414 269 6062',
  location: 'Caracas, Venezuela',
  linkedin: 'https://linkedin.com/in/matias-silveira-1840b329a',
  github: 'https://github.com/hetairoii',
  whatsapp: 'https://wa.me/584142696062',
  telegram: 'https://t.me/matiasito',
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioCopy> = {
  es: {
    nav: {
      brand: 'matias.',
      links: [
        { label: 'Proyectos', href: '#proyectos' },
        { label: 'Experiencia', href: '#experiencia' },
        { label: 'Capacidades', href: '#capacidades' },
        { label: 'Más allá', href: '#sobre-mi' },
      ],
      cta: 'Conversemos',
    },
    hero: {
      headline: 'Transformo el caos en software a medida.',
      bio: 'Estudiante de Ingeniería Informática (UCAB ’27) y Desarrollador Full-Stack. Diseño e implemento sistemas web, móviles y automatizaciones con IA pensados para operar sin fricción.',
      primaryCta: 'Iniciar conversación',
      portraitAlt: 'Retrato de Matias Silveira',
      metadata: 'Caracas, VE · Remoto · UCAB ’27',
    },
    projects: {
      heading: 'Proyectos seleccionados',
      subtitle: 'Siete productos reales construidos de extremo a extremo: desde plataformas LMS y apps nativas con IA hasta experiencias web estáticas.',
      filters: [
        { id: 'all', label: 'Todos (7)' },
        { id: 'fullstack-ai', label: 'Full-Stack & IA' },
        { id: 'mobile', label: 'Móvil' },
        { id: 'web', label: 'Web' },
      ],
      prevLabel: 'Proyecto anterior',
      nextLabel: 'Siguiente proyecto',
      detailsButton: 'Detalles técnicos',
      drawerClose: 'Cerrar panel (Esc)',
      drawerRoleLabel: 'Contexto',
      drawerArchLabel: 'Arquitectura del sistema',
      drawerHighlightsLabel: 'Entregables e ingeniería',
      drawerStackLabel: 'Stack completo',
      items: [
        {
          id: 'universal-academy',
          name: 'Universal Academy',
          category: 'fullstack-ai',
          categoryLabel: 'LMS Full-Stack',
          yearOrStatus: 'Producción',
          role: 'Proyecto Profesional · Full-Stack End-to-End',
          image: universalAcademyImg,
          imageFit: 'cover',
          summary:
            'Plataforma LMS completa con sitio público y campus virtual para estudiantes, tutores y administradores: evaluaciones cronometradas, certificados en PDF y conferencias en vivo.',
          metrics: '185+ commits · 3 Roles',
          tech: ['React 19', 'TypeScript', 'Vite', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
          links: [{ label: 'Ver en vivo', url: 'https://www.universalacademygroup.com/', kind: 'live' }],
          architecture: [
            { layer: 'Frontend', value: 'React 19, TypeScript, Vite (SPA modular por rol)' },
            { layer: 'Backend', value: 'FastAPI, SQLAlchemy 2.0, migraciones Alembic' },
            { layer: 'Datos & Auth', value: 'PostgreSQL / Supabase, JWT access/refresh, verificación 2FA por correo' },
            { layer: 'Seguridad', value: 'Rate limiting, CORS estricto y validación fail-fast en producción' },
          ],
          highlights: [
            'Tres paneles diferenciados por rol: estudiante, tutor y administrador.',
            'Evaluaciones cronometradas con control de intentos, entregas de archivos y seguimiento de progreso.',
            'Programación de conferencias en vivo, foros y generación automática de certificados en PDF.',
          ],
        },
        {
          id: 'couchy',
          name: 'Couchy',
          category: 'fullstack-ai',
          categoryLabel: 'App Móvil & IA',
          yearOrStatus: 'Producción',
          role: 'Proyecto Personal · Full-Stack & Android Nativo',
          image: couchyImg,
          imageFit: 'contain',
          imageBg: '#E6E3D5',
          summary:
            'Asistente móvil Android para adultos mayores con alarma nativa en Kotlin que suena sobre el bloqueo, compañero por voz con ElevenLabs offline y alertas familiares en Telegram.',
          metrics: '32 tests · Gemma + ElevenLabs',
          tech: ['React Native', 'Expo', 'Kotlin', 'FastAPI', 'Gemma', 'ElevenLabs'],
          links: [
            { label: 'Bot Telegram', url: 'https://t.me/youfriendcouchy_bot', kind: 'live' },
            { label: 'Repositorio', url: 'https://github.com/hetairoii/couchy', kind: 'repo' },
          ],
          architecture: [
            { layer: 'Cliente Móvil', value: 'React Native / Expo, TypeScript, módulo nativo en Kotlin' },
            { layer: 'Backend & IA', value: 'FastAPI, SQLModel, PostgreSQL, Gemma con salidas JSON validadas' },
            { layer: 'Voz & Alertas', value: 'ElevenLabs con caché offline + Telegram Bot API' },
            { layer: 'Despliegue', value: 'Docker, Render y 32 pruebas automatizadas' },
          ],
          highlights: [
            'Alarma nativa en Kotlin que suena incluso en silencio/No molestar, abre sobre bloqueo y se reprograma tras reiniciar.',
            'Gemma personaliza recordatorios, interpreta respuestas de voz y redacta alertas para familiares.',
            'Bot de Telegram para avisos de dosis tardías, inactividad, botón de ayuda con nota de voz y métricas de adherencia.',
          ],
        },
        {
          id: 'arrow-con-mango',
          name: 'ArrowConMango',
          category: 'mobile',
          categoryLabel: 'Juego Multiplataforma',
          yearOrStatus: 'Completado',
          role: 'Proyecto en equipo (3 desarrolladores)',
          image: arrowConMangoImg,
          imageFit: 'contain',
          imageBg: '#F4F4F5',
          summary:
            'Juego de puzzles estilo Arrow Maze con 4 modos (incluyendo Cubo 3D), cliente móvil en Flutter con Clean Architecture en 4 capas y backend NestJS con ranking global.',
          metrics: '86 tests · CI GitHub Actions',
          tech: ['Flutter', 'Dart', 'BLoC', 'NestJS', 'TypeORM', 'PostgreSQL'],
          links: [
            { label: 'Repo Frontend', url: 'https://github.com/a-granadillo/ArrowConMango_Front', kind: 'repo' },
            { label: 'Repo Backend', url: 'https://github.com/a-granadillo/ArrowConMango_Backend', kind: 'repo' },
          ],
          architecture: [
            { layer: 'Cliente Móvil', value: 'Flutter / Dart, BLoC, Hive para persistencia local' },
            { layer: 'Arquitectura', value: 'Clean Architecture en 4 capas (Strategy, Command, Builder, Observer)' },
            { layer: 'Backend', value: 'NestJS, TypeORM, PostgreSQL / SQLite, autenticación JWT' },
            { layer: 'Calidad', value: '86 pruebas (unitarias, integración, e2e) + pipeline CI en GitHub Actions' },
          ],
          highlights: [
            'Cuatro modos de juego: Campaña, Supervivencia, Cubo 3D y Creativo.',
            'Endpoint de leaderboard cacheado con sincronización de progreso y niveles remotos.',
          ],
        },
        {
          id: 'a-los-pits',
          name: 'A los Pits',
          category: 'mobile',
          categoryLabel: 'Producto Móvil',
          yearOrStatus: 'En desarrollo',
          role: 'Producto Propio · Diseño e Ingeniería',
          image: aLosPitsImg,
          imageFit: 'contain',
          imageBg: '#F4F4F5',
          summary:
            'Aplicación móvil para talleres mecánicos en Venezuela: permite a los clientes hacer seguimiento en tiempo real de la reparación de su vehículo sin llamadas repetitivas.',
          metrics: 'En desarrollo activo',
          tech: ['Expo', 'React Native', 'TypeScript', 'Supabase'],
          links: [],
          architecture: [
            { layer: 'Cliente Móvil', value: 'Expo / React Native con TypeScript' },
            { layer: 'Backend & Datos', value: 'Supabase (PostgreSQL, Auth, Realtime)' },
          ],
          highlights: [
            'Estados de reparación transparentes para reducir llamadas de seguimiento al taller.',
            'Diseñado específicamente para el flujo operativo de talleres mecánicos locales.',
          ],
        },
        {
          id: 'invitacion-boda',
          name: 'Invitación de Boda',
          category: 'web',
          categoryLabel: 'Web Interactiva',
          yearOrStatus: 'Producción',
          role: 'Desarrollo Web Estático',
          image: weddingImg,
          imageFit: 'cover',
          summary:
            'Invitación web de una sola página optimizada para compartirse por WhatsApp. Incluye sobre animado con música, cuenta regresiva, mapa, programa y confirmación RSVP.',
          tech: ['Astro', 'Tailwind CSS', 'TypeScript'],
          links: [{ label: 'Ver en vivo', url: 'https://ricardo-genesis-wedding.netlify.app/', kind: 'live' }],
          architecture: [
            { layer: 'Frontend', value: 'Astro 100% estático + Tailwind CSS + TypeScript' },
            { layer: 'Despliegue', value: 'Netlify con carga ultrarrápida para móviles en WhatsApp' },
          ],
          highlights: [
            'Animación de apertura tipo sobre que activa la música de fondo.',
            'Cuenta regresiva en vivo, enlace directo de cómo llegar, código de vestimenta y RSVP.',
          ],
        },
        {
          id: 'silvitutor',
          name: 'Silvitutor',
          category: 'web',
          categoryLabel: 'Plataforma Educativa',
          yearOrStatus: 'Producción',
          role: 'Desarrollo Web Frontend',
          image: silvitutorImg,
          imageFit: 'cover',
          summary:
            'Plataforma web educativa dedicada a la formación de niños y adultos en silvicultura, conservación y gestión sostenible de bosques mediante recursos interactivos.',
          tech: ['HTML5', 'CSS3', 'JavaScript'],
          links: [{ label: 'Ver en vivo', url: 'https://silvitutor.netlify.app/', kind: 'live' }],
          architecture: [
            { layer: 'Frontend', value: 'Interfaz web educativa responsiva con rutas diferenciadas para niños y adultos' },
            { layer: 'Despliegue', value: 'Netlify' },
          ],
          highlights: [
            'Centralización de herramientas de enseñanza y seguimiento académico en ecología forestal.',
          ],
        },
        {
          id: 'belovely1',
          name: 'BeLovely1',
          category: 'web',
          categoryLabel: 'Experiencia Web',
          yearOrStatus: 'Producción',
          role: 'Proyecto Web Personal',
          image: belovely1Img,
          imageFit: 'cover',
          summary:
            'Aplicación web personalizable para regalar una experiencia interactiva con hasta 100 razones editables, fotografía opcional y presentación cuidada.',
          tech: ['TypeScript', 'Web App'],
          links: [
            { label: 'Ver en vivo', url: 'https://belovely1.netlify.app/', kind: 'live' },
            { label: 'Repositorio', url: 'https://github.com/hetairoii/belovely1', kind: 'repo' },
          ],
          architecture: [
            { layer: 'Frontend', value: 'Aplicación web interactiva en TypeScript' },
            { layer: 'Despliegue', value: 'Netlify + código abierto en GitHub' },
          ],
          highlights: [
            'Personalización dinámica de hasta 100 mensajes e imagen opcional.',
          ],
        },
      ],
    },
    experience: {
      heading: 'Experiencia y formación',
      summary:
        'Combino formación en Ingeniería Informática con experiencia real coordinando sistemas, diseñando bases de datos relacionales y desplegando software en producción.',
      downloadCv: 'Imprimir / Guardar CV',
      workHeading: 'Trayectoria profesional',
      educationHeading: 'Educación',
      education: {
        institution: 'Universidad Católica Andrés Bello (UCAB)',
        degree: 'Ingeniería Informática · Caracas, Venezuela',
        graduation: 'Graduación esperada: Noviembre 2027',
        courseworkLabel: 'Materias relevantes',
        coursework:
          'Sistemas de Bases de Datos, Ingeniería de Software, Algoritmos y Estructuras de Datos, Ciberseguridad, Desarrollo de Software, POO, Programación Web e Ingeniería de Requisitos.',
      },
      certificationsHeading: 'Certificaciones',
      items: [
        {
          role: 'Coordinador de Sistemas',
          company: 'YourService VA',
          location: 'Remoto',
          period: 'Jul 2025 – Sep 2026',
          highlights: [
            'Definí los requisitos del proyecto y la metodología de trabajo para los miembros del equipo.',
            'Diseñé el diagrama de base de datos relacional base para el almacenamiento de los datos del sistema.',
            'Desarrollé la interfaz completa del dashboard de la aplicación, 100% responsiva.',
            'Integré y optimicé automatizaciones de n8n preexistentes con el sistema para gestionar los flujos de datos.',
          ],
        },
        {
          role: 'Pasante de Desarrollo Web',
          company: 'Sí Digital',
          location: 'Caracas, Venezuela',
          period: 'Ago 2025 – Jun 2026',
          highlights: [
            'Construí interfaces 100% responsivas a partir de diseños complejos garantizando fidelidad visual en todos los dispositivos.',
            'Migré sistemas de datos de clientes obsoletos a plataformas ágiles, reduciendo el tiempo de gestión en un 50%.',
            'Establecí estándares de documentación y flujos de trabajo que incrementaron la productividad del equipo en un 25%.',
            'Automaticé protocolos de despliegue, reduciendo errores de despliegue en un 40% y eliminando tiempos de inactividad.',
          ],
        },
      ],
      certifications: [
        { title: 'Curso de Docker Avanzado', date: 'Mar 2025' },
        { title: 'Curso de Introducción a la Nube', date: 'Feb 2025' },
        { title: 'Curso Profesional de Scrum', date: 'Feb 2025' },
        { title: 'Back End Development and APIs', date: 'Feb 2025' },
        { title: 'Relational Database', date: 'Feb 2025' },
        { title: 'Front End Development Libraries', date: 'Ago 2024' },
        { title: 'JavaScript Algorithms and Data Structures (Beta)', date: 'Ago 2024' },
        { title: 'Responsive Web Design', date: 'Jul 2024' },
      ],
    },
    capabilities: {
      heading: 'Enfoque y capacidades',
      subtitle: 'Estrategia clara antes de escribir la primera línea de código: software que entiende al negocio, no al revés.',
      stackHeading: 'Especificación técnica',
      items: [
        {
          index: '01',
          title: 'Ingeniería Full-Stack',
          description:
            'SPAs reactivas con React/TypeScript, APIs REST robustas en FastAPI o NestJS y modelado relacional estricto en PostgreSQL.',
          icon: 'layers',
        },
        {
          index: '02',
          title: 'Desarrollo Móvil',
          description:
            'Aplicaciones multiplataforma con Flutter y React Native/Expo, incluyendo módulos nativos en Kotlin y persistencia offline.',
          icon: 'smartphone',
        },
        {
          index: '03',
          title: 'Automatización e IA',
          description:
            'Orquestación de flujos en n8n, bots en Telegram, integración de modelos LLM con salidas validadas y síntesis de voz.',
          icon: 'cpu',
        },
        {
          index: '04',
          title: 'Infraestructura y Calidad',
          description:
            'Contenerización con Docker, CI/CD en GitHub Actions, suites automatizadas (unitarias, integración y e2e) y despliegues sin downtime.',
          icon: 'shield',
        },
      ],
      stack: [
        {
          layer: 'Lenguajes',
          items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'C#', 'PHP'],
        },
        {
          layer: 'Frontend & Móvil',
          items: ['React', 'Next.js', 'Vue', 'React Native / Expo', 'Flutter', 'Kotlin'],
        },
        {
          layer: 'Backend',
          items: ['FastAPI', 'NestJS', 'Node.js', 'Django', 'Laravel'],
        },
        {
          layer: 'Bases de Datos',
          items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite'],
        },
        {
          layer: 'DevOps & Otros',
          items: ['Docker', 'Kubernetes', 'GitHub Actions', 'AWS', 'Linux', 'n8n', 'Scrum', 'QA'],
        },
      ],
    },
    about: {
      heading: 'Más allá del código',
      subtitle: 'Habilidades humanas desarrolladas en debate, liderazgo estudiantil y competencias de programación bajo presión.',
      items: [
        {
          id: 'mun',
          title: 'Modelo de Naciones Unidas (MUN)',
          subtitle: 'Debate, diplomacia y negociación',
          description:
            'Representación y resolución de crisis en circuitos universitarios, entrenando comunicación asertiva y alineación entre equipos.',
          photos: [
            { src: mun1Img, alt: 'Delegados de MUN posando frente a un mural' },
            { src: mun2Img, alt: 'Intervención oral durante una sesión de MUN' },
          ],
        },
        {
          id: 'activismo',
          title: 'Participación estudiantil UCAB',
          subtitle: 'Convicción y trabajo con personas',
          description:
            'Organización comunitaria y representación universitaria orientada a convertir ideas en acciones concretas con impacto real.',
          photos: [
            { src: activismo1Img, alt: 'Estudiantes de la UCAB en actividad universitaria' },
            { src: activismo2Img, alt: 'Equipo estudiantil en jornada de participación' },
          ],
        },
        {
          id: 'competencias',
          title: 'Competencias de programación',
          subtitle: 'Ingeniería bajo presión',
          description:
            'Resolución de problemas algorítmicos y prototipado rápido en equipo con restricciones reales de tiempo.',
          photos: [
            { src: programacion1Img, alt: 'Participante en competencia de programación y hackathon' },
            { src: programacion2Img, alt: 'Prototipo funcional conectado durante evento técnico' },
          ],
        },
      ],
    },
    contact: {
      heading: 'Construyamos tu próximo producto digital.',
      subtitle: 'Si tienes un proceso que consume horas o una idea lista para pasar a producción, conversemos.',
      copyEmailLabel: 'Copiar correo',
      copiedLabel: 'Correo copiado',
      qrButtonLabel: 'QR de LinkedIn',
      qrModalTitle: 'Conecta en LinkedIn',
      qrCaption: 'Escanea para abrir el perfil de Matias Silveira',
      pitchLabel: 'Ver Elevator Pitch',
      pitchUrl: 'https://hetairoii.github.io/pitch-hetairoii/',
      copyright: '© 2026 Matias Silveira (hetairoii). Caracas, Venezuela.',
    },
  },
  en: {
    nav: {
      brand: 'matias.',
      links: [
        { label: 'Projects', href: '#proyectos' },
        { label: 'Experience', href: '#experiencia' },
        { label: 'Capabilities', href: '#capacidades' },
        { label: 'Beyond code', href: '#sobre-mi' },
      ],
      cta: 'Let’s talk',
    },
    hero: {
      headline: 'Turning chaos into tailored software.',
      bio: 'Computer Engineering student (UCAB ’27) and Full-Stack Developer. I design and ship web platforms, mobile apps, and AI automations built to run without friction.',
      primaryCta: 'Start a conversation',
      portraitAlt: 'Portrait of Matias Silveira',
      metadata: 'Caracas, VE · Remote · UCAB ’27',
    },
    projects: {
      heading: 'Selected projects',
      subtitle: 'Seven end-to-end products built from database modeling to production deployment—from LMS platforms and native AI apps to static web experiences.',
      filters: [
        { id: 'all', label: 'All (7)' },
        { id: 'fullstack-ai', label: 'Full-Stack & AI' },
        { id: 'mobile', label: 'Mobile' },
        { id: 'web', label: 'Web' },
      ],
      prevLabel: 'Previous project',
      nextLabel: 'Next project',
      detailsButton: 'Technical details',
      drawerClose: 'Close drawer (Esc)',
      drawerRoleLabel: 'Context',
      drawerArchLabel: 'System architecture',
      drawerHighlightsLabel: 'Engineering deliverables',
      drawerStackLabel: 'Full stack',
      items: [
        {
          id: 'universal-academy',
          name: 'Universal Academy',
          category: 'fullstack-ai',
          categoryLabel: 'Full-Stack LMS',
          yearOrStatus: 'Production',
          role: 'Professional Project · End-to-End Full-Stack',
          image: universalAcademyImg,
          imageFit: 'cover',
          summary:
            'Complete Learning Management System featuring a public site and role-based campus (students, tutors, admins): timed exams, PDF certificates, and live conferences.',
          metrics: '185+ commits · 3 Roles',
          tech: ['React 19', 'TypeScript', 'Vite', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
          links: [{ label: 'Live site', url: 'https://www.universalacademygroup.com/', kind: 'live' }],
          architecture: [
            { layer: 'Frontend', value: 'React 19, TypeScript, Vite (role-based SPA)' },
            { layer: 'Backend', value: 'FastAPI, SQLAlchemy 2.0, Alembic migrations' },
            { layer: 'Data & Auth', value: 'PostgreSQL / Supabase, JWT access/refresh, 2-step email verification' },
            { layer: 'Security', value: 'Rate limiting, strict CORS, and fail-fast production config validation' },
          ],
          highlights: [
            'Three dedicated dashboards for students, tutors, and administrators.',
            'Timed assessments with attempt limits, file submissions, and progress tracking.',
            'Live conference scheduling, forums, and automated PDF certificate generation.',
          ],
        },
        {
          id: 'couchy',
          name: 'Couchy',
          category: 'fullstack-ai',
          categoryLabel: 'Mobile App & AI',
          yearOrStatus: 'Production',
          role: 'Personal Project · Full-Stack & Native Android',
          image: couchyImg,
          imageFit: 'contain',
          imageBg: '#E6E3D5',
          summary:
            'Android medication assistant for seniors featuring a native Kotlin alarm that rings over lock/Do Not Disturb, offline cached ElevenLabs voice, and Telegram family alerts.',
          metrics: '32 tests · Gemma + ElevenLabs',
          tech: ['React Native', 'Expo', 'Kotlin', 'FastAPI', 'Gemma', 'ElevenLabs'],
          links: [
            { label: 'Telegram Bot', url: 'https://t.me/youfriendcouchy_bot', kind: 'live' },
            { label: 'Repository', url: 'https://github.com/hetairoii/couchy', kind: 'repo' },
          ],
          architecture: [
            { layer: 'Mobile Client', value: 'React Native / Expo, TypeScript, native Kotlin alarm module' },
            { layer: 'Backend & AI', value: 'FastAPI, SQLModel, PostgreSQL, Gemma with validated JSON outputs' },
            { layer: 'Voice & Alerts', value: 'Offline cached ElevenLabs voice + Telegram Bot API' },
            { layer: 'Deployment', value: 'Docker, Render, and 32 automated tests' },
          ],
          highlights: [
            'Native Kotlin alarm rings in silent/DND mode, opens over lockscreen, and reschedules after reboot.',
            'Gemma personalizes reminders, interprets voice replies, and drafts structured family alerts.',
            'Telegram bot notifies relatives of late doses, inactivity, voice help button, and adherence metrics.',
          ],
        },
        {
          id: 'arrow-con-mango',
          name: 'ArrowConMango',
          category: 'mobile',
          categoryLabel: 'Cross-Platform Game',
          yearOrStatus: 'Shipped',
          role: 'Team Project (3 developers)',
          image: arrowConMangoImg,
          imageFit: 'contain',
          imageBg: '#F4F4F5',
          summary:
            'Arrow Maze puzzle game with 4 modes (including 3D Cube), Flutter client built on 4-layer Clean Architecture, and a NestJS backend with cached global leaderboards.',
          metrics: '86 tests · GitHub Actions CI',
          tech: ['Flutter', 'Dart', 'BLoC', 'NestJS', 'TypeORM', 'PostgreSQL'],
          links: [
            { label: 'Frontend Repo', url: 'https://github.com/a-granadillo/ArrowConMango_Front', kind: 'repo' },
            { label: 'Backend Repo', url: 'https://github.com/a-granadillo/ArrowConMango_Backend', kind: 'repo' },
          ],
          architecture: [
            { layer: 'Mobile Client', value: 'Flutter / Dart, BLoC, Hive local persistence' },
            { layer: 'Architecture', value: '4-layer Clean Architecture (Strategy, Command, Builder, Observer)' },
            { layer: 'Backend', value: 'NestJS, TypeORM, PostgreSQL / SQLite, JWT authentication' },
            { layer: 'Quality', value: '86 automated tests (unit, integration, e2e) + GitHub Actions CI' },
          ],
          highlights: [
            'Four gameplay modes: Campaign, Survival, 3D Cube, and Creative.',
            'Cached leaderboard endpoint with synced progress and remote levels.',
          ],
        },
        {
          id: 'a-los-pits',
          name: 'A los Pits',
          category: 'mobile',
          categoryLabel: 'Mobile Product',
          yearOrStatus: 'In development',
          role: 'Own Product · Design & Engineering',
          image: aLosPitsImg,
          imageFit: 'contain',
          imageBg: '#F4F4F5',
          summary:
            'Mobile app for auto repair shops in Venezuela, allowing car owners to track repair progress in real time without calling the workshop repeatedly.',
          metrics: 'Active development',
          tech: ['Expo', 'React Native', 'TypeScript', 'Supabase'],
          links: [],
          architecture: [
            { layer: 'Mobile Client', value: 'Expo / React Native with TypeScript' },
            { layer: 'Backend & Data', value: 'Supabase (PostgreSQL, Auth, Realtime)' },
          ],
          highlights: [
            'Transparent repair milestones to eliminate repetitive status phone calls.',
            'Tailored around local auto shop workflows.',
          ],
        },
        {
          id: 'invitacion-boda',
          name: 'Wedding Invitation',
          category: 'web',
          categoryLabel: 'Interactive Web',
          yearOrStatus: 'Production',
          role: 'Static Web Development',
          image: weddingImg,
          imageFit: 'cover',
          summary:
            'Single-page wedding invitation optimized for WhatsApp sharing. Features an animated envelope opening with music, countdown, venue directions, schedule, and RSVP.',
          tech: ['Astro', 'Tailwind CSS', 'TypeScript'],
          links: [{ label: 'Live site', url: 'https://ricardo-genesis-wedding.netlify.app/', kind: 'live' }],
          architecture: [
            { layer: 'Frontend', value: '100% static Astro + Tailwind CSS + TypeScript' },
            { layer: 'Deployment', value: 'Netlify with fast mobile load for WhatsApp previews' },
          ],
          highlights: [
            'Animated envelope opening that triggers background music.',
            'Live countdown, direct map directions, dress code, and RSVP flow.',
          ],
        },
        {
          id: 'silvitutor',
          name: 'Silvitutor',
          category: 'web',
          categoryLabel: 'Educational Platform',
          yearOrStatus: 'Production',
          role: 'Frontend Web Development',
          image: silvitutorImg,
          imageFit: 'cover',
          summary:
            'Educational web platform focused on teaching children and adults forestry, conservation, and sustainable forest management through interactive tracks.',
          tech: ['HTML5', 'CSS3', 'JavaScript'],
          links: [{ label: 'Live site', url: 'https://silvitutor.netlify.app/', kind: 'live' }],
          architecture: [
            { layer: 'Frontend', value: 'Responsive educational interface with tracks for children and adults' },
            { layer: 'Deployment', value: 'Netlify' },
          ],
          highlights: [
            'Centralized learning tools and academic tracking for environmental education.',
          ],
        },
        {
          id: 'belovely1',
          name: 'BeLovely1',
          category: 'web',
          categoryLabel: 'Web Experience',
          yearOrStatus: 'Production',
          role: 'Personal Web Project',
          image: belovely1Img,
          imageFit: 'cover',
          summary:
            'Customizable interactive gift web app featuring up to 100 editable reasons, an optional shared photo, and a clean presentation flow.',
          tech: ['TypeScript', 'Web App'],
          links: [
            { label: 'Live site', url: 'https://belovely1.netlify.app/', kind: 'live' },
            { label: 'Repository', url: 'https://github.com/hetairoii/belovely1', kind: 'repo' },
          ],
          architecture: [
            { layer: 'Frontend', value: 'Interactive TypeScript web application' },
            { layer: 'Deployment', value: 'Netlify + open-source on GitHub' },
          ],
          highlights: [
            'Dynamic customization of up to 100 editable messages and optional photo.',
          ],
        },
      ],
    },
    experience: {
      heading: 'Experience & education',
      summary:
        'Combining Computer Engineering training with hands-on experience coordinating systems, designing relational schemas, and shipping production software.',
      downloadCv: 'Print / Save CV',
      workHeading: 'Work history',
      educationHeading: 'Education',
      education: {
        institution: 'Universidad Católica Andrés Bello (UCAB)',
        degree: 'B.S. in Computer Engineering · Caracas, Venezuela',
        graduation: 'Expected graduation: November 2027',
        courseworkLabel: 'Relevant coursework',
        coursework:
          'Database Systems, Software Engineering, Algorithms & Data Structures, Cybersecurity, Software Development, OOP, Web Programming, and Requirements Engineering.',
      },
      certificationsHeading: 'Certifications',
      items: [
        {
          role: 'Systems Coordinator',
          company: 'YourService VA',
          location: 'Remote',
          period: 'Jul 2025 – Sep 2026',
          highlights: [
            'Defined project requirements and team engineering workflows.',
            'Designed the core relational database schema used by the team for data storage.',
            'Built the complete, fully responsive application dashboard interface.',
            'Integrated and optimized existing n8n automations to streamline system data flows.',
          ],
        },
        {
          role: 'Web Development Intern',
          company: 'Sí Digital',
          location: 'Caracas, Venezuela',
          period: 'Ago 2025 – Jun 2026',
          highlights: [
            'Built 100% responsive interfaces from complex designs with full visual fidelity across devices.',
            'Migrated legacy client data systems to agile platforms, cutting data management time by 50%.',
            'Established documentation standards and workflows that increased team productivity by 25%.',
            'Automated deployment protocols, reducing deployment errors by 40% and eliminating downtime.',
          ],
        },
      ],
      certifications: [
        { title: 'Advanced Docker Course', date: 'Mar 2025' },
        { title: 'Introduction to Cloud Computing', date: 'Feb 2025' },
        { title: 'Professional Scrum Course', date: 'Feb 2025' },
        { title: 'Back End Development and APIs', date: 'Feb 2025' },
        { title: 'Relational Database', date: 'Feb 2025' },
        { title: 'Front End Development Libraries', date: 'Ago 2024' },
        { title: 'JavaScript Algorithms and Data Structures (Beta)', date: 'Ago 2024' },
        { title: 'Responsive Web Design', date: 'Jul 2024' },
      ],
    },
    capabilities: {
      heading: 'Approach & capabilities',
      subtitle: 'Clear strategy before writing the first line of code: software built around people and operations, not the other way around.',
      stackHeading: 'Technical specification',
      items: [
        {
          index: '01',
          title: 'Full-Stack Engineering',
          description:
            'Reactive React/TypeScript SPAs, resilient FastAPI or NestJS REST APIs, and strict relational modeling in PostgreSQL.',
          icon: 'layers',
        },
        {
          index: '02',
          title: 'Mobile Development',
          description:
            'Cross-platform apps with Flutter and React Native/Expo, including native Kotlin modules and offline persistence.',
          icon: 'smartphone',
        },
        {
          index: '03',
          title: 'Automation & AI',
          description:
            'n8n workflow orchestration, Telegram bots, LLM integration with validated structured outputs, and voice synthesis.',
          icon: 'cpu',
        },
        {
          index: '04',
          title: 'Infrastructure & QA',
          description:
            'Docker containerization, GitHub Actions CI/CD, automated test suites (unit, integration, e2e), and zero-downtime deploys.',
          icon: 'shield',
        },
      ],
      stack: [
        {
          layer: 'Languages',
          items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'C#', 'PHP'],
        },
        {
          layer: 'Frontend & Mobile',
          items: ['React', 'Next.js', 'Vue', 'React Native / Expo', 'Flutter', 'Kotlin'],
        },
        {
          layer: 'Backend',
          items: ['FastAPI', 'NestJS', 'Node.js', 'Django', 'Laravel'],
        },
        {
          layer: 'Databases',
          items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite'],
        },
        {
          layer: 'DevOps & Other',
          items: ['Docker', 'Kubernetes', 'GitHub Actions', 'AWS', 'Linux', 'n8n', 'Scrum', 'QA'],
        },
      ],
    },
    about: {
      heading: 'Beyond the code',
      subtitle: 'Human skills shaped through Model UN debate, student leadership, and competitive programming under pressure.',
      items: [
        {
          id: 'mun',
          title: 'Model United Nations (MUN)',
          subtitle: 'Debate, diplomacy & negotiation',
          description:
            'University-circuit crisis resolution and diplomacy, sharpening clear communication and team alignment.',
          photos: [
            { src: mun1Img, alt: 'MUN delegates posing in front of a mural' },
            { src: mun2Img, alt: 'Delegate speaking during a MUN session' },
          ],
        },
        {
          id: 'activismo',
          title: 'UCAB Student Participation',
          subtitle: 'Conviction & working with people',
          description:
            'Community organizing and student representation focused on turning ideas into concrete action.',
          photos: [
            { src: activismo1Img, alt: 'UCAB students at a campus event' },
            { src: activismo2Img, alt: 'Student team during participation drive' },
          ],
        },
        {
          id: 'competencias',
          title: 'Programming Competitions',
          subtitle: 'Engineering under pressure',
          description:
            'Algorithmic problem-solving and rapid team prototyping under strict time constraints.',
          photos: [
            { src: programacion1Img, alt: 'Participant at a programming competition and hackathon' },
            { src: programacion2Img, alt: 'Hardware and software prototype at technical event' },
          ],
        },
      ],
    },
    contact: {
      heading: 'Let’s build your next digital product.',
      subtitle: 'If you have an operational bottleneck or an idea ready for production, let’s talk.',
      copyEmailLabel: 'Copy email',
      copiedLabel: 'Email copied',
      qrButtonLabel: 'LinkedIn QR',
      qrModalTitle: 'Connect on LinkedIn',
      qrCaption: 'Scan to open Matias Silveira’s profile',
      pitchLabel: 'View Elevator Pitch',
      pitchUrl: 'https://hetairoii.github.io/pitch-hetairoii/',
      copyright: '© 2026 Matias Silveira (hetairoii). Caracas, Venezuela.',
    },
  },
}
