import decoracion from "@/assets/photos/decoracion.jpg";
import candyBar from "@/assets/photos/candy-bar.jpg";
import foodTruck from "@/assets/photos/food-truck.jpg";
import helados from "@/assets/photos/helados.jpg";
import crepes from "@/assets/photos/crepes.jpg";
import catering from "@/assets/photos/catering.jpg";
import boda from "@/assets/photos/boda.jpg";
import viaje from "@/assets/photos/viaje.jpg";
import safari from "@/assets/photos/safari.jpg";
import crucero from "@/assets/photos/crucero.jpg";
import heroGeneral from "@/assets/photos/hero-general.jpg";
import heroViajes from "@/assets/photos/hero-viajes.jpg";
import lunaDeMiel from "@/assets/photos/luna-de-miel.jpg";
import hotelDestino from "@/assets/photos/hotel-destino.jpg";
import espacioEvento from "@/assets/photos/espacio-evento.jpg";
import palomitas from "@/assets/photos/palomitas.jpg";
import miniBurgers from "@/assets/photos/mini-burgers.jpg";
import limonada from "@/assets/photos/limonada.jpg";

export const photos = {
  decoracion,
  candyBar,
  foodTruck,
  helados,
  crepes,
  catering,
  boda,
  viaje,
  safari,
  crucero,
  heroGeneral,
  heroViajes,
  lunaDeMiel,
  hotelDestino,
  espacioEvento,
  palomitas,
  miniBurgers,
  limonada,
};

export type Servicio = {
  slug: string;
  nombre: string;
  descripcion: string;
  imagen?: string;
  alt?: string;
};

export const servicios: Servicio[] = [
  {
    slug: "organizacion",
    nombre: "Organización y Wedding Planner",
    descripcion:
      "Nos encargamos de la organización integral de tu celebración o únicamente de aquellas necesidades específicas que quieras delegar en nosotros.",
    imagen: boda,
    alt: "Pareja de novios en un patio andaluz durante su boda",
  },
  {
    slug: "espacios-decoracion",
    nombre: "Espacios y decoración",
    descripcion:
      "Diseño y creación de espacios adaptados al estilo de cada cliente, cuidando cada detalle de la ambientación.",
    imagen: decoracion,
    alt: "Centro de mesa con flores en tonos terracota y cristalería ámbar",
  },
  {
    slug: "mobiliario",
    nombre: "Mobiliario",
    descripcion:
      "Mobiliario para interiores y exteriores, combinado con flores, velas, colores y texturas para crear ambientes con carácter.",
    imagen: espacioEvento,
    alt: "Espacio de evento al aire libre con mobiliario de madera y ratán",
  },
  {
    slug: "catering",
    nombre: "Catering",
    descripcion:
      "Servicio de catering adaptado al formato y al estilo de tu celebración.",
    imagen: catering,
    alt: "Copas de cava y canapés en una mesa de catering al atardecer",
  },
  {
    slug: "candy-bar",
    nombre: "Candy Bar",
    descripcion:
      "Candy bars personalizados con dulces, chuches, repostería y decoración a juego con el evento.",
    imagen: candyBar,
    alt: "Mesa de candy bar con tarros de cristal, dulces y flores secas",
  },
  {
    slug: "limonada",
    nombre: "Limonada",
    descripcion:
      "Servicio de limonada, agua mineral y cava, adaptable al formato y al momento del evento.",
    imagen: limonada,
    alt: "Dispensadores de limonada casera con limón y menta en un evento",
  },
  {
    slug: "carrito-helados",
    nombre: "Carrito de helados",
    descripcion:
      "Carrito, personal, helado, barquillos, tarrinas y toppings para endulzar la celebración.",
    imagen: helados,
    alt: "Carrito vintage de helados en una celebración al aire libre",
  },
  {
    slug: "carrito-crepes",
    nombre: "Carrito de crepes",
    descripcion:
      "Crepes hechos al momento delante de los invitados, con opción dulce y salada.",
    imagen: crepes,
    alt: "Estación de crepes preparados al momento en un evento",
  },
  {
    slug: "mini-burgers",
    nombre: "Mini burgers y perritos",
    descripcion:
      "Servicio de recena durante la celebración con mini hamburguesas y perritos.",
    imagen: miniBurgers,
    alt: "Tabla con mini hamburguesas y perritos servidos como recena",
  },
  {
    slug: "palomitas",
    nombre: "Palomitas y algodón de azúcar",
    descripcion:
      "Servicio con estética vintage que aporta un punto divertido y nostálgico a la fiesta.",
    imagen: palomitas,
    alt: "Carrito vintage de palomitas y algodón de azúcar en una celebración",
  },
  {
    slug: "food-truck",
    nombre: "Caravana Food Truck",
    descripcion:
      "Caravana personalizable que puede acoger diferentes servicios según lo que imagines.",
    imagen: foodTruck,
    alt: "Caravana food truck vintage en color crema durante un evento al atardecer",
  },
  {
    slug: "sonido",
    nombre: "Sonido",
    descripcion: "Servicio de sonido adaptado al espacio y al tipo de celebración.",
  },
];

const destacadosSlugs = [
  "organizacion",
  "espacios-decoracion",
  "mobiliario",
  "candy-bar",
  "carrito-helados",
  "food-truck",
];

export const destacados: Servicio[] = servicios.filter((s) =>
  destacadosSlugs.includes(s.slug),
);

export const viajes = [
  {
    nombre: "Lunas de miel",
    descripcion: "El viaje de novios, diseñado a partir de lo que imagináis.",
    imagen: lunaDeMiel,
    alt: "Terraza de una suite con piscina privada frente al mar al atardecer",
  },
  {
    nombre: "Islas y destinos exóticos",
    descripcion: "Destinos lejanos para desconectar y cambiar de escenario.",
    imagen: viaje,
    alt: "Cabañas sobre el agua en una isla tropical al atardecer",
  },
  {
    nombre: "Safaris",
    descripcion: "Naturaleza y aventura en un viaje diferente.",
    imagen: safari,
    alt: "Vehículo de safari en la sabana al atardecer",
  },
  {
    nombre: "Cruceros",
    descripcion: "Varios destinos en un mismo viaje, sin preocuparte de nada.",
    imagen: crucero,
    alt: "Cubierta de un crucero al atardecer sobre el mar",
  },
  {
    nombre: "Viajes personalizados",
    descripcion:
      "Nos cuentas qué imaginas y diseñamos el viaje completo a vuestra medida.",
    imagen: hotelDestino,
    alt: "Patio de un hotel boutique con sombras de palmeras sobre un muro ocre",
  },
];

export const contacto = {
  eventos: {
    titulo: "GRANADAte Eventos",
    telefonos: ["958 19 08 18", "653 24 55 43"],
    email: "eventos@granadate.com",
  },
  viajes: {
    titulo: "GRANADAte Viajes",
    telefonos: ["958 19 08 18", "648 63 15 56"],
    email: "granadate@granadate.com",
  },
  direccion: "C/ Real de Pinos Puente 103, Local B, 18240 Pinos Puente, Granada",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=C%2F+Real+de+Pinos+Puente+103%2C+18240+Pinos+Puente%2C+Granada",
  mapEmbed:
    "https://www.google.com/maps?q=C%2F%20Real%20de%20Pinos%20Puente%20103%2C%2018240%20Pinos%20Puente%2C%20Granada&output=embed",
  whatsapp: "https://wa.me/34653245543",
  instagram: "https://www.instagram.com/granadate",
  instagramViajes: "https://www.instagram.com/granadateviajes",
  instagramEventos: "https://www.instagram.com/granadateeventos",
  facebook: "https://www.facebook.com/granadate",
};

export const redes = [
  { handle: "@granadate", url: "https://www.instagram.com/granadate" },
  { handle: "@granadateeventos", url: "https://www.instagram.com/granadateeventos" },
  { handle: "@granadateviajes", url: "https://www.instagram.com/granadateviajes" },
  { handle: "@granadatefoodtruck", url: "https://www.instagram.com/granadatefoodtruck" },
  {
    handle: "@carritodeheladosgranada",
    url: "https://www.instagram.com/carritodeheladosgranada",
  },
  {
    handle: "@granadamesasdulces",
    url: "https://www.instagram.com/granadamesasdulces",
  },
];

export const proceso = [
  "Nos cuentas tu idea",
  "Escuchamos lo que necesitas",
  "Diseñamos una propuesta a medida",
  "Nos encargamos de los detalles",
  "Tú solo disfrutas",
];