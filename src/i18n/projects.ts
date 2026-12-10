import type { Lang } from './ui';

// Texts of the panel that opens when a project is clicked. Keep both languages in step.
export interface Detail {
  meta: string;
  jam?: { name: string; url: string }; // shown as a link after meta
  summary: string;
  did: { title: string; text: string }[];
  tech: string[];
  shots: [string, string]; // description of each screenshot, for people who cannot see it
  note?: string;
}

export type Slug = 'alienai' | 'bommbamia' | 'pop-and-push' | 'where-is-lola';

export const details: Record<Lang, Record<Slug, Detail>> = {
  en: {
    alienai: {
      meta: "Bachelor's final project, graded 10/10",
      summary: 'A prototype inspired by Alien: Isolation. The alien hunts you on its own, while a director behind the scenes decides when to turn up the pressure and when to let you breathe.',
      did: [
        { title: 'A director that sets the pace', text: 'It measures tension using how close the alien is and whether it can see you. When tension peaks, the alien backs off for a while. Every so often it also gets a rough hint of where you are.' },
        { title: 'Vision in four zones', text: 'Written in C++. Crouching makes you harder to spot and running makes it easier. Using the flashlight raises the tension and makes noise.' },
        { title: 'Tools for designers', text: 'Angles, ranges and sensitivity live in a Data Asset, and you can draw the vision cones on screen. The alien can be tuned without opening the code.' },
        { title: 'Behavior with State Trees', text: 'They decide what the alien does at each moment, like checking out a noise or chasing you.' },
      ],
      tech: ['Unreal Engine 5', 'C++', 'State Trees', 'Data Assets', 'Blueprints'],
      shots: ['The alien walks to the hint the director sent (a magenta sphere), with the State Tree debugger open beside the game.', 'The alien faces the player with its four vision zones drawn in colour and a detection percentage above it.'],
      note: 'Academic project, not affiliated with the Alien franchise.',
    },
    bommbamia: {
      meta: 'Team project, Lead AI Programmer',
      summary: 'A Bomberman-style game running on a C++17 engine we made ourselves. I led the AI, so if a bot corners you, sorry, that one is on me.',
      did: [
        { title: 'Bots that weigh their options', text: 'With Utility AI, each bot scores what it could do (flee, attack, clear a path or grab a power-up) and picks the best option.' },
        { title: 'A sense of danger', text: 'I programmed how each bot works out its risk from nearby bombs and enemies.' },
        { title: 'One AI, three ways to play', text: 'Bots fight in the classic mode, come back to stun the survivors after dying, and go after territory in paint mode.' },
        { title: 'Finding the way', text: 'A* pathfinding made from scratch for the grid. The AI also has a time limit, so it does not hog the frame.' },
      ],
      tech: ['C++17', 'OpenGL', 'Custom engine and ECS', 'Utility AI', 'A*'],
      shots: ['Paint mode: bombs leave each character\'s colour on the floor. Red is the player, the rest are bots.', 'Classic mode: four characters in a maze of barrels place bombs and run from the blasts.'],
    },
    'pop-and-push': {
      meta: 'Team project, 8th place in',
      jam: { name: 'GBRetroDev’25: Heroes of ASM 2', url: 'https://itch.io/jam/gbretrodev25' },
      summary: 'A Game Boy arcade game written in assembly. You have a 4 MHz processor, 8 KB of video memory and a piece of corn that would rather not touch the spikes.',
      did: [
        { title: 'The animation system', text: 'Each type of entity has its own table of frames: the corn, the fire on each side and the corn’s death. A counter sets the corn’s pace, so it does not animate at the same speed as the fire.' },
        { title: 'Sprites and video memory', text: 'I drew the corn and the fire, and loaded each set of sprites into its own area of VRAM, so the fire on the left and the fire on the right never mix up their frames.' },
        { title: 'The music', text: 'I hooked the game’s music up with gbt_player, an existing Game Boy music library.' },
      ],
      tech: ['SM83 assembly', 'Game Boy', 'RGBDS', 'VRAM', 'gbt_player'],
      shots: ['The start of a run: the corn bounces from wall to wall while the score in the background goes up.', 'Late in a run: walls full of fire, the corn gets hit and the title screen shows the new high score.'],
    },
    'where-is-lola': {
      meta: 'Team project, 12th place overall in',
      jam: { name: 'GBRetroDev’24: Heroes of ASM', url: 'https://itch.io/jam/gbretrodev24' },
      summary: 'A farmer, a maze and a cow that keeps turning up somewhere else. Also written in Game Boy assembly.',
      did: [
        { title: 'Movement', text: 'Every entity stores a direction on each axis, and one routine goes through all of them and moves them.' },
        { title: 'Cows in random places', text: 'A pseudo-random generator picks a spot and checks that there is grass on all four tiles before placing the cow.' },
        { title: 'Drawing at the right moment', text: 'The Game Boy blocks video memory while it draws, so the cow and the animations wait for the pause between frames (V-Blank).' },
      ],
      tech: ['SM83 assembly', 'Game Boy', 'RGBDS', 'VRAM', 'V-Blank'],
      shots: ['The farmer walks through a maze of fences while the screen scrolls to follow him.', 'Piles of dung block the paths where Lola was before she moved.'],
    },
  },
  es: {
    alienai: {
      meta: 'Trabajo de fin de grado, con un 10',
      summary: 'Un prototipo inspirado en Alien: Isolation. El alien te busca por su cuenta y, por detrás, un director decide cuándo apretar y cuándo dejarte respirar.',
      did: [
        { title: 'Un director que marca el ritmo', text: 'Mide la tensión según lo cerca que está el alien y si te ve. Cuando llega al máximo, el alien se aleja un rato. De vez en cuando, también le da una pista aproximada de dónde estás.' },
        { title: 'Visión en cuatro zonas', text: 'Hecha en C++. Agachado cuesta más verte y corriendo, menos. Usar la linterna sube la tensión y hace ruido.' },
        { title: 'Herramientas para diseñadores', text: 'Los ángulos, las distancias y la sensibilidad están en un Data Asset, y los conos de visión se pueden dibujar en pantalla. Se puede ajustar al alien sin abrir el código.' },
        { title: 'Comportamiento con State Trees', text: 'Deciden qué hace el alien en cada momento, como ir a mirar un ruido o perseguirte.' },
      ],
      tech: ['Unreal Engine 5', 'C++', 'State Trees', 'Data Assets', 'Blueprints'],
      shots: ['El alien va a la pista que le ha dado el director (una esfera magenta), con el depurador del State Tree abierto al lado.', 'El alien frente al jugador, con sus cuatro zonas de visión en colores y el porcentaje de detección encima.'],
      note: 'Proyecto académico sin relación con la franquicia Alien.',
    },
    bommbamia: {
      meta: 'Proyecto en equipo, responsable de IA',
      summary: 'Un juego tipo Bomberman sobre un motor en C++17 que hicimos en el equipo. Yo llevé la IA, así que si un bot te acorrala, perdón, es cosa mía.',
      did: [
        { title: 'Bots que se lo piensan', text: 'Con Utility AI, cada bot puntúa lo que puede hacer (huir, atacar, abrirse paso o coger un power-up) y elige lo mejor.' },
        { title: 'Sentido del peligro', text: 'Programé cómo calcula cada bot el riesgo que corre según las bombas y los enemigos que tiene cerca.' },
        { title: 'Una IA para tres formas de jugar', text: 'Los bots pelean en el modo clásico, vuelven para aturdir a los que quedan cuando mueren y van a por el terreno en el modo pintura.' },
        { title: 'Encontrar el camino', text: 'Un A* hecho desde cero para la cuadrícula del mapa. Además, la IA tiene un tiempo límite para no comerse el frame.' },
      ],
      tech: ['C++17', 'OpenGL', 'Motor y ECS propios', 'Utility AI', 'A*'],
      shots: ['Modo pintura: las bombas dejan el color de cada personaje en el suelo. El rojo es el jugador y el resto son bots.', 'Modo clásico: cuatro personajes en un laberinto de barriles ponen bombas y huyen de las explosiones.'],
    },
    'pop-and-push': {
      meta: 'Proyecto en equipo, 8.º puesto en',
      jam: { name: 'GBRetroDev’25: Heroes of ASM 2', url: 'https://itch.io/jam/gbretrodev25' },
      summary: 'Un arcade para Game Boy escrito en ensamblador. Hay un procesador de 4 MHz, 8 KB de memoria de vídeo y un maíz que prefiere no tocar los pinchos.',
      did: [
        { title: 'El sistema de animaciones', text: 'Cada tipo de entidad tiene su tabla de fotogramas: el maíz, el fuego de cada lado y la muerte del maíz. Un contador marca el ritmo del maíz, para que no se anime a la misma velocidad que el fuego.' },
        { title: 'Sprites y memoria de vídeo', text: 'Dibujé el maíz y el fuego, y cargué cada grupo de sprites en su propia zona de la VRAM, para que el fuego de la izquierda y el de la derecha no se mezclen los fotogramas.' },
        { title: 'La música', text: 'Integré la música del juego con gbt_player, una librería de música para Game Boy que ya existía.' },
      ],
      tech: ['Ensamblador SM83', 'Game Boy', 'RGBDS', 'VRAM', 'gbt_player'],
      shots: ['El inicio de una partida: el maíz rebota de pared a pared y la puntuación de fondo sube.', 'Al final de una partida: paredes llenas de fuego, el maíz recibe un golpe y la pantalla de título muestra el nuevo récord.'],
    },
    'where-is-lola': {
      meta: 'Proyecto en equipo, 12.º puesto en la general de',
      jam: { name: 'GBRetroDev’24: Heroes of ASM', url: 'https://itch.io/jam/gbretrodev24' },
      summary: 'Un granjero, un laberinto y una vaca que cada vez aparece en un sitio. También está escrito en ensamblador de Game Boy.',
      did: [
        { title: 'El movimiento', text: 'Cada entidad guarda hacia dónde va en cada eje, y una sola rutina las recorre todas y las mueve.' },
        { title: 'Vacas donde menos te lo esperas', text: 'Un generador pseudoaleatorio elige un sitio y comprueba que haya hierba en las cuatro casillas antes de poner la vaca.' },
        { title: 'Dibujar en el momento justo', text: 'La Game Boy bloquea la memoria de vídeo mientras dibuja, así que la vaca y las animaciones esperan a la pausa entre fotogramas (V-Blank).' },
      ],
      tech: ['Ensamblador SM83', 'Game Boy', 'RGBDS', 'VRAM', 'V-Blank'],
      shots: ['El granjero recorre un laberinto de vallas mientras la pantalla le sigue.', 'Montones de caca cortan los caminos donde estaba Lola antes de irse.'],
    },
  },
};
