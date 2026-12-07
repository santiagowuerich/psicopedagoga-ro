export const site = {
  name: "Rocío García",
  role: "Psicopedagoga · Gerontóloga",
  city: "Resistencia, Chaco",
  phoneDisplay: "+54 9 362 412-4022",
  whatsapp: "5493624124022",
  instagram: "https://www.instagram.com/psicopedagoga.ro/",
  instagramHandle: "@psicopedagoga.ro",
  url: "https://psicopedagoga.santiagowuerich.info",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const generalMessage =
  "Hola Rocío, llegué desde tu página y quería consultarte por los cuadernillos.";

export type Product = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  audience: string;
  description: string;
  bullets: string[];
  tint: string;
  accent: string;
  cardInk: string;
};

export const products: Product[] = [
  {
    id: "rutinas",
    number: "01",
    title: "Rutinas que sostienen",
    subtitle: "Agendas, anticipación y economía de fichas para el día a día",
    audience: "Familias",
    description:
      "Una guía para ordenar la rutina sin peleas: cómo anticipar, acordar y sostener los acuerdos con niños y niñas neurodivergentes.",
    bullets: [
      "Agendas visuales paso a paso",
      "Contratos conductuales en positivo",
      "Sistema de fichas listo para imprimir",
    ],
    tint: "#e2f2ee",
    accent: "#1e3a2e",
    cardInk: "#fbf6ec",
  },
  {
    id: "memoria",
    number: "02",
    title: "Memoria viva",
    subtitle: "Estimulación cognitiva para adultos mayores",
    audience: "Adultos mayores",
    description:
      "Ejercicios breves y variados para entrenar atención, memoria, lenguaje y funciones ejecutivas, con una guía para acompañar sin corregir de más.",
    bullets: [
      "Actividades organizadas por nivel",
      "Consignas claras para acompañar",
      "Registro simple de avances",
    ],
    tint: "#ece7ff",
    accent: "#a8bfa5",
    cardInk: "#1e3a2e",
  },
  {
    id: "limites",
    number: "03",
    title: "Límites que cuidan",
    subtitle: "Herramientas para una crianza firme y amorosa",
    audience: "Familias",
    description:
      "Qué hacer antes, durante y después de un berrinche; cómo poner límites claros sin castigos y reparar cuando algo sale mal.",
    bullets: [
      "Frases y recursos para el momento",
      "Plan de límites según la edad",
      "Acuerdos familiares para sostener",
    ],
    tint: "#ffe7da",
    accent: "#e8b9a9",
    cardInk: "#1e3a2e",
  },
  {
    id: "aula",
    number: "04",
    title: "Aula con apoyos",
    subtitle: "Adaptaciones simples para estudiantes neurodivergentes",
    audience: "Docentes",
    description:
      "Un kit para mirar el aula y ajustar lo necesario: consignas, tiempos, espacios y materiales, sin sumar trabajo infinito.",
    bullets: [
      "Checklist de adaptaciones",
      "Pictogramas y organizadores",
      "Plan de apoyo en una página",
    ],
    tint: "#e3f0df",
    accent: "#c9a24a",
    cardInk: "#1e3a2e",
  },
];

export const faqs = [
  {
    q: "¿Qué recibo cuando compro?",
    a: "Un cuadernillo en PDF para descargar y usar en tu casa, consultorio o aula. No es un curso ni una suscripción: es un material para tener y volver a usar.",
  },
  {
    q: "¿Cómo pago?",
    a: "Coordinamos por WhatsApp. Te paso el valor actualizado y las opciones de pago disponibles en ese momento.",
  },
  {
    q: "¿Puedo imprimirlo?",
    a: "Sí. Los cuadernillos están pensados para imprimir y trabajar en papel, aunque también podés usarlos en pantalla.",
  },
  {
    q: "¿Puedo compartirlo con mi equipo?",
    a: "El material es para uso personal o profesional con tus pacientes o estudiantes. Si querés compartirlo con un equipo o una institución, escribime y lo vemos.",
  },
  {
    q: "¿Atendés consultas?",
    a: "Sí. Las consultas y los talleres se coordinan por WhatsApp. La atención presencial es en Resistencia, Chaco.",
  },
  {
    q: "¿Hacés materiales a medida?",
    a: "Sí. Si necesitás un cuadernillo para un grupo, una escuela o una necesidad puntual, escribime y armamos una propuesta.",
  },
];
