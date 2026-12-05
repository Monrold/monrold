// Textos de las mini landings de padrinos (/susanayluis/padrinos/<slug>/)
export type Icono = "anillos" | "copas" | "mariachi";
export interface Padrino {
  slug: string;
  cargo: string;
  nombres: string;
  icono: Icono;
  saludo: string;
  mensaje: string[];
  firma: string;
}

export const padrinos: Padrino[] = [
  {
    slug: "anillos",
    cargo: "Padrinos de Anillos",
    nombres: "Carlos & Angie",
    icono: "anillos",
    saludo: "Carlos y Angie:",
    mensaje: [
      "Carlos, eres mi hermano mayor, el que siempre ha ido un paso adelante y me ha enseñado con el ejemplo. Que seas tú quien nos entregue los anillos tiene muchísimo sentido para mí.",
      "Angie, gracias por tu cariño de siempre y por sumarte a este momento tan importante con nosotros.",
      "Los anillos son lo que vamos a llevar todos los días para recordar lo que nos prometimos. Nos hace muy felices saber que van a llegar de sus manos.",
    ],
    firma: "Con todo nuestro cariño,",
  },
  {
    slug: "brindis",
    cargo: "Padrinos del Brindis",
    nombres: "Mario & Lupita",
    icono: "copas",
    saludo: "Mario y Lupita:",
    mensaje: [
      "Mario, hermano, desde siempre has estado ahí para cuidarme, aconsejarme y también para echar relajo. No se nos ocurrió nadie mejor para este cargo.",
      "Lupita, gracias por echarnos la mano y por todo el cariño que nos dan.",
      "Les tocó la misión más importante de la noche: que nadie se quede con la copa vacía. Pero más que por eso, gracias por estar con nosotros. Cuando levantemos la copa, una va a ser por ustedes. ¡Salud!",
    ],
    firma: "Con todo nuestro cariño,",
  },
  {
    slug: "mariachi",
    cargo: "Madrina de Mariachi",
    nombres: "Lidia Roldán",
    icono: "mariachi",
    saludo: "Mamá:",
    mensaje: [
      "Desde que tengo memoria has estado en cada momento importante de mi vida, en los buenos y en los difíciles. Me enseñaste a querer bonito, a trabajar duro y a no rendirme nunca.",
      "Tú le pusiste música a toda mi vida, y ahora también se la vas a poner a mi boda. Eso hace que este día sea todavía más nuestro.",
      "Cuando suene la primera canción voy a estar pensando en ti y en todo lo que te debo. Te amo, mamá. Gracias por todo.",
    ],
    firma: "Con todo nuestro amor,",
  },
];

