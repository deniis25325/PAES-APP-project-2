export const routes = {
  home: '/',
  matematicas: '/matematicas',
  lenguaje: '/lenguaje',
  ciencias: '/ciencias',
  quimica: '/quimica',
  fisica: '/fisica',
  biologia: '/biologia',
  ensayos: '/ensayos',
  chat: '/chat',
};

export const navigationStructure = {
  main: [
    { name: 'Inicio', route: routes.home },
    { name: 'Matemáticas', route: routes.matematicas },
    { name: 'Lenguaje', route: routes.lenguaje },
    {
      name: 'Ciencias',
      route: routes.ciencias,
      submenu: [
        { name: 'Química', route: routes.quimica },
        { name: 'Física', route: routes.fisica },
        { name: 'Biología', route: routes.biologia },
      ],
    },
    { name: 'Ensayos PAES', route: routes.ensayos },
    { name: 'Chat IA', route: routes.chat },
  ],
};
