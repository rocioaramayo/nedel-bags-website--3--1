export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  badge: string
  category: string
  features?: string[]
  specifications?: {
    dimensions?: string
    weight?: string
    material?: string
    capacity?: string
  }
  colors?: string[]
  inStock?: boolean
  gallery?: { src: string; label?: string }[]
}

export const products: Product[] = [
  {
    id: "mochila-nedel",
    name: "Mochila Nedel",
    description:
      "Diseñada para acompañarte en la rutina universitaria o laboral, la Mochila Nedel combina practicidad, seguridad y diseño moderno. Ideal para quienes pasan muchas horas fuera de casa y buscan mantener todo organizado, protegido y con estilo.",
    price: 85000,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagen%20de%20WhatsApp%202025-10-26%20a%20las%2018.00.46_8f4d9c5d-0PVNOlMCfzzJoR3P8zFbJEcALA1mZI.jpg",
    badge: "Más Vendida",
    category: "mochila",
    inStock: true,
    colors: ["Negro", "Gris Oscuro"],
    specifications: {
      dimensions: "45cm x 30cm x 18cm",
      weight: "850g",
      material: "Poliéster reciclado impermeable",
      capacity: "25 litros",
    },
    features: [
      "🎒 Bolsillos antirrobo: Compartimentos ocultos internos y externos para mayor seguridad.",
      "💧 Espacio para botella: Mantén tu hidratación siempre a mano sin ocupar espacio interno.",
      "🍱 Compartimento térmico inferior: Lonchera impermeable que mantiene la temperatura de tus alimentos (frío o calor).",
      "🔄 Lonchera desmontable: Usala con o sin el compartimento inferior según tu día.",
      '💻 Espacio para notebook: Bolsillo reforzado para laptops hasta 15".',
      "☔ Material impermeable: Protege tus objetos de la lluvia o salpicaduras.",
      "🧩 Organización interna: Varios compartimentos para separar dispositivos, papeles y accesorios.",
      "🌱 Materiales reutilizables: Fabricada con retazos sostenibles que reducen el impacto ambiental.",
      "⚙ Diseño liviano y ergonómico: Comodidad asegurada durante todo el día.",
    ],
    gallery: [
      { src: "/imgmochila%20adentro1.jpg", label: "Interior" },
      { src: "/imgmochila%20adentro2.jpg", label: "Interior con flash" },
    ],
  },
  {
    id: "cartera-nedel",
    name: "Cartera Nedel",
    description:
      "La Cartera Nedel combina elegancia y funcionalidad en un diseño compacto y versátil. Ideal para estudiantes y jóvenes profesionales que buscan estilo sin renunciar a la practicidad.",
    price: 82500,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-MrgALxtG2ViGDX0f5bieHT8SGIvlyw.png",
    badge: "Nuevo",
    category: "cartera",
    inStock: true,
    colors: ["Negro"],
    specifications: {
      dimensions: "35cm x 28cm x 12cm",
      weight: "650g",
      material: "Cuero sintético premium impermeable",
      capacity: "15 litros",
    },
    features: [
      "🔒 Bolsillos antirrobo: Ocultos y seguros, pensados para objetos personales de valor.",
      "🍱 Compartimento térmico inferior: Lonchera integrada impermeable, perfecta para llevar snacks o comidas.",
      "🔄 Lonchera desmontable: Extraíble para convertir la cartera en un bolso liviano y más amplio.",
      "💧 Espacio para botella: Compartimento lateral oculto para mantenerte hidratada todo el día.",
      "💻 Bolsillo interno reforzado: Ideal para tablets o notebooks pequeñas.",
      "☔ Material impermeable: Protege tus pertenencias en días de lluvia.",
      "🧵 Diseño liviano y moderno: Estilo profesional y juvenil, adaptable a cualquier look.",
      "🌿 Materiales sostenibles: Elaborada con textiles reutilizados y empaque ecológico.",
    ],
    gallery: [
      { src: "/imgbolsoadetro1.jpg", label: "Interior" },
      { src: "/imgbolsoadetro2.jpg", label: "Interior detalle" },
    ],
  },
  {
    id: "tote-nedel",
    name: "Tote Bag Nedel",
    description:
      "El Tote Bag Nedel es perfecto para quienes buscan un bolso espacioso y versátil. Ideal para llevar todo lo que necesitas en tu día a día, desde la universidad hasta el trabajo.",
    price: 78000,
    image: "/black-tote-bag-with-gold-nedel-bags-logo-patch.jpg",
    badge: "Eco-Friendly",
    category: "tote",
    inStock: true,
    colors: ["Negro", "Beige"],
    specifications: {
      dimensions: "40cm x 35cm x 15cm",
      weight: "550g",
      material: "Lona reciclada resistente",
      capacity: "20 litros",
    },
    features: [
      "🛍️ Diseño espacioso: Capacidad amplia para libros, laptop y más.",
      "🔒 Bolsillo antirrobo: Compartimento oculto con cierre para objetos de valor.",
      "💧 Espacio para botella: Mantén tu hidratación siempre a mano.",
      "💻 Compartimento acolchado: Protección para laptop hasta 15 pulgadas.",
      "☔ Material resistente al agua: Protege tus pertenencias de la lluvia.",
      "🧵 Asas reforzadas: Diseñadas para soportar peso sin deformarse.",
      "🌱 Materiales sostenibles: Fabricado con textiles reciclados.",
      "⚙ Diseño minimalista: Estilo versátil que combina con cualquier outfit.",
    ],
  },
  {
    id: "mochila-ejecutiva-nedel",
    name: "Mochila Ejecutiva Nedel",
    description:
      "La Mochila Ejecutiva Nedel está diseñada para profesionales que buscan un equilibrio perfecto entre elegancia y funcionalidad. Con un diseño sofisticado y compartimentos inteligentes, es ideal para reuniones de negocios y viajes de trabajo.",
    price: 92000,
    image: "/elegant-black-executive-backpack-with-gold-nedel-bags-logo-patch.jpg",
    badge: "Premium",
    category: "mochila",
    inStock: true,
    colors: ["Negro", "Marrón Oscuro"],
    specifications: {
      dimensions: "48cm x 32cm x 20cm",
      weight: "950g",
      material: "Cuero sintético premium con detalles metálicos",
      capacity: "28 litros",
    },
    features: [
      "💼 Diseño ejecutivo: Estética profesional con acabados premium.",
      "💻 Compartimento acolchado para laptop: Protección para equipos hasta 17 pulgadas.",
      "🔒 Sistema antirrobo avanzado: Cierres ocultos y bolsillos con tecnología RFID.",
      "🍱 Compartimento térmico desmontable: Lonchera premium para alimentos.",
      "🔌 Puerto USB integrado: Carga tus dispositivos mientras te desplazas.",
      "✈️ Compatible con trolley: Correa trasera para enganchar en maletas de viaje.",
      "☔ Impermeable total: Protección completa contra lluvia intensa.",
      "🌱 Materiales sostenibles: Fabricada con materiales reciclados de alta calidad.",
      "⚙ Ergonomía superior: Espalda acolchada con sistema de ventilación.",
    ],
  },
  {
    id: "bandolera-nedel",
    name: "Bandolera Nedel",
    description:
      "La Bandolera Nedel es perfecta para quienes prefieren viajar ligero sin sacrificar organización. Compacta, moderna y con compartimentos estratégicos, es ideal para salidas rápidas, campus universitario o uso diario urbano.",
    price: 68000,
    image: "/modern-black-crossbody-sling-bag-with-gold-nedel-bags-logo-patch.jpg",
    badge: "Compacta",
    category: "bandolera",
    inStock: true,
    colors: ["Negro", "Gris", "Verde Militar"],
    specifications: {
      dimensions: "30cm x 20cm x 10cm",
      weight: "380g",
      material: "Nylon balístico resistente",
      capacity: "8 litros",
    },
    features: [
      "🎒 Diseño cruzado: Uso cómodo en pecho o espalda.",
      "📱 Bolsillo de acceso rápido: Para celular y llaves.",
      "🔒 Compartimento antirrobo: Bolsillo oculto contra el cuerpo.",
      "💧 Porta botella lateral: Espacio para botella pequeña o termo.",
      "💻 Espacio para tablet: Compartimento acolchado para tablets hasta 10 pulgadas.",
      "☔ Material repelente al agua: Protección contra salpicaduras.",
      "🧩 Organización inteligente: Múltiples bolsillos internos.",
      "🌱 Eco-friendly: Fabricada con materiales reciclados.",
      "⚙ Ultra liviana: Perfecta para llevar lo esencial sin peso extra.",
    ],
  },
  {
    id: "mochila-deportiva-nedel",
    name: "Mochila Deportiva Nedel",
    description:
      "La Mochila Deportiva Nedel combina funcionalidad atlética con el estilo característico de la marca. Diseñada para estudiantes activos que van del gimnasio a la universidad, con compartimentos especializados para ropa deportiva y equipamiento.",
    price: 79500,
    image: "/sporty-black-backpack-with-gold-nedel-bags-logo-patch.jpg",
    badge: "Deportiva",
    category: "mochila",
    inStock: true,
    colors: ["Negro", "Negro/Gris", "Negro/Azul"],
    specifications: {
      dimensions: "50cm x 30cm x 22cm",
      weight: "780g",
      material: "Poliéster técnico transpirable",
      capacity: "30 litros",
    },
    features: [
      "🏃 Compartimento para zapatillas: Espacio ventilado separado para calzado deportivo.",
      "💧 Porta botella externo: Fácil acceso a hidratación durante actividades.",
      "🍱 Compartimento térmico: Lonchera para comidas pre y post entrenamiento.",
      "💻 Bolsillo para laptop: Protección para equipos hasta 15 pulgadas.",
      "🔒 Bolsillos antirrobo: Seguridad para objetos de valor.",
      "☔ Material impermeable: Resistente al sudor y lluvia.",
      "🧩 Organización deportiva: Compartimentos para toalla, ropa y accesorios.",
      "🌱 Materiales reciclados: Compromiso con el medio ambiente.",
      "⚙ Diseño ergonómico: Espalda ventilada y correas ajustables acolchadas.",
    ],
  },
]
