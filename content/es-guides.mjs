// Spanish guides (es), added 2026-12-21. Spanish-language store traffic is strongest for color-type
// queries, so these pages target "tipos de color", "colorimetría", "qué colores me quedan bien",
// "subtono de piel" and "estilista con IA", plus the two capsule-wardrobe budget guides.
// Each page lists its English counterpart in `en` for hreflang; pages without one have en: null.
// Styling guidance is editorial. Style BFF facts come only from its Spanish Google Play listing
// (hl=es, opened 2026-12-21): estilista personal con IA, ideas de atuendos diarias en tu propia foto,
// análisis de color estacional (las 12 estaciones) y tipo de cuerpo gratuitos con una selfie y un
// cuestionario de cinco preguntas, prueba virtual desde Instagram, Pinterest y tiendas, armario digital,
// "Completa tu armario", y Style BFF Plus para atuendos diarios, prueba ilimitada y el armario completo.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const PLAY_ES = ['Style BFF en Google Play', 'https://play.google.com/store/apps/details?id=com.bingetry.vitualtryon&hl=es'];
const APP = ['Style BFF en la App Store', 'https://apps.apple.com/us/app/id6767003047'];
const ES = slug => '/es/blog/' + slug + '/';

export const esPublished = '2026-12-21';

// Strings used by the page chrome when lang is es.
export const esChrome = [
  ['Common questions', 'Preguntas frecuentes'],
  ['>Sources<', '>Fuentes<'],
  ['>Related guides<', '>Guías relacionadas<'],
  ['>Share<', '>Compartir<'],
  ['aria-label="Share this story"', 'aria-label="Compartir esta guía"'],
  [' min read', ' min de lectura'],
  ['See it on you before you wear it', 'Velo en ti antes de ponértelo'],
  ['Style BFF builds outfits from your own closet and shows them on your photo. Free Style Profile on iOS and Android.', 'Style BFF crea atuendos con la ropa que ya tienes y te los muestra en tu foto. Perfil de estilo gratis en iOS y Android.'],
  ['>Style notes<', '>Notas de estilo<'],
  ['>Style tools<', '>Herramientas de estilo<'],
  ['Written by ', 'Escrito por '],
  ['Co-founder of Style BFF, built in Bangalore. Writes about color, proportion and getting dressed from the clothes you already own.', 'Cofundadora de Style BFF, creada en Bangalore. Escribe sobre color, proporciones y cómo vestirte con la ropa que ya tienes.'],
  ['>Editorial standards<', '>Normas editoriales<'],
  ['More from <span class="md-pub">Style BFF</span>', 'Más de <span class="md-pub">Style BFF</span>'],
  ['>See all stories<', '>Ver todas las guías<'],
  ['>Updated ', '>Actualizado ']
];

export const guidesEs = [
  {
    slug: 'tipos-de-color',
    en: '/blog/color-types/',
    questions: ['Q591', 'Q592'],
    title: 'Tipos de color: las 12 estaciones',
    h1: 'Tipos de color: las 12 estaciones y cómo saber cuál eres',
    keyword: 'tipos de color',
    kicker: 'Colorimetría',
    answer: 'Tu tipo de color es tu grupo en la colorimetría: una de cuatro estaciones (primavera, verano, otoño e invierno) dividida en 12 tipos según el subtono, la profundidad y la intensidad. Cálido y vivo es primavera, frío y suave es verano, cálido y apagado es otoño, frío y de alto contraste es invierno. Tu tipo indica qué colores iluminan tu piel.',
    sections: [
      ['Los 12 tipos de color de un vistazo', '__TABLE__'],
      ['Las tres preguntas que definen tu tipo de color', ['<b>Subtono (cálido o frío):</b> ¿te favorece más el dorado o el plateado cerca de la cara? Un subtono cálido apunta a primavera u otoño; uno frío, a verano o invierno.', '<b>Profundidad (claro u oscuro):</b> lo claros u oscuros que son, en conjunto, tu pelo, tu piel y tus ojos.', '<b>Intensidad (vivo o suave):</b> ¿los colores intensos te hacen brillar o te apagan, mientras los tonos empolvados te sientan mejor?', 'La característica que más pesa da nombre a tu tipo: Otoño Profundo es sobre todo oscuro y cálido; Verano Suave, sobre todo suave y frío.']],
      ['Cómo descubrir tu tipo de color en casa', ['Ponte junto a una ventana con luz natural, sin maquillaje y con el pelo recogido.', 'Acerca a tu cara algo dorado y después algo plateado. Fíjate en cuál suaviza las sombras y las ojeras.', 'Compara un color vivo con su versión empolvada, por ejemplo fucsia frente a rosa palo.', 'Compara un tono pastel con uno oscuro del mismo color para medir tu profundidad.', 'Haz el ' + a('/quiz/', 'test de color gratis') + ' (en inglés) como punto de partida.']],
      ['¿Es fiable un test de colorimetría online?', 'Un test o una selfie es un buen punto de partida, pero la luz, el procesado de la cámara, el maquillaje y el tinte pueden mover el resultado un tipo entero. El método más fiable es el draping: una asesora coloca telas de colores bajo tu cara con luz neutra. Usa el resultado de cualquier test y confírmalo probando dos o tres de sus colores con luz de día.'],
      ['Colorimetría, estaciones o tipos de color: es lo mismo', 'Verás el mismo sistema con distintos nombres: colorimetría, análisis de color estacional, estaciones de color o tipos de color. Algunos sistemas usan 4 tipos, el más popular hoy usa 12 y otros usan 16. La lógica es siempre la misma: subtono, profundidad e intensidad deciden tu paleta.'],
      ['Qué hacer con tu tipo de color', ['Lleva tus mejores colores cerca de la cara: blusas, bufandas, cuellos y pendientes.', 'Usa los neutros de tu paleta para las prendas grandes: abrigos, trajes y pantalones.', 'Repite un color de acento en el conjunto para que parezca intencionado.', 'Guarda tu paleta en el móvil y llévala de compras.', a(ES('colorimetria-que-colores-me-quedan-bien'), 'Qué colores te quedan bien según tu estación') + '.']],
      ['Descubre tu tipo de color con Style BFF', 'Style BFF hace un análisis de color estacional con las 12 estaciones a partir de una selfie y un cuestionario de cinco preguntas, gratis, y basa cada idea de atuendo en tu paleta. La app está disponible en español en Google Play.']
    ],
    tableInSection: table(['Tipo de color', 'Subtono', 'Rasgo principal', 'Colores que favorecen (ejemplos)'], [
      ['Primavera Brillante', 'Cálido', 'Vivo, alto contraste', 'Rojo amapola, coral, turquesa intenso'],
      ['Primavera Cálida', 'Cálido', 'Dorado, fresco', 'Naranja cálido, amarillo dorado, turquesa'],
      ['Primavera Clara', 'Cálido', 'Claro, delicado', 'Melocotón, menta, amarillo mantequilla'],
      ['Verano Claro', 'Frío', 'Claro, bajo contraste', 'Azul cielo, lavanda, rosa'],
      ['Verano Frío', 'Frío', 'Azulado, suave', 'Azul aciano, frambuesa, azul pizarra'],
      ['Verano Suave', 'Frío', 'Empolvado, difuminado', 'Rosa palo, verde salvia, gris azulado'],
      ['Otoño Suave', 'Cálido', 'Apagado, terroso', 'Oliva suave, arena, verde azulado apagado'],
      ['Otoño Cálido', 'Cálido', 'Rico, dorado', 'Óxido, mostaza, verde oliva'],
      ['Otoño Profundo', 'Cálido', 'Oscuro, cálido', 'Burdeos oscuro, verde bosque, cobre'],
      ['Invierno Profundo', 'Frío', 'Oscuro, alto contraste', 'Azul marino, burdeos, verde azulado oscuro'],
      ['Invierno Frío', 'Frío', 'Gélido, nítido', 'Azul rey, fucsia, esmeralda'],
      ['Invierno Brillante', 'Frío', 'Vivo, tonos joya', 'Rosa intenso, azul eléctrico, violeta']
    ]),
    faq: [
      ['¿Cuáles son los 4 tipos de color?', 'Primavera (cálido y vivo), verano (frío y suave), otoño (cálido y apagado) e invierno (frío y de alto contraste). El sistema de 12 tipos divide cada estación en tres.'],
      ['¿Cuál es el tipo de color más raro?', 'No hay datos fiables sobre lo común que es cada tipo, y las asesoras no se ponen de acuerdo. Lo importante es qué te favorece a ti.'],
      ['¿Puede cambiar mi tipo de color?', 'Tu coloración natural casi no cambia, pero un tinte, el bronceado o la edad pueden hacer que te siente mejor un tipo vecino.'],
      ['¿Tipo de color y tono de piel son lo mismo?', 'No. El tono de piel es lo clara u oscura que es; el tipo de color también tiene en cuenta el subtono, el pelo, los ojos y el contraste.']
    ],
    sources: [PLAY_ES, APP],
    related: [ES('colorimetria-que-colores-me-quedan-bien'), ES('subtono-de-piel'), ES('estilista-con-ia'), '/blog/color-types/']
  },
  {
    slug: 'colorimetria-que-colores-me-quedan-bien',
    en: '/blog/what-colors-look-good-on-me/',
    questions: ['Q593'],
    title: '¿Qué colores me quedan bien? Colorimetría',
    h1: '¿Qué colores me quedan bien? Guía de colorimetría',
    keyword: 'qué colores me quedan bien',
    kicker: 'Colorimetría',
    answer: 'Los colores que te quedan bien dependen de tu subtono, de lo claro u oscuro de tu coloración y de cuánto contraste tienes. Si tu subtono es cálido, prueba tonos dorados y terrosos; si es frío, tonos azulados y joya. Lleva tus mejores colores cerca de la cara y confírmalos siempre con luz natural.',
    sections: [
      ['Colores según tu estación', '__TABLE__'],
      ['Paso 1: descubre tu subtono', ['<b>Joyas:</b> si el dorado te ilumina, probablemente eres cálida; si es el plateado, fría; si los dos, neutra.', '<b>Blanco:</b> el blanco roto o crudo favorece a las pieles cálidas; el blanco puro, a las frías.', '<b>Venas:</b> verdosas suelen indicar subtono cálido y azuladas, frío, aunque es la prueba menos fiable.', a(ES('subtono-de-piel'), 'Guía completa del subtono de piel') + '.']],
      ['Paso 2: mide tu contraste', 'Compara tu pelo, tu piel y tus ojos. Mucho contraste (pelo oscuro y piel clara, por ejemplo) aguanta colores intensos y combinaciones blanco y negro. Poco contraste se ve mejor con tonos cercanos entre sí y colores empolvados.'],
      ['Paso 3: haz la prueba de la tela', ['Con luz de día y sin maquillaje, acerca a tu cara dos colores parecidos: un rojo anaranjado y un rojo frambuesa.', 'El color correcto suaviza ojeras y rojeces y hace que tus ojos destaquen.', 'El incorrecto marca sombras, apaga la piel o "llega antes que tú".', 'Repite con azul, verde y rosa hasta ver un patrón.']],
      ['Colores que favorecen a casi todo el mundo', ['Azul verdoso (teal) de intensidad media.', 'Rojo frambuesa, entre cálido y frío.', 'Azul marino suave en lugar de negro puro.', 'Blanco roto en lugar de blanco óptico.']],
      ['Errores comunes', ['Probar colores con luz amarilla de interior.', 'Juzgar por tu color de pelo teñido en vez del natural.', 'Copiar la paleta de una influencer con otra coloración.', 'Pensar que hay colores prohibidos: lejos de la cara, casi todo funciona.']],
      ['Pruébalo con Style BFF', 'Style BFF te da tu estación de color y tu paleta gratis con una selfie y un cuestionario de cinco preguntas, y te muestra los atuendos en tu propia foto para que veas el color en tu cara antes de comprar. ' + a(ES('tipos-de-color'), 'Los 12 tipos de color') + '.']
    ],
    tableInSection: table(['Estación', 'Te quedan bien', 'Evita cerca de la cara'], [
      ['Primavera', 'Coral, melocotón, turquesa, amarillo dorado, verde manzana', 'Negro puro, grises fríos, tonos muy apagados'],
      ['Verano', 'Azul cielo, lavanda, rosa palo, gris azulado, malva', 'Naranja, mostaza, negro puro'],
      ['Otoño', 'Mostaza, óxido, verde oliva, camel, chocolate', 'Colores gélidos, rosa chicle, plateado'],
      ['Invierno', 'Negro, blanco puro, azul rey, fucsia, esmeralda, rojo azulado', 'Beige, naranja, tonos empolvados y terrosos']
    ]),
    faq: [
      ['¿Cómo sé qué colores me favorecen?', 'Descubre tu subtono (cálido, frío o neutro), tu nivel de contraste y prueba telas cerca de tu cara con luz natural. El color correcto unifica la piel y da brillo a los ojos.'],
      ['¿Qué colores le quedan bien a la piel morena?', 'Depende del subtono, no solo del tono. Las pieles morenas cálidas suelen brillar con mostaza, cobre y verde oliva; las frías, con fucsia, azul rey y esmeralda.'],
      ['¿El negro le queda bien a todo el mundo?', 'No. El negro favorece sobre todo a las estaciones de invierno. A otras les sienta mejor un azul marino, un chocolate o un gris carbón.'],
      ['¿Existe una app para saber qué colores me quedan bien?', 'Sí. Style BFF hace un análisis de color estacional gratis con una selfie y está disponible en español en Google Play.']
    ],
    sources: [PLAY_ES, APP],
    related: [ES('tipos-de-color'), ES('subtono-de-piel'), '/blog/what-colors-look-good-on-me/']
  },
  {
    slug: 'subtono-de-piel',
    en: null,
    questions: ['Q594'],
    title: 'Subtono de piel: frío, cálido o neutro',
    h1: 'Cómo saber tu subtono de piel: frío, cálido o neutro',
    keyword: 'subtono de piel',
    kicker: 'Colorimetría',
    answer: 'Tu subtono de piel es el matiz que hay bajo la superficie: cálido (dorado o melocotón), frío (rosado o azulado) o neutro (una mezcla). Para saberlo, compara joyas doradas y plateadas cerca de la cara con luz natural: si el dorado te ilumina, eres cálida; si es el plateado, fría; si los dos, neutra. El subtono no cambia con el bronceado.',
    sections: [
      ['Las pruebas, de más a menos fiable', '__TABLE__'],
      ['Subtono frío', ['Te favorecen el plateado, el blanco puro y los colores azulados.', 'Tiendes a quemarte antes que a broncearte (no siempre).', 'Estaciones probables: verano o invierno.']],
      ['Subtono cálido', ['Te favorecen el dorado, el blanco roto y los colores terrosos.', 'Sueles broncearte con facilidad.', 'Estaciones probables: primavera u otoño.']],
      ['Subtono neutro', ['Te quedan bien tanto el dorado como el plateado.', 'Puedes llevar versiones intermedias de casi todos los colores, como el teal o el rojo frambuesa.', 'Suele corresponder a tipos "suaves" o con mezcla, como Otoño Suave o Verano Suave.']],
      ['Subtono no es lo mismo que tono de piel', 'El tono es lo clara u oscura que es tu piel y cambia con el sol. El subtono es el matiz de fondo y se mantiene. Dos personas con el mismo tono pueden tener subtonos distintos, y por eso les favorecen colores diferentes.'],
      ['Del subtono a tu paleta', 'El subtono es solo la primera de tres preguntas. Para tu paleta completa hacen falta también la profundidad y la intensidad. ' + a(ES('tipos-de-color'), 'Los 12 tipos de color') + ' lo explica, y Style BFF calcula tu estación gratis con una selfie.']
    ],
    tableInSection: table(['Prueba', 'Cómo hacerla', 'Qué indica'], [
      ['Draping', 'Telas de colores bajo la cara con luz neutra', 'La más fiable; la hace una asesora'],
      ['Dorado vs plateado', 'Joyas o telas metalizadas cerca de la cara', 'Dorado: cálido. Plateado: frío. Ambos: neutro'],
      ['Blanco puro vs blanco roto', 'Una prenda de cada junto a la cara', 'Blanco puro: frío. Blanco roto: cálido'],
      ['Color de las venas', 'Mira la muñeca con luz natural', 'Verdes: cálido. Azuladas: frío. Poco fiable']
    ]),
    faq: [
      ['¿Cómo sé si mi subtono es frío o cálido?', 'Compara dorado y plateado cerca de la cara con luz natural y sin maquillaje. El que unifica tu piel y suaviza las ojeras indica tu subtono.'],
      ['¿Puede cambiar mi subtono?', 'No. El tono cambia con el sol, pero el subtono se mantiene.'],
      ['¿Qué significa tener subtono neutro?', 'Que tienes una mezcla de matices cálidos y fríos, y te favorecen tanto el dorado como el plateado.'],
      ['¿El subtono decide mi estación de color?', 'Es la primera pista. La estación también depende de lo claro u oscuro de tu coloración y de su intensidad.']
    ],
    sources: [PLAY_ES, APP],
    related: [ES('tipos-de-color'), ES('colorimetria-que-colores-me-quedan-bien'), '/glossary/undertone/']
  },
  {
    slug: 'estilista-con-ia',
    en: '/blog/how-to-use-an-ai-stylist/',
    questions: ['Q595'],
    title: 'Estilista con IA: qué es y cómo usarlo',
    h1: 'Estilista con IA: qué es y cómo sacarle partido',
    keyword: 'estilista con ia',
    kicker: 'Estilista con IA',
    answer: 'Un estilista con IA es una app que usa tu foto, tu tipo de color, tu tipo de cuerpo y la ropa que ya tienes para proponerte atuendos completos. Para que acierte, dale una selfie con luz natural, fotos de tu ropa y tus planes reales; después pídele looks concretos y corrige lo que no te convenza.',
    sections: [
      ['Qué hace un estilista con IA', ['Analiza tu foto para estimar tu estación de color y tu tipo de cuerpo.', 'Organiza la ropa que ya tienes en un armario digital.', 'Propone atuendos completos para un día, un plan o el clima.', 'En algunas apps, como Style BFF, te muestra el atuendo en tu propia foto.']],
      ['Cómo usarlo paso a paso', ['<b>1. Crea tu perfil:</b> una selfie junto a una ventana, sin filtros, y respuestas sinceras sobre tu día a día.', '<b>2. Sube tu ropa:</b> empieza por las 20 o 30 prendas que más usas.', '<b>3. Pide algo concreto:</b> "reunión a las 9 con lluvia" funciona mejor que "un look".', '<b>4. Corrige:</b> guarda lo que te pondrías y descarta lo que no; así aprende.', '<b>5. Pruébatelo antes de comprar:</b> la prueba virtual sirve para el color y la silueta, no para la talla exacta.']],
      ['Ideas de peticiones', ['"¿Qué me pongo hoy? 18 °C, oficina y cena después."', '"Hazme una maleta cápsula de 3 días con mi ropa."', '"¿Qué blusas mías combinan con este pantalón ancho?"', '"¿Este vestido de este enlace va con mi estación de color?"']],
      ['Estilista con IA o estilista humano', 'La IA es rápida, barata y está disponible cada mañana. Una estilista humana ve el ajuste y la tela en persona y es mejor para un evento importante o un cambio de armario completo. Muchas personas combinan las dos.'],
      ['Style BFF, tu estilista personal con IA', 'Style BFF te da un perfil de estilo gratis con una selfie y un cuestionario de cinco preguntas: tu estación de color (las 12 estaciones) y tu tipo de cuerpo. Crea tu armario digital a partir de las fotos que apruebes, te propone un atuendo diario según el clima, tus planes y tu paleta, y te lo muestra en tu foto. Comparte un enlace de Instagram, Pinterest o una tienda para probarte un look. Los atuendos diarios, la prueba ilimitada y el armario completo forman parte de Style BFF Plus.']
    ],
    faq: [
      ['¿Hay algún estilista con IA gratis?', 'Muchas apps tienen una versión gratuita. En Style BFF, el perfil de estilo con tu estación de color y tu tipo de cuerpo es gratis.'],
      ['¿Puedo usar ChatGPT como estilista?', 'Puedes, pero tendrás que explicarle tu ropa, tus colores y tu cuerpo cada vez. Una app de estilista con IA los recuerda.'],
      ['¿Qué foto debo usar?', 'Una foto de frente, con luz natural, sin filtros y con el cuerpo visible.'],
      ['¿La prueba virtual es exacta?', 'Sirve para ver el color y la silueta en ti, pero no predice la talla ni cómo cae la tela. Revisa la guía de tallas antes de comprar.']
    ],
    sources: [PLAY_ES, APP],
    related: [ES('tipos-de-color'), ES('armario-capsula-con-poco-presupuesto'), '/blog/how-to-use-an-ai-stylist/']
  },
  {
    slug: 'armario-capsula-con-poco-presupuesto',
    en: '/blog/capsule-wardrobe-on-a-budget/',
    questions: ['Q596'],
    title: 'Armario cápsula con poco presupuesto',
    h1: 'Cómo crear un armario cápsula con poco presupuesto',
    keyword: 'armario cápsula barato',
    kicker: 'Armario cápsula',
    answer: 'Para crear un armario cápsula barato, empieza por tu propio armario: elige dos o tres neutros que te favorezcan, quédate con las prendas que ya combinan y compra solo las pocas piezas que las conectan. Busca esas piezas de segunda mano o en rebajas y decide por coste por uso, no por precio.',
    sections: [
      ['El armario cápsula barato en seis pasos', ['<b>Separa lo que usas:</b> todo lo que te pusiste en los últimos dos meses es la base de tu cápsula y no cuesta nada.', '<b>Elige tu paleta:</b> dos o tres neutros (azul marino, crudo, camel, gris o negro) y uno o dos colores de acento que te favorezcan. ' + a(ES('tipos-de-color'), 'Tu tipo de color') + ' te dice cuáles.', '<b>Cuenta por categorías:</b> unas 10 partes de arriba, 6 de abajo, 3 vestidos, 4 capas, 2 abrigos y 5 pares de zapatos.', '<b>Apunta los huecos:</b> una prenda que haría ponibles varias cosas que ya tienes.', '<b>Compra solo huecos:</b> primero la que más conjuntos complete.', '<b>Espera 48 horas:</b> si no se te ocurren tres conjuntos con la prenda, no la compres.']],
      ['Cómo repartir el dinero', '__TABLE__'],
      ['Dónde conseguir prendas baratas', ['Tiendas de segunda mano y apps de reventa: ideales para vaqueros, punto, blazers y abrigos.', 'Intercambios de ropa con amigas: gratis.', 'Rebajas de fin de temporada: abrigos y botas al final del invierno.', 'Arreglos: subir un bajo o ajustar una cintura suele costar menos que una prenda nueva.']],
      ['Decide por coste por uso', 'Divide el precio entre las veces que te lo pondrás. Un pantalón de 60 € que usas 80 veces cuesta 0,75 € por uso; una blusa de 15 € que usas dos veces cuesta 7,50 €. Con poco presupuesto, lo más barato es lo que más usas.'],
      ['Ve el armario completo con Style BFF', 'Style BFF crea tu armario digital con las fotos que apruebes y arma conjuntos con la ropa que ya tienes. Su función "Completa tu armario" identifica las dos o tres prendas que desbloquearían más conjuntos y te muestra cómo combinan antes de que gastes nada. ' + a(ES('armario-capsula-por-menos-de-100'), 'Armario cápsula por menos de 100') + '.']
    ],
    tableInSection: table(['Categoría', 'Parte del presupuesto', 'Por qué'], [
      ['Zapatos', '25–30 %', 'Unos zapatos neutros y cómodos van con todo y se usan a diario'],
      ['Pantalones, vaqueros, falda', '25 %', 'Dos o tres buenas partes de abajo sostienen casi todos los conjuntos'],
      ['Capa exterior (blazer, chaqueta, abrigo)', '20–25 %', 'Una buena capa mejora todo lo que lleva debajo'],
      ['Partes de arriba', '15 %', 'Son fáciles de encontrar de segunda mano'],
      ['Accesorios', '5–10 %', 'Un cinturón o un pañuelo de acento renuevan los conjuntos']
    ]),
    faq: [
      ['¿Cuánto cuesta un armario cápsula?', 'Puede costar nada si lo creas con la ropa que ya tienes. La mayoría solo necesita unas pocas prendas para conectar el resto.'],
      ['¿Cuántas prendas tiene un armario cápsula?', 'Entre 25 y 40 por temporada, zapatos incluidos.'],
      ['¿Puedo hacer un armario cápsula con mi ropa actual?', 'Sí, y es la forma más barata. Quédate con lo que usas y compra solo los huecos.'],
      ['¿Es mejor comprar calidad o barato?', 'Decide por coste por uso: una prenda más cara que usas 100 veces puede salir más barata que una que usas cinco.']
    ],
    sources: [PLAY_ES, APP],
    related: [ES('armario-capsula-por-menos-de-100'), ES('tipos-de-color'), '/blog/capsule-wardrobe-on-a-budget/']
  },
  {
    slug: 'armario-capsula-por-menos-de-100',
    en: '/blog/capsule-wardrobe-under-100/',
    questions: ['Q597'],
    title: 'Armario cápsula por menos de 100',
    h1: 'Cómo crear un armario cápsula por menos de 100',
    keyword: 'armario cápsula por menos de 100',
    kicker: 'Armario cápsula',
    answer: 'Puedes crear un armario cápsula por menos de 100 € o 100 dólares si partes de la ropa que ya tienes y gastas solo en los huecos. Elige dos neutros que te favorezcan, quédate con 20 o 30 prendas que combinen y compra cuatro o cinco piezas de conexión de segunda mano o en rebajas, de unos 15 a 30 cada una.',
    sections: [
      ['El plan de 100', ['<b>Día 1, gratis:</b> saca todo lo que usas, elige dos neutros y un color de acento y separa 20 o 30 prendas en esos colores.', '<b>Día 2, gratis:</b> arma conjuntos con esa selección y apunta cada vez que falte una prenda.', '<b>Día 3, la lista:</b> las prendas que más se repiten son tus huecos. Ordénalas por cuántos conjuntos completan.', '<b>Semana 1, compra:</b> las cuatro o cinco primeras, de segunda mano o en rebajas, sumando el total.', '<b>Semana 2, prueba:</b> vive con la cápsula 14 días antes de comprar nada más.']],
      ['Ejemplo: qué puedes comprar con 100', '__TABLE__'],
      ['Ejemplo de cápsula (unas 25 prendas)', ['<b>Arriba (8):</b> 3 camisetas lisas, 2 camisas o blusas, 2 jerséis, 1 top más arreglado.', '<b>Abajo (4):</b> vaqueros oscuros, pantalón neutro, 1 falda o segundo pantalón, 1 informal.', '<b>Vestidos (2):</b> uno sencillo de día y otro que se pueda arreglar.', '<b>Capas (3):</b> 1 blazer o chaqueta, 1 cárdigan, 1 abrigo.', '<b>Zapatos (4):</b> zapatillas blancas o neutras, 1 plano o mocasín, 1 bota, 1 par más arreglado.', '<b>Accesorios (4):</b> cinturón, bolso diario, pañuelo de tu color de acento, joyas sencillas.']],
      ['Reglas para no pasarte', ['Compra solo lo que está en la lista.', 'Revisa costuras, cremalleras y bolitas en la ropa de segunda mano.', 'Compra neutros; deja el color para accesorios baratos.', 'Si una prenda solo sirve para un conjunto, no entra en el plan.']],
      ['Pruébatelo antes de comprar', 'Con Style BFF puedes ver cómo te quedaría un look de una tienda o de Instagram en tu propia foto antes de gastar, y "Completa tu armario" te sugiere las pocas prendas que desbloquean más conjuntos. ' + a(ES('armario-capsula-con-poco-presupuesto'), 'Armario cápsula con poco presupuesto') + '.']
    ],
    tableInSection: table(['Prenda hueco', 'Precio objetivo', 'Qué desbloquea'], [
      ['Pantalón neutro o vaqueros oscuros', '20–30', 'Combina con casi todas tus partes de arriba'],
      ['Blazer o chaqueta ligera', '20–30', 'Arregla camisetas y renueva conjuntos repetidos'],
      ['Zapatos neutros y cómodos', '25–35', 'Van con todas las partes de abajo'],
      ['Jersey o camisa en tu mejor color', '10–15', 'El color cerca de la cara ilumina todo el conjunto'],
      ['Total', 'unos 75–110', 'Quédate en cuatro prendas si llegas a 100']
    ]),
    faq: [
      ['¿Se puede hacer un armario cápsula con 100 €?', 'Sí, si la mayoría de prendas salen de tu armario. Con 100 € o 100 dólares cubres cuatro o cinco prendas de conexión de segunda mano o en rebajas.'],
      ['¿Qué compro primero?', 'La prenda que complete más conjuntos: normalmente un pantalón neutro, una capa versátil o unos zapatos neutros cómodos.'],
      ['¿Cuántas prendas nuevas necesito?', 'Solo cuatro o cinco de un total de 20 a 30.'],
      ['¿Y con menos de 50?', 'También: intercambia ropa con amigas y compra solo dos huecos de segunda mano.']
    ],
    sources: [PLAY_ES, APP],
    related: [ES('armario-capsula-con-poco-presupuesto'), ES('estilista-con-ia'), '/blog/capsule-wardrobe-under-100/']
  }
];
