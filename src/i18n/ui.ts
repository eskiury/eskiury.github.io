export type Lang = 'en' | 'es';

interface Strings {
  title: string;
  description: string;
  skip: string;
  nav: string;
  role: string;
  stack: string;
  email: string;
  github: string;
  photoAlt: string;
  bio: string[];
  status: string;
  projects: string;
  focus: Record<'alien' | 'bommba' | 'pop' | 'lola', string>;
  grade: string;
  popPlace: string;
  lolaPlace: string;
  legal: string;
  fonts: string;
  whatIDid: string;
  madeWith: string;
  close: string;
  path: string;
  steps: { title: string; place: string; when: string; note?: string }[];
  switchTo: string;
  toDark: string;
  toLight: string;
}

export const ui: Record<Lang, Strings> = {
  en: {
    title: 'Javier Escutia, Gameplay & AI Engineer',
    description: 'Multimedia engineer and game programmer focused on gameplay and AI in C++, from Unreal Engine 5 to Game Boy assembly.',
    skip: 'Skip to content',
    nav: 'Profiles',
    role: 'Gameplay & AI Engineer',
    stack: 'C++ / Unreal Engine 5 / Low-Level Programming',
    email: 'Email me',
    github: 'See my GitHub',
    photoAlt: 'Portrait of Javier Escutia',
    bio: [
      "Hi, thanks for stopping by! I'm Javi.",
      "I'm a multimedia engineer who programs games, mostly gameplay and AI. I also like going low level, all the way down to Game Boy assembly.",
    ],
    status: 'Madrid, Spain · Open to relocation',
    projects: 'Projects',
    focus: {
      alien: 'A stalker AI with a tension director, in C++ and Unreal',
      bommba: 'Bot AI with Utility AI and A*, in C++17',
      pop: 'Game Boy game for the GBRetroDev’25 jam',
      lola: 'Game Boy game for the GBRetroDev’24 jam',
    },
    grade: 'Graded 10/10',
    popPlace: '8th place',
    lolaPlace: '12th place overall',
    legal: 'This site uses no cookies or tracking. The games shown were made for study or jams, several of them in a team. All trademarks belong to their owners.',
    fonts: 'Font licenses',
    whatIDid: 'What I did',
    madeWith: 'Made with',
    close: 'Close',
    path: 'My path',
    steps: [
      { title: "Master's in Game Development", place: 'Complutense University of Madrid', when: 'In progress' },
      { title: 'Degree in Multimedia Engineering', place: 'University of Alicante', when: 'Graduated June 2026', note: 'Final project, AlienAI: graded 10/10.' },
      { title: 'Unreal Engine internship', place: 'GGTech', when: 'July to September 2024', note: 'Augmented reality project for Riot Games. I built AI, animations and gameplay mechanics in Blueprints (Unreal Engine 4.27).' },
      { title: 'Global Game Jam', place: 'MálagaJam', when: '2026', note: "K'Ho Chillam, a tower defense made in 3 days with Godot and C#." },
    ],
    switchTo: 'Español',
    toDark: 'Dark mode',
    toLight: 'Light mode',
  },
  es: {
    title: 'Javier Escutia, ingeniero de gameplay e IA',
    description: 'Ingeniero multimedia y programador de videojuegos centrado en gameplay e IA en C++, de Unreal Engine 5 al ensamblador de Game Boy.',
    skip: 'Saltar al contenido',
    nav: 'Perfiles',
    role: 'Ingeniero de gameplay e IA',
    stack: 'C++ / Unreal Engine 5 / Programación a bajo nivel',
    email: 'Escríbeme',
    github: 'Ver mi GitHub',
    photoAlt: 'Retrato de Javier Escutia',
    bio: [
      '¡Hola, gracias por pararte! Me llamo Javi.',
      'Soy ingeniero multimedia y programo videojuegos, sobre todo gameplay e IA. También me gusta programar a bajo nivel, hasta llegar al ensamblador de Game Boy.',
    ],
    status: 'Madrid, España · Dispuesto a mudarme',
    projects: 'Proyectos',
    focus: {
      alien: 'Un alien que te acecha y un director de tensión, en C++ y Unreal',
      bommba: 'IA de bots con Utility AI y A*, en C++17',
      pop: 'Juego de Game Boy para la jam GBRetroDev’25',
      lola: 'Juego de Game Boy para la jam GBRetroDev’24',
    },
    grade: 'Nota: 10/10',
    popPlace: '8.º puesto',
    lolaPlace: '12.º puesto en la general',
    legal: 'Esta web no usa cookies ni rastreadores. Los juegos que ves se hicieron para estudios o jams, varios de ellos en equipo. Las marcas son de sus dueños.',
    fonts: 'Licencias de las fuentes',
    whatIDid: 'Qué hice yo',
    madeWith: 'Hecho con',
    close: 'Cerrar',
    path: 'Mi camino',
    steps: [
      { title: 'Máster en Desarrollo de Videojuegos', place: 'Universidad Complutense de Madrid', when: 'En curso' },
      { title: 'Grado en Ingeniería Multimedia', place: 'Universidad de Alicante', when: 'Graduado en junio de 2026', note: 'Trabajo final, AlienAI: un 10.' },
      { title: 'Prácticas con Unreal Engine', place: 'GGTech', when: 'De julio a septiembre de 2024', note: 'Proyecto de realidad aumentada para Riot Games. Hice IA, animaciones y mecánicas de juego con Blueprints (Unreal Engine 4.27).' },
      { title: 'Global Game Jam', place: 'MálagaJam', when: '2026', note: "K'Ho Chillam, un tower defense hecho en 3 días con Godot y C#." },
    ],
    switchTo: 'English',
    toDark: 'Modo oscuro',
    toLight: 'Modo claro',
  },
};
