// Catálogo local de artículos católicos.
// Cada producto usa un emoji sobre un fondo de color (campo "tono") como ilustración.
const products = [
  {
    id: 1,
    nombre: 'Rosario de madera de olivo',
    precio: 14500,
    categoria: 'Rosarios',
    descripcion:
      'Rosario tradicional de cinco decenas con cuentas de madera de olivo y crucifijo de metal. Ideal para la oración diaria o para regalar en una primera comunión.',
    emoji: '📿',
    tono: '#F6EDD2',
  },
  {
    id: 2,
    nombre: 'Rosario de cristal azul',
    precio: 28900,
    categoria: 'Rosarios',
    descripcion:
      'Cuentas de cristal azul con engarces plateados y medalla de la Virgen. Se entrega en una cajita de regalo.',
    emoji: '📿',
    tono: '#E8EEF7',
  },
  {
    id: 3,
    nombre: 'Biblia de Jerusalén',
    precio: 52000,
    categoria: 'Biblias y libros',
    descripcion:
      'Edición de estudio en tapa dura con introducciones, notas y mapas. Una compañera para toda la vida de lectura y meditación.',
    emoji: '📖',
    tono: '#F3E3E6',
  },
  {
    id: 4,
    nombre: 'Nuevo Testamento y Salmos',
    precio: 18500,
    categoria: 'Biblias y libros',
    descripcion:
      'Edición de bolsillo con tapa flexible. Perfecta para llevar a Misa, al viaje o a la oración en cualquier lugar.',
    emoji: '📖',
    tono: '#E6F0E4',
  },
  {
    id: 5,
    nombre: 'Catecismo de la Iglesia Católica',
    precio: 24900,
    categoria: 'Biblias y libros',
    descripcion:
      'La exposición completa de la fe de la Iglesia, ordenada en credo, sacramentos, vida moral y oración.',
    emoji: '📚',
    tono: '#EFE6F5',
  },
  {
    id: 6,
    nombre: 'Crucifijo de pared 30 cm',
    precio: 21900,
    categoria: 'Imágenes',
    descripcion:
      'Cruz de madera oscura con Cristo de resina acabado en dorado. Para presidir el hogar, el dormitorio o el comedor.',
    emoji: '✝️',
    tono: '#F3EAD7',
  },
  {
    id: 7,
    nombre: 'Virgen de Luján',
    precio: 38500,
    categoria: 'Imágenes',
    descripcion:
      'Imagen de la Patrona de la Argentina, 25 cm, pintada a mano con manto celeste y blanco.',
    emoji: '🌹',
    tono: '#E8EEF7',
  },
  {
    id: 8,
    nombre: 'Sagrado Corazón de Jesús',
    precio: 36000,
    categoria: 'Imágenes',
    descripcion:
      'Imagen de yeso de 25 cm con detalles dorados. Un clásico para la entronización del Sagrado Corazón en el hogar.',
    emoji: '❤️',
    tono: '#F3E3E6',
  },
  {
    id: 9,
    nombre: 'Velas de altar (pack x3)',
    precio: 9800,
    categoria: 'Velas',
    descripcion:
      'Tres velas blancas de cera, de combustión lenta y llama pareja. Para el altar, la oración en familia o las celebraciones.',
    emoji: '🕯️',
    tono: '#F6EDD2',
  },
  {
    id: 10,
    nombre: 'Vela de Pascua decorada',
    precio: 12400,
    categoria: 'Velas',
    descripcion:
      'Vela con cruz, alfa y omega en relieve dorado. Un símbolo de la luz de Cristo resucitado.',
    emoji: '🕊️',
    tono: '#FBF0DA',
  },
  {
    id: 11,
    nombre: 'Medalla Milagrosa de plata',
    precio: 16700,
    categoria: 'Medallas',
    descripcion:
      'Medalla de plata con la imagen de la Virgen de la Medalla Milagrosa. Incluye cadena de 50 cm.',
    emoji: '⭐',
    tono: '#E8EEF7',
  },
  {
    id: 12,
    nombre: 'Escapulario del Carmen',
    precio: 7900,
    categoria: 'Medallas',
    descripcion:
      'Escapulario de lana marrón con imágenes de la Virgen del Carmen, cosido a mano.',
    emoji: '🤎',
    tono: '#F1E6DC',
  },
];

export { products };