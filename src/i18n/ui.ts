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
  honors: string;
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
    title: 'Javier Escutia, Gameplay & AI Programmer',
    description: 'Game programmer focused on gameplay and AI in C++, from Unreal Engine 5 to Game Boy assembly.',
    skip: 'Skip to content',
    nav: 'Profiles',
    role: 'Gameplay & AI Programmer',
    stack: 'C++ / Unreal Engine 5 / Low-Level Programming',
    email: 'Email me',
    github: 'See my GitHub',
    photoAlt: 'Portrait of Javier Escutia',
    bio: [
      "Hi, thanks for stopping by! I'm Javi.",
      "I'm a passionate programmer who loves creating experiences and sharing them through video games.",
    ],
    status: 'Madrid/Spain & Alicante/Spain',
    projects: 'Projects',
    focus: {
      alien: 'Complex AI with tools for designers, in C++ and Unreal',
      bommba: 'Optimized AI engine in pure C++',
      pop: 'Game Boy game for the GBRetroDev’25 jam',
      lola: 'Game Boy game for the GBRetroDev’24 jam',
    },
    honors: '10/10 with Honors',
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
      { title: 'Degree in Multimedia Engineering', place: 'University of Alicante', when: 'Graduated June 2026', note: 'Final project, AlienAI: 10/10 with Honors.' },
      { title: 'Unreal Engine internship', place: 'GGTech', when: 'July to September 2024', note: 'Gameplay prototype pitched to Riot Games. I worked on character controllers and NPCs in C++ and Blueprints.' },
      { title: 'Global Game Jam', place: 'MálagaJam', when: '2026', note: "K'Ho Chillam, a tower defense made in 3 days with Godot and C#." },
    ],
    switchTo: 'Español',
    toDark: 'Dark mode',
    toLight: 'Light mode',
  },
  es: {
    title: 'Javier Escutia, programador de gameplay e IA',
    description: 'Programador de videojuegos centrado en gameplay e IA en C++, de Unreal Engine 5 al ensamblador de Game Boy.',
    skip: 'Saltar al contenido',
    nav: 'Perfiles',
    role: 'Programador de gameplay e IA',
    stack: 'C++ / Unreal Engine 5 / Programación a bajo nivel',
    email: 'Escríbeme',
    github: 'Ver mi GitHub',
    photoAlt: 'Retrato de Javier Escutia',
    bio: [
      '¡Hola, gracias por pararte! Me llamo Javi.',
      'Soy un programador apasionado al que le encanta crear y transmitir experiencias a través de los videojuegos.',
    ],
    status: 'Madrid/España & Alicante/España',
    projects: 'Proyectos',
    focus: {
      alien: 'IA compleja con herramientas para diseñadores, en C++ y Unreal',
      bommba: 'Motor de IA optimizado en C++ puro',
      pop: 'Juego de Game Boy para la jam GBRetroDev’25',
      lola: 'Juego de Game Boy para la jam GBRetroDev’24',
    },
    honors: 'Matrícula, 10/10',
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
      { title: 'Grado en Ingeniería Multimedia', place: 'Universidad de Alicante', when: 'Graduado en junio de 2026', note: 'Trabajo final, AlienAI: matrícula de honor con un 10.' },
      { title: 'Prácticas con Unreal Engine', place: 'GGTech', when: 'De julio a septiembre de 2024', note: 'Prototipo de gameplay presentado a Riot Games. Trabajé en controladores de personaje y NPC con C++ y Blueprints.' },
      { title: 'Global Game Jam', place: 'MálagaJam', when: '2026', note: "K'Ho Chillam, un tower defense hecho en 3 días con Godot y C#." },
    ],
    switchTo: 'English',
    toDark: 'Modo oscuro',
    toLight: 'Modo claro',
  },
};
