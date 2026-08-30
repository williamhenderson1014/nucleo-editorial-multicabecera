import { IdCabecera } from "./cabeceras";

export interface Articulo {
  slug: string;
  seccion: string;
  titular: string;
  entradilla: string;
  autor: string;
  cargo: string;
  fecha: string;
  minutos: number;
  imagen: string;
  cuerpo: string[];
}

export interface Video {
  id: string;
  titulo: string;
  pie: string;
  duracion: string;
  imagen: string;
}

export interface Anuncio {
  marca: string;
  reclamo: string;
  sector: string;
}

export interface Breve {
  hora: string;
  texto: string;
  slug?: string;
}

const P = (...xs: string[]) => xs;

export const ARTICULOS: Record<IdCabecera, Articulo[]> = {
  norte: [
    {
      slug: "puerto-gijon-trafico-mercancias",
      seccion: "Economía",
      titular: "El puerto cierra el semestre con más grúas paradas que en 2019",
      entradilla:
        "El tráfico de graneles se sostiene, pero el contenedor cae por tercer trimestre seguido y la plantilla de estiba pide un plan a tres años.",
      autor: "Marta Villaverde",
      cargo: "Redacción de Economía",
      fecha: "Hoy, 07:40",
      minutos: 6,
      imagen: "/img/puerto.jpg",
      cuerpo: P(
        "La estampa se repite desde marzo. A primera hora, cuando el relevo entra por la puerta tres, hay más grúas quietas que en movimiento y la explanada de contenedores enseña asfalto donde antes había pilas de cuatro alturas.",
        "Los datos de la autoridad portuaria confirman lo que se ve desde el muelle. El granel sólido aguanta gracias a la demanda industrial del entorno, pero el contenedor encadena tres trimestres a la baja y arrastra con él las horas de estiba.",
        "En el comité de empresa insisten en que el problema no es coyuntural. Sostienen que la terminal perdió dos escalas semanales que no se han recuperado y que cada escala perdida se lleva por delante una cuadrilla completa.",
        "La dirección lo matiza. Reconoce la caída, la atribuye al reajuste de las navieras tras la reordenación de rutas del año pasado y sostiene que el nuevo acceso ferroviario cambiará el cálculo en cuanto entre en servicio.",
        "Mientras tanto, el efecto se nota tierra adentro. Los transitarios de la comarca han empezado a derivar carga a otros puertos, y esa es la parte difícil de revertir, porque una vez que un cliente cambia de rutina rara vez vuelve solo."
      ),
    },
    {
      slug: "pleno-presupuesto-municipal",
      seccion: "Política",
      titular: "El presupuesto sale adelante con la abstención que nadie esperaba",
      entradilla:
        "Dos horas de pleno, una enmienda retirada en el último momento y un acuerdo que deja el capítulo de inversiones casi intacto.",
      autor: "Iván Retuerto",
      cargo: "Redacción de Política",
      fecha: "Hoy, 06:15",
      minutos: 4,
      imagen: "/img/hero-politica.jpg",
      cuerpo: P(
        "El pleno empezó con la cuenta hecha y terminó con otra distinta. La abstención que destrabó el presupuesto llegó pasada la primera hora, cuando ya se daba por hecho el bloqueo.",
        "La enmienda que estuvo a punto de tumbarlo pedía mover una partida de asfaltado hacia el plan de accesibilidad. Se retiró sin votarse, con el compromiso de revisarla en la primera modificación de crédito.",
        "El capítulo de inversiones queda prácticamente como entró. Los tres proyectos grandes siguen en el documento con las mismas cifras y los mismos plazos, algo que no ocurría desde el ejercicio de 2022.",
        "Lo que sí cambia es el calendario. La ejecución se concentra en el segundo semestre, y ahí es donde los técnicos avisan de que el margen se estrecha si las licitaciones vuelven a quedar desiertas."
      ),
    },
    {
      slug: "mercado-abastos-reforma",
      seccion: "Local",
      titular: "Los puestos del mercado piden que la reforma no los deje seis meses fuera",
      entradilla:
        "La propuesta municipal contempla obra en dos fases. Los placeros proponen tres, con traslado provisional a la plaza cubierta.",
      autor: "Celia Bango",
      cargo: "Redacción Local",
      fecha: "Ayer, 19:20",
      minutos: 5,
      imagen: "/img/mercado.jpg",
      cuerpo: P(
        "El mercado lleva cuarenta años sin una reforma de calado y nadie discute que hace falta. La discusión es cuánto tiempo puede estar cerrado un negocio que vive de la clientela diaria.",
        "El proyecto municipal plantea dos fases de tres meses. Los placeros sostienen que seis meses seguidos con la puerta entornada se llevan por delante a la mitad de los puestos pequeños.",
        "La contrapropuesta pasa por tres fases más cortas y un traslado provisional a la plaza cubierta, que está a doscientos metros y tiene acometida de agua en casi todo el perímetro.",
        "El coste sube alrededor de un doce por ciento según el cálculo de los propios comerciantes. Su argumento es que ese sobrecoste es menor que el de volver a llenar un mercado vacío."
      ),
    },
    {
      slug: "temporada-teatro-jovel",
      seccion: "Cultura",
      titular: "La temporada arranca con dos estrenos y una sala que sigue sin ascensor",
      entradilla:
        "La programación crece un quince por ciento, pero el acceso a la platea alta continúa dependiendo de una escalera de 1962.",
      autor: "Nuria Cifuentes",
      cargo: "Redacción de Cultura",
      fecha: "Ayer, 17:05",
      minutos: 4,
      imagen: "/img/teatro.jpg",
      cuerpo: P(
        "La temporada que se presentó el martes es la más larga de la última década. Veintidós títulos, dos de ellos estrenos absolutos, y una apuesta clara por la producción propia.",
        "El contraste está en el edificio. La platea alta sigue sin ascensor y se accede por una escalera que no ha cambiado desde la reforma de 1962.",
        "La dirección del teatro lo tiene identificado y presupuestado. La obra depende de una ayuda autonómica cuya resolución se ha retrasado dos convocatorias seguidas.",
        "Mientras llega, la solución es manual. El personal reubica en platea baja a quien lo necesita, algo que funciona los días flojos y se complica cuando se llena."
      ),
    },
    {
      slug: "cantera-filial-ascenso",
      seccion: "Deportes",
      titular: "El filial sube con la portería menos batida y sin fichar a nadie en enero",
      entradilla:
        "Cinco jugadores del juvenil han jugado más de mil minutos. El club sostiene que el modelo no es una necesidad, sino una decisión.",
      autor: "Diego Palencia",
      cargo: "Redacción de Deportes",
      fecha: "Ayer, 21:45",
      minutos: 5,
      imagen: "/img/estadio.jpg",
      cuerpo: P(
        "El ascenso se firmó con dos jornadas de sobra y con el mejor registro defensivo de la categoría, veintiuno en treinta y cuatro partidos.",
        "El dato que más se ha repetido en el vestuario no es ese. Es que cinco jugadores llegados del juvenil han superado los mil minutos, algo que no pasaba desde 2016.",
        "En el club insisten en que no fue una salida de emergencia por falta de presupuesto. La ventana de enero se cerró sin incorporaciones estando la plantilla al límite por lesiones.",
        "La prueba de verdad llega ahora. La categoría de arriba castiga los equipos jóvenes en la segunda vuelta, y el cuerpo técnico ya ha pedido dos fichajes de oficio para el verano."
      ),
    },
  ],
  costa: [
    {
      slug: "plan-litoral-ordenacion",
      seccion: "Política",
      titular: "El plan del litoral llega al pleno con doce alegaciones sin resolver",
      entradilla:
        "Los ayuntamientos de la Marina piden dos meses más. La conselleria sostiene que el calendario no admite otra prórroga.",
      autor: "Empar Solanes",
      cargo: "Redacción de Política",
      fecha: "Hoy, 08:10",
      minutos: 6,
      imagen: "/img/hero-politica.jpg",
      cuerpo: P(
        "El documento que entra al pleno tiene setecientas páginas y doce alegaciones vivas, casi todas sobre el mismo punto: la franja de servidumbre en los tramos ya urbanizados.",
        "Los ayuntamientos costeros piden dos meses más para cuadrar sus planes generales con el nuevo trazado. Cuatro de ellos tienen revisiones a medio camino que quedarían desfasadas el día de la aprobación.",
        "La conselleria responde que la prórroga ya se concedió una vez y que el plan lleva tres años en tramitación. Su argumento es que cada retraso deja el litoral otro verano sin marco.",
        "Entre medias están los promotores con licencia concedida y obra sin empezar. Es el grupo más pequeño y el que más ruido hace, porque su situación depende de una línea que puede moverse treinta metros.",
        "El voto está previsto para la sesión del jueves. Nadie da por hecho el resultado, y las dos partes han pedido informe jurídico por si el acuerdo termina recurrido."
      ),
    },
    {
      slug: "temporada-turistica-pernoctaciones",
      seccion: "Economía",
      titular: "La temporada deja más visitantes y menos noches por visitante",
      entradilla:
        "Suben las llegadas un siete por ciento y baja la estancia media a 4,1 noches, el registro más corto desde que hay serie comparable.",
      autor: "Vicent Aparicio",
      cargo: "Redacción de Economía",
      fecha: "Hoy, 07:00",
      minutos: 5,
      imagen: "/img/puerto.jpg",
      cuerpo: P(
        "Los dos datos de la temporada apuntan en direcciones distintas y conviene leerlos juntos. Llegaron más visitantes que el año pasado y se quedaron menos noches cada uno.",
        "La estancia media cae a 4,1 noches. Es el registro más corto de la serie y confirma una tendencia que venía apuntándose desde antes de la pandemia.",
        "Para la hostelería el efecto no es neutro. Una rotación más rápida sube el coste por estancia, porque la limpieza, el registro y la lavandería se pagan por entrada y no por noche.",
        "El comercio del centro lo nota al revés. Más entradas significan más primeros días, y el primer día es cuando se compra.",
        "La patronal pide que el análisis del año se haga sobre gasto total y no sobre llegadas. Es una petición vieja y esta vez llega con los números a favor."
      ),
    },
    {
      slug: "paseo-maritimo-obras",
      seccion: "Local",
      titular: "El paseo reabre por tramos y los comercios piden señalizar el desvío",
      entradilla:
        "La obra entra en su fase final con dos meses de retraso. El tramo central seguirá cortado hasta noviembre.",
      autor: "Rosa Miralles",
      cargo: "Redacción Local",
      fecha: "Ayer, 18:30",
      minutos: 4,
      imagen: "/img/obras.jpg",
      cuerpo: P(
        "La reapertura por tramos empieza el lunes por el extremo sur, que es el que menos incidencias acumuló durante la excavación.",
        "El tramo central, el que concentra la mayoría de las terrazas, seguirá cortado hasta noviembre. Es el que más servicios tenía enterrados y el que obligó a rehacer el trazado de saneamiento.",
        "Los comercios no discuten el calendario, discuten la señalización. Piden que el desvío peatonal se marque desde la avenida y no desde la esquina, donde ya nadie lo lee.",
        "El ayuntamiento ha aceptado revisar la cartelería esta semana. Es una medida barata y es exactamente la que llevan pidiendo desde marzo."
      ),
    },
    {
      slug: "festival-musica-antigua",
      seccion: "Cultura",
      titular: "El festival cumple veinte años y por primera vez agota antes de programar",
      entradilla:
        "Los abonos se vendieron en once días con el cartel a medias. La organización estudia abrir una segunda sede en el castillo.",
      autor: "Lluís Ferrandis",
      cargo: "Redacción de Cultura",
      fecha: "Ayer, 16:40",
      minutos: 4,
      imagen: "/img/teatro.jpg",
      cuerpo: P(
        "Los abonos se agotaron en once días, con la mitad del cartel sin anunciar. Es la primera vez en veinte ediciones que ocurre algo así.",
        "La organización lo lee como confianza acumulada y también como un problema de aforo. La iglesia se queda en trescientas veinte plazas y no admite ampliación.",
        "La idea que se estudia es abrir una segunda sede en el patio del castillo para los conciertos de mayor demanda, manteniendo la iglesia para el repertorio de cámara.",
        "El obstáculo es acústico antes que económico. El patio necesita concha y refuerzo, y eso cambia la naturaleza de un festival que se ha construido sobre el sonido natural."
      ),
    },
    {
      slug: "regata-vela-latina",
      seccion: "Deportes",
      titular: "La regata vuelve al calendario con doce barcos y una flota que envejece",
      entradilla:
        "La edición de este año suma dos embarcaciones más, pero la media de eslora y de edad de los patrones sigue subiendo.",
      autor: "Sergi Bonet",
      cargo: "Redacción de Deportes",
      fecha: "Ayer, 20:10",
      minutos: 4,
      imagen: "/img/estadio.jpg",
      cuerpo: P(
        "Doce barcos en la línea de salida, dos más que el año pasado. La cifra rompe cuatro años seguidos de caída y se ha recibido como una buena noticia.",
        "Debajo del titular hay un dato menos amable. La edad media de los patrones vuelve a subir y ya se acerca a los cincuenta y cuatro años.",
        "El club lo tiene medido y ha montado una escuela de fin de semana con seis plazas. Es poco y es lo que permite el material disponible.",
        "El problema de fondo es el coste de mantenimiento de las embarcaciones tradicionales, que no baja aunque el número de tripulantes lo haga."
      ),
    },
  ],
  centro: [
    {
      slug: "regadio-modernizacion-comunidad",
      seccion: "Economía",
      titular: "La modernización del regadío llega a la mitad de la superficie prevista",
      entradilla:
        "La comunidad de regantes cierra la primera fase con 4.200 hectáreas transformadas y un sobrecoste energético que nadie había presupuestado.",
      autor: "Ángel Sanchidrián",
      cargo: "Redacción de Economía",
      fecha: "Hoy, 07:25",
      minutos: 6,
      imagen: "/img/obras.jpg",
      cuerpo: P(
        "La primera fase se cierra con 4.200 hectáreas transformadas de las 8.500 comprometidas, y con la tubería principal ya enterrada en los dos ramales del norte.",
        "El balance técnico es bueno. El consumo de agua por hectárea baja alrededor de un veintidós por ciento y la dotación llega ahora a parcelas que antes dependían del turno de acequia.",
        "El balance económico tiene una arista. El sistema presurizado consume electricidad que el riego por gravedad no consumía, y ese coste no estaba en la memoria inicial.",
        "Los regantes lo han cuantificado en su última asamblea y han pedido que la segunda fase incorpore fotovoltaica en las cuatro estaciones de bombeo.",
        "La administración no ha cerrado la puerta pero avisa de que eso cambia el proyecto y con él el plazo. Volver a tramitar significaría empezar la segunda fase un año más tarde."
      ),
    },
    {
      slug: "despoblacion-servicios-comarca",
      seccion: "Política",
      titular: "Once municipios comparten médico y ninguno quiere ser el segundo del turno",
      entradilla:
        "El nuevo mapa sanitario reordena las consultas de la comarca. Cuatro alcaldes ya han anunciado alegación.",
      autor: "Pilar Ontiveros",
      cargo: "Redacción de Política",
      fecha: "Hoy, 06:50",
      minutos: 5,
      imagen: "/img/hero-politica.jpg",
      cuerpo: P(
        "El mapa reordena las consultas de once municipios en torno a dos plazas de medicina de familia. Sobre el papel el reparto es equilibrado.",
        "Sobre el terreno la diferencia está en el orden. El municipio que recibe la consulta a primera hora conserva la mañana entera, y el que la recibe a última la pierde casi siempre que hay urgencia.",
        "Cuatro alcaldes han anunciado alegación y piden que el turno rote por trimestres en lugar de fijarse por distancia a la cabecera de comarca.",
        "La gerencia responde que la rotación complica la agenda y la fidelización del profesional, que es justo lo que cuesta sostener en esta zona.",
        "El plazo de alegaciones termina en dos semanas y la implantación está prevista para enero, con o sin acuerdo."
      ),
    },
    {
      slug: "biblioteca-municipal-horario",
      seccion: "Local",
      titular: "La biblioteca amplía horario y se llena por la tarde con quien no tiene wifi",
      entradilla:
        "El uso de las salas de estudio sube un treinta por ciento desde septiembre. La mitad de los usuarios va a conectarse.",
      autor: "Teresa Yagüe",
      cargo: "Redacción Local",
      fecha: "Ayer, 18:00",
      minutos: 4,
      imagen: "/img/biblioteca.jpg",
      cuerpo: P(
        "La ampliación de horario se aprobó en junio pensando en los meses de exámenes y ha acabado siendo una medida de otra cosa.",
        "El uso de las salas sube alrededor de un treinta por ciento desde septiembre, y el perfil no es el esperado. Casi la mitad de quienes entran por la tarde viene a conectarse.",
        "La bibliotecaria lo explica sin dramatismo. En varios barrios del extrarradio la conexión doméstica es cara o irregular, y la sala es el sitio con enchufe y silencio.",
        "El servicio ha reforzado la red y ha comprado doce puestos con toma de corriente. Es lo que cabía en el capítulo de este año."
      ),
    },
    {
      slug: "museo-etnografico-donacion",
      seccion: "Cultura",
      titular: "Una donación privada duplica el fondo textil del museo etnográfico",
      entradilla:
        "Trescientas veintiocho piezas entran en inventario. El almacén se queda sin espacio antes de terminar la catalogación.",
      autor: "Elvira Zamarreño",
      cargo: "Redacción de Cultura",
      fecha: "Ayer, 15:30",
      minutos: 4,
      imagen: "/img/teatro.jpg",
      cuerpo: P(
        "La donación llegó en catorce cajas y ha resultado ser el ingreso más grande que ha recibido el museo desde su apertura.",
        "Son trescientas veintiocho piezas textiles, buena parte de ellas fechadas entre 1890 y 1940, y con la documentación familiar que las acompaña, que es lo que de verdad las hace valiosas.",
        "El problema aparece en el almacén. La reserva se diseñó para la mitad de fondo y la conservación textil exige condiciones que no se improvisan.",
        "La dirección ha pedido una partida extraordinaria para armarios compactos. Mientras tanto, la catalogación avanza más despacio de lo que permitiría el equipo."
      ),
    },
    {
      slug: "atletismo-cross-comarcal",
      seccion: "Deportes",
      titular: "El cross comarcal recupera la prueba absoluta después de nueve años",
      entradilla:
        "La organización recupera el recorrido largo con doscientos inscritos y un trazado que evita por primera vez la carretera.",
      autor: "Rubén Casaseca",
      cargo: "Redacción de Deportes",
      fecha: "Ayer, 19:55",
      minutos: 3,
      imagen: "/img/estadio.jpg",
      cuerpo: P(
        "La prueba absoluta vuelve al calendario nueve años después de que se suspendiera por falta de inscripción y por problemas de seguridad en el cruce de la comarcal.",
        "El trazado nuevo resuelve lo segundo. Los diez kilómetros discurren enteros por camino y cortafuegos, sin pisar asfalto abierto al tráfico en ningún punto.",
        "La inscripción va por doscientos corredores, una cifra que la organización considera suficiente para sostener la prueba dos ediciones más.",
        "El detalle que más se ha celebrado es otro. La categoría absoluta femenina sale a la misma hora y sobre la misma distancia, que es lo que se pedía desde el principio."
      ),
    },
  ],
  levante: [
    {
      slug: "citricos-campana-precios",
      seccion: "Economía",
      titular: "La campaña arranca con precio en origen por debajo del coste en tres variedades",
      entradilla:
        "Las cooperativas piden retirar fruta. Los comercializadores sostienen que el problema es el calibre y no el mercado.",
      autor: "Amparo Sanchis",
      cargo: "Redacción de Economía",
      fecha: "Hoy, 07:15",
      minutos: 6,
      imagen: "/img/mercado.jpg",
      cuerpo: P(
        "La campaña ha empezado tres semanas antes de lo habitual y lo ha hecho con el precio en origen por debajo del coste de recolección en tres variedades tempranas.",
        "Las cooperativas han pedido activar la retirada. Su cálculo es que sacar fruta del mercado ahora sostiene el precio de la variedad que entra en noviembre, que es la que de verdad pesa en el ejercicio.",
        "Los comercializadores no comparten el diagnóstico. Sostienen que el problema es de calibre, que este año ha venido pequeño por el estrés hídrico de agosto, y que la fruta grande se está pagando bien.",
        "Las dos lecturas son compatibles y ahí está el nudo. Puede haber a la vez mercado firme para el calibre grande y ruina para quien tiene el campo lleno de fruta pequeña.",
        "La mesa sectorial se reúne el viernes. Es la tercera convocatoria en un mes y la primera a la que asisten las dos partes."
      ),
    },
    {
      slug: "metro-linea-ampliacion",
      seccion: "Local",
      titular: "La ampliación de la línea suma dos paradas y deja fuera el polígono",
      entradilla:
        "El trazado definitivo se aprueba sin la variante industrial. Las empresas del polígono anuncian que pedirán una lanzadera.",
      autor: "Joan Benlloch",
      cargo: "Redacción Local",
      fecha: "Hoy, 08:30",
      minutos: 5,
      imagen: "/img/tranvia.jpg",
      cuerpo: P(
        "El trazado aprobado el martes añade dos paradas al norte y descarta la variante que habría entrado en el polígono.",
        "La decisión se justifica en el coste por viajero. La variante añadía cuatro kilómetros y un paso bajo la vía para dar servicio a una demanda concentrada en dos franjas horarias.",
        "Las empresas del polígono no discuten el número, discuten el efecto. Sostienen que sin transporte público la contratación se les complica en los puestos de menor salario.",
        "La alternativa que van a plantear es una lanzadera desde la última parada, con frecuencia solo en entrada y salida de turno.",
        "La conselleria ha dicho que la estudiará si la financia el polígono, que es exactamente lo que ocurrió con la anterior propuesta hace cuatro años."
      ),
    },
    {
      slug: "cortes-debate-financiacion",
      seccion: "Política",
      titular: "El debate de financiación se cierra sin votación y con dos informes encargados",
      entradilla:
        "La sesión terminó pasada la medianoche. Ninguno de los tres grupos consiguió mayoría para su enmienda de totalidad.",
      autor: "Carmen Ripoll",
      cargo: "Redacción de Política",
      fecha: "Ayer, 23:50",
      minutos: 5,
      imagen: "/img/hero-politica.jpg",
      cuerpo: P(
        "La sesión se levantó pasada la medianoche sin votar el fondo, después de casi seis horas de debate y tres suspensiones.",
        "Ninguno de los tres grupos reunió mayoría para su enmienda de totalidad, y la mesa optó por encargar dos informes en lugar de forzar una votación que nadie ganaba.",
        "El primero es económico y debe cuantificar el efecto de la propuesta sobre el techo de gasto del próximo ejercicio.",
        "El segundo es jurídico y responde a la duda que planteó el letrado mayor a media tarde sobre el encaje competencial de dos de los artículos.",
        "El calendario deja el asunto para después del puente, con lo que la tramitación se solapa con el debate presupuestario."
      ),
    },
    {
      slug: "fallas-artistas-relevo",
      seccion: "Cultura",
      titular: "El taller más antiguo cierra y sus moldes se reparten entre cuatro artistas jóvenes",
      entradilla:
        "Sesenta y un años de oficio se reparten en un acuerdo que evita la subasta y mantiene el material en la comarca.",
      autor: "Vicent Escrivà",
      cargo: "Redacción de Cultura",
      fecha: "Ayer, 17:20",
      minutos: 5,
      imagen: "/img/teatro.jpg",
      cuerpo: P(
        "El taller echa el cierre después de sesenta y un años, y lo hace con una decisión que no era la esperada.",
        "En lugar de subastar el fondo, la familia ha repartido los moldes entre cuatro artistas jóvenes de la comarca con el compromiso de mantenerlos en uso.",
        "El acuerdo no incluye dinero. Incluye la obligación de conservar la referencia del taller en la ficha técnica de cada pieza que salga de esos moldes.",
        "Para el gremio es una fórmula nueva y ha abierto una conversación que llevaba tiempo pendiente sobre qué pasa con el material cuando cierra un obrador histórico.",
        "Tres de los cuatro talleres receptores tienen menos de diez años de vida. El cuarto es el único que ya trabajaba con moldes heredados."
      ),
    },
    {
      slug: "pilota-valenciana-escuela",
      seccion: "Deportes",
      titular: "La escuela de pilota pasa de dieciocho a setenta alumnos en dos cursos",
      entradilla:
        "El convenio con seis colegios llena los trinquetes por la tarde y deja lista de espera en dos de las tres sedes.",
      autor: "Ferran Alcaraz",
      cargo: "Redacción de Deportes",
      fecha: "Ayer, 19:10",
      minutos: 4,
      imagen: "/img/estadio.jpg",
      cuerpo: P(
        "La escuela pasó de dieciocho alumnos a setenta en dos cursos, y el salto tiene una causa identificable.",
        "El convenio con seis colegios metió la pilota en el horario lectivo una hora a la semana, y de ahí salió la mayoría de las inscripciones de tarde.",
        "Dos de las tres sedes tienen lista de espera. La limitación no es de monitores, es de trinquete disponible en la franja de cinco a siete.",
        "La federación estudia abrir una cuarta sede en el trinquete municipal, que está infrautilizado entre semana y necesita poco más que una mano de pintura y red nueva."
      ),
    },
  ],
  capital: [
    {
      slug: "vivienda-alquiler-indice",
      seccion: "Economía",
      titular: "El índice de alquiler entra en vigor en catorce barrios y deja fuera los tres más caros",
      entradilla:
        "La delimitación se cierra con el criterio de renta media. Los barrios donde más ha subido el precio quedan por encima del umbral.",
      autor: "Nuria Balboa",
      cargo: "Redacción de Economía",
      fecha: "Hoy, 08:05",
      minutos: 6,
      imagen: "/img/obras.jpg",
      cuerpo: P(
        "El índice entra en vigor el primero de mes en catorce barrios, delimitados con el criterio de renta media por hogar y esfuerzo de acceso.",
        "El resultado tiene una consecuencia que se ha discutido poco. Los tres barrios donde el alquiler más ha subido en cinco años quedan fuera, porque su renta media también está por encima del umbral.",
        "Los colectivos de vivienda sostienen que eso invierte el objetivo, y piden que el criterio sea la variación del precio y no el nivel de renta.",
        "La administración responde que el nivel de renta es el criterio que fija la norma estatal y que cambiarlo exigiría modificar el reglamento.",
        "El efecto práctico se verá en los contratos nuevos. Los vigentes mantienen sus condiciones hasta la renovación, con lo que el primer dato comparable no llegará hasta bien entrado el año próximo."
      ),
    },
    {
      slug: "cercanias-incidencias-linea",
      seccion: "Local",
      titular: "Cercanías acumula once incidencias en el mismo tramo en un mes",
      entradilla:
        "Todas se concentran entre dos estaciones. El operador apunta a la señalización y adelanta la sustitución prevista para 2027.",
      autor: "Álvaro Mendizábal",
      cargo: "Redacción Local",
      fecha: "Hoy, 07:30",
      minutos: 5,
      imagen: "/img/tranvia.jpg",
      cuerpo: P(
        "Once incidencias en treinta y un días, y todas dentro del mismo tramo de cuatro kilómetros entre dos estaciones.",
        "La coincidencia geográfica es lo que ha cambiado el diagnóstico. Lo que parecían averías sueltas apunta ahora a un problema único de señalización.",
        "El operador ha adelantado la sustitución del enclavamiento, que estaba prevista para 2027, y ha abierto una ventana de obra nocturna a partir de octubre.",
        "Mientras tanto se mantiene la limitación de velocidad, que es lo que está provocando los retrasos en cadena de la hora punta de la tarde.",
        "La asociación de usuarios pide que se publique el parte diario de puntualidad por tramo, algo que ahora solo se difunde agregado por línea."
      ),
    },
    {
      slug: "pleno-ordenanza-terrazas",
      seccion: "Política",
      titular: "La ordenanza de terrazas sale con el horario recortado media hora",
      entradilla:
        "El acuerdo llega tras cuatro meses de mesa técnica. Hostelería lo acepta a cambio de simplificar la licencia.",
      autor: "Lucía Ferreras",
      cargo: "Redacción de Política",
      fecha: "Ayer, 22:15",
      minutos: 4,
      imagen: "/img/hero-politica.jpg",
      cuerpo: P(
        "La ordenanza salió adelante con el horario de cierre recortado media hora entre semana y sin cambios el fin de semana.",
        "El acuerdo llega después de cuatro meses de mesa técnica y de dos borradores retirados antes de llegar al pleno.",
        "Hostelería acepta el recorte a cambio de la simplificación de la licencia, que pasa de dos trámites a uno y de un plazo medio de once semanas a cuatro.",
        "Las asociaciones vecinales piden que se refuerce la inspección, porque el problema que denuncian no es el horario escrito sino el que se cumple."
      ),
    },
    {
      slug: "museo-ampliacion-concurso",
      seccion: "Cultura",
      titular: "El concurso de ampliación recibe treinta y un propuestas y ninguna del estudio favorito",
      entradilla:
        "El jurado se reúne en octubre. La sorpresa es la ausencia del equipo que firmó la reforma anterior.",
      autor: "Beatriz Colmenar",
      cargo: "Redacción de Cultura",
      fecha: "Ayer, 16:00",
      minutos: 4,
      imagen: "/img/biblioteca.jpg",
      cuerpo: P(
        "Treinta y una propuestas presentadas, doce de ellas de equipos extranjeros, y un plazo que se cerró sin prórroga.",
        "La ausencia más comentada es la del estudio que firmó la reforma de la sede anterior y que se daba por seguro en la convocatoria.",
        "Desde el estudio no se ha hecho comentario. En el sector se apunta a las condiciones de cesión de derechos del pliego, que otros equipos también criticaron por escrito.",
        "El jurado se reúne en octubre y el fallo está previsto para diciembre, con la obra planificada para arrancar en el segundo semestre del año próximo."
      ),
    },
    {
      slug: "derbi-aforo-entradas",
      seccion: "Deportes",
      titular: "El derbi se jugará con aforo reducido por las obras del anillo superior",
      entradilla:
        "Nueve mil localidades menos y un reparto de entradas que el club sortea entre abonados con antigüedad.",
      autor: "Tomás Iriarte",
      cargo: "Redacción de Deportes",
      fecha: "Ayer, 20:40",
      minutos: 4,
      imagen: "/img/estadio.jpg",
      cuerpo: P(
        "El anillo superior sigue cerrado por obra y eso deja el aforo del derbi nueve mil localidades por debajo del habitual.",
        "El club ha optado por sortear el excedente de demanda entre abonados, ponderando por antigüedad, en lugar de aplicar el criterio de orden de solicitud.",
        "La peña más numerosa ha pedido que se reserve un cupo para desplazamiento juvenil, que en el sistema por antigüedad queda estructuralmente fuera.",
        "La obra lleva dos meses de retraso sobre el plan inicial y la previsión de reapertura completa se ha movido a enero."
      ),
    },
  ],
  horizonte: [
    {
      slug: "olivar-cosecha-agua",
      seccion: "Economía",
      titular: "El olivar de secano encara la cosecha con el aforo más bajo en once años",
      entradilla:
        "La estimación cae un treinta y cuatro por ciento. Las almazaras adelantan la molturación para concentrar turnos.",
      autor: "Rocío Manzanares",
      cargo: "Redacción de Economía",
      fecha: "Hoy, 07:05",
      minutos: 6,
      imagen: "/img/mercado.jpg",
      cuerpo: P(
        "El aforo de la cooperativa estima una caída del treinta y cuatro por ciento sobre la campaña pasada, que ya había sido corta.",
        "El motivo no es una sola cosa. Se juntan un otoño sin lluvia útil, una floración adelantada y dos golpes de calor en el momento peor del cuajado.",
        "Las almazaras han decidido adelantar la molturación y concentrar turnos, para no tener la planta abierta a medio rendimiento durante dos meses.",
        "La decisión tiene coste social. Concentrar turnos significa menos jornales repartidos entre más gente, en una comarca donde la campaña es la principal entrada del año.",
        "El riego de apoyo, donde existe, marca la diferencia con claridad. Las parcelas con dotación mantienen producción cercana a la media, y son menos de una de cada cinco."
      ),
    },
    {
      slug: "fotovoltaica-suelo-alegaciones",
      seccion: "Política",
      titular: "Dos plantas fotovoltaicas suman más alegaciones que todos los proyectos del año",
      entradilla:
        "El periodo de información pública cierra con 340 escritos. El principal motivo es la línea de evacuación, no la planta.",
      autor: "Gonzalo Pineda",
      cargo: "Redacción de Política",
      fecha: "Hoy, 06:40",
      minutos: 5,
      imagen: "/img/hero-politica.jpg",
      cuerpo: P(
        "El periodo de información pública se ha cerrado con trescientas cuarenta alegaciones, más que las presentadas contra todos los proyectos tramitados este año en la provincia.",
        "El detalle que conviene leer es cuál es el motivo. La mayoría no va contra la planta, va contra el trazado de la línea de evacuación.",
        "El tendido previsto cruza dos términos municipales que no acogen ninguna instalación y que por tanto no perciben ingreso alguno por el proyecto.",
        "Los promotores han ofrecido soterrar dos tramos. Los ayuntamientos piden que se estudie una alternativa que discurra por el corredor de la autovía.",
        "El expediente pasa ahora a informe ambiental, y ahí se decidirá si el trazado se revisa o se mantiene con las medidas correctoras ofrecidas."
      ),
    },
    {
      slug: "casco-historico-rehabilitacion",
      seccion: "Local",
      titular: "El plan de rehabilitación recibe el doble de solicitudes que ayudas disponibles",
      entradilla:
        "Ciento nueve expedientes para cincuenta y cuatro ayudas. El criterio de desempate vuelve a ser la fecha de registro.",
      autor: "Inma Peralta",
      cargo: "Redacción Local",
      fecha: "Ayer, 18:45",
      minutos: 4,
      imagen: "/img/obras.jpg",
      cuerpo: P(
        "Ciento nueve solicitudes para cincuenta y cuatro ayudas. La convocatoria se ha quedado corta por segundo año consecutivo.",
        "El criterio de desempate vuelve a ser la fecha de registro, algo que los técnicos venían desaconsejando porque premia a quien tiene el proyecto ya redactado.",
        "La alternativa que se había estudiado ponderaba estado de conservación y renta del solicitante, pero exigía una inspección previa de cada inmueble.",
        "Esa inspección es justo lo que no hay personal para hacer. Con dos arquitectos municipales, revisar ciento nueve edificios llevaría más que el propio plazo de la convocatoria."
      ),
    },
    {
      slug: "flamenco-peña-archivo",
      seccion: "Cultura",
      titular: "La peña digitaliza mil doscientas cintas y encuentra ocho grabaciones sin catalogar",
      entradilla:
        "El archivo sonoro sale de las cajas después de treinta años. Dos de las cintas no figuran en ningún registro conocido.",
      autor: "Manuel Aguilar",
      cargo: "Redacción de Cultura",
      fecha: "Ayer, 17:35",
      minutos: 5,
      imagen: "/img/teatro.jpg",
      cuerpo: P(
        "El proyecto empezó como una limpieza de almacén y ha terminado siendo lo más parecido a un hallazgo que ha tenido la peña en décadas.",
        "Mil doscientas cintas digitalizadas, la mayoría de recitales de los años setenta y ochenta grabados con dos micrófonos y bastante criterio.",
        "Entre ellas han aparecido ocho grabaciones que no figuran en el catálogo de la propia peña, y dos que no constan en ningún registro conocido.",
        "La identificación está en marcha con ayuda de la universidad. La dificultad es que las cajas venían rotuladas por fecha y sala, no por artista.",
        "El fondo completo quedará accesible en la sede y en consulta remota, con la parte no identificada abierta a quien pueda aportar datos."
      ),
    },
    {
      slug: "balonmano-ascenso-plata",
      seccion: "Deportes",
      titular: "El ascenso llega con el presupuesto más bajo de la categoría y sin renunciar a nadie",
      entradilla:
        "El club sube con doce jugadores de la provincia y un gasto que es la mitad de la media del grupo.",
      autor: "Javier Cordobés",
      cargo: "Redacción de Deportes",
      fecha: "Ayer, 21:05",
      minutos: 4,
      imagen: "/img/estadio.jpg",
      cuerpo: P(
        "El ascenso se cerró en la última jornada y con el presupuesto más bajo del grupo, algo menos de la mitad de la media.",
        "Doce de los quince jugadores de la primera plantilla son de la provincia y ocho han pasado por el club desde categorías base.",
        "La dirección deportiva sostiene que eso no fue una virtud buscada sino la única opción disponible, y que ahora es lo que da margen para reforzar dos posiciones.",
        "El pabellón se queda pequeño para la categoría. La federación ha concedido una temporada de adaptación para resolver el aforo y los vestuarios de árbitros."
      ),
    },
  ],
};

export const VIDEOS: Record<IdCabecera, Video[]> = {
  norte: [
    { id: "n1", titulo: "El relevo de las seis en la puerta tres", pie: "Cuatro minutos con la cuadrilla que abre el turno de mañana en el muelle.", duracion: "4:12", imagen: "/img/vid-1.jpg" },
    { id: "n2", titulo: "Lo que queda del verano en la playa de poniente", pie: "Septiembre vacía la arena y llena las terrazas del paseo.", duracion: "2:48", imagen: "/img/vid-2.jpg" },
    { id: "n3", titulo: "La romería que no se suspende desde 1948", pie: "Crónica en imágenes de una jornada que empieza antes de amanecer.", duracion: "5:30", imagen: "/img/vid-3.jpg" },
  ],
  costa: [
    { id: "c1", titulo: "La rueda de prensa del plan del litoral, en cinco minutos", pie: "Las preguntas que se hicieron y las dos que quedaron sin respuesta.", duracion: "5:04", imagen: "/img/vid-1.jpg" },
    { id: "c2", titulo: "Un martes de septiembre en la playa del Postiguet", pie: "La temporada se alarga y el paseo lo nota antes que los hoteles.", duracion: "3:22", imagen: "/img/vid-2.jpg" },
    { id: "c3", titulo: "Las hogueras se montan de noche", pie: "Seis horas de trabajo comprimidas en tres minutos.", duracion: "3:15", imagen: "/img/vid-3.jpg" },
  ],
  centro: [
    { id: "ce1", titulo: "La comparecencia sobre el mapa sanitario", pie: "El gerente responde a los cuatro alcaldes que han anunciado alegación.", duracion: "6:40", imagen: "/img/vid-1.jpg" },
    { id: "ce2", titulo: "El pantano, al treinta y uno por ciento", pie: "Recorrido por la cola del embalse con dos vecinos que la conocen de siempre.", duracion: "4:55", imagen: "/img/vid-2.jpg" },
    { id: "ce3", titulo: "La matanza que ahora es fiesta declarada", pie: "Cómo se transformó una faena familiar en el acto que llena el pueblo.", duracion: "5:12", imagen: "/img/vid-3.jpg" },
  ],
  levante: [
    { id: "l1", titulo: "Seis horas de debate en cuatro minutos", pie: "Los momentos en que la sesión estuvo a punto de romperse.", duracion: "4:02", imagen: "/img/vid-1.jpg" },
    { id: "l2", titulo: "La primera recogida de la temporada", pie: "Amanece en el campo y la cuadrilla ya lleva dos horas.", duracion: "3:38", imagen: "/img/vid-2.jpg" },
    { id: "l3", titulo: "El taller que cierra, molde a molde", pie: "Sesenta y un años de oficio recorridos en una última visita.", duracion: "6:20", imagen: "/img/vid-3.jpg" },
  ],
  capital: [
    { id: "ca1", titulo: "El pleno de la ordenanza, minuto a minuto", pie: "Las tres votaciones que decidieron el horario final.", duracion: "5:45", imagen: "/img/vid-1.jpg" },
    { id: "ca2", titulo: "Hora punta en el tramo de las once incidencias", pie: "Un trayecto completo con el cronómetro en marcha.", duracion: "4:30", imagen: "/img/vid-2.jpg" },
    { id: "ca3", titulo: "La verbena que sobrevive entre dos obras", pie: "El barrio monta la fiesta con media plaza vallada.", duracion: "3:50", imagen: "/img/vid-3.jpg" },
  ],
  horizonte: [
    { id: "h1", titulo: "La asamblea de regantes, sin cortes", pie: "Hora y media de asamblea resumida en los puntos que se votaron.", duracion: "6:08", imagen: "/img/vid-1.jpg" },
    { id: "h2", titulo: "El olivar antes de la campaña corta", pie: "Recorrido por las parcelas de secano que peor han aguantado el verano.", duracion: "4:44", imagen: "/img/vid-2.jpg" },
    { id: "h3", titulo: "La peña abre las cajas del archivo", pie: "Primer día de digitalización, con las cintas todavía sin rotular.", duracion: "5:26", imagen: "/img/vid-3.jpg" },
  ],
};

export const ANUNCIOS: Record<IdCabecera, Anuncio[]> = {
  norte: [
    { marca: "Muebles Arenales", reclamo: "Tres plantas de exposición en la carretera de la playa", sector: "Hogar" },
    { marca: "Clínica Dental Sanabria", reclamo: "Primera visita y estudio sin coste, cita en 48 horas", sector: "Salud" },
    { marca: "Bodegas Valdeprado", reclamo: "Visita la bodega y llévate la cosecha del año", sector: "Alimentación" },
    { marca: "Autoescuela Ribera", reclamo: "Carnet B con prácticas en horario de tarde", sector: "Formación" },
  ],
  costa: [
    { marca: "Náutica Benicasa", reclamo: "Amarres de temporada y taller propio en el puerto deportivo", sector: "Náutica" },
    { marca: "Inmobiliaria Marina Alta", reclamo: "Tasación gratuita para propietarios de la comarca", sector: "Inmobiliaria" },
    { marca: "Horchatería La Pilarica", reclamo: "Abierto todo el año, también para llevar", sector: "Hostelería" },
    { marca: "Clima Sureste", reclamo: "Instalación de aerotermia con financiación a 24 meses", sector: "Instalaciones" },
  ],
  centro: [
    { marca: "Maquinaria Agrícola Tordesa", reclamo: "Servicio técnico en campo en menos de 24 horas", sector: "Agricultura" },
    { marca: "Panadería Hermanos Yagüe", reclamo: "Hogaza de leña, tres hornadas al día", sector: "Alimentación" },
    { marca: "Seguros Duero", reclamo: "Cobertura de cosecha y maquinaria en la misma póliza", sector: "Seguros" },
    { marca: "Residencia El Otero", reclamo: "Plazas disponibles con atención de enfermería 24 horas", sector: "Servicios" },
  ],
  levante: [
    { marca: "Cerámicas Alcoraya", reclamo: "Pavimento y azulejo de fabricación propia desde 1971", sector: "Construcción" },
    { marca: "Fisioterapia Túria", reclamo: "Rehabilitación deportiva sin lista de espera", sector: "Salud" },
    { marca: "Viveros Camp de Morvedre", reclamo: "Planta de cítrico certificada, retirada en finca", sector: "Agricultura" },
    { marca: "Talleres Serrano", reclamo: "Pre ITV gratuita durante todo el mes", sector: "Automoción" },
  ],
  capital: [
    { marca: "Reformas Chamberí", reclamo: "Presupuesto cerrado y plazo por escrito", sector: "Reformas" },
    { marca: "Óptica Larra", reclamo: "Revisión completa y montura desde 49 euros", sector: "Salud" },
    { marca: "Academia Bravo Murillo", reclamo: "Preparación de oposiciones con grupos de quince", sector: "Formación" },
    { marca: "Mudanzas Arganzuela", reclamo: "Guardamuebles y montaje incluido en el servicio", sector: "Servicios" },
  ],
  horizonte: [
    { marca: "Almazara Cerro Alto", reclamo: "Aceite de la primera molturación, venta directa", sector: "Alimentación" },
    { marca: "Solar Campiña", reclamo: "Autoconsumo para explotaciones agrícolas, estudio sin coste", sector: "Energía" },
    { marca: "Hotel Puerta de la Sierra", reclamo: "Escapada con media pensión de domingo a jueves", sector: "Turismo" },
    { marca: "Gestoría Peralta", reclamo: "Declaración de la renta con cita en tu pueblo", sector: "Gestoría" },
  ],
};

export const BREVES: Record<IdCabecera, Breve[]> = {
  norte: [
    { hora: "09:12", texto: "La autoridad portuaria convoca al comité de estiba para el jueves", slug: "puerto-gijon-trafico-mercancias" },
    { hora: "08:40", texto: "El pleno aprueba el presupuesto con una abstención y sin votos en contra", slug: "pleno-presupuesto-municipal" },
    { hora: "08:05", texto: "Los placeros registran su contrapropuesta para la reforma del mercado", slug: "mercado-abastos-reforma" },
    { hora: "07:30", texto: "Aviso amarillo por temporal costero en toda la franja occidental" },
    { hora: "07:02", texto: "El filial celebra el ascenso sin acto oficial a petición del vestuario", slug: "cantera-filial-ascenso" },
  ],
  costa: [
    { hora: "09:25", texto: "El plan del litoral entra en el orden del día del pleno del jueves", slug: "plan-litoral-ordenacion" },
    { hora: "08:50", texto: "La estancia media de la temporada baja a 4,1 noches", slug: "temporada-turistica-pernoctaciones" },
    { hora: "08:15", texto: "El tramo sur del paseo reabre el lunes a primera hora", slug: "paseo-maritimo-obras" },
    { hora: "07:45", texto: "Bandera amarilla en cuatro playas por marejada" },
    { hora: "07:10", texto: "El festival estudia una segunda sede en el patio del castillo", slug: "festival-musica-antigua" },
  ],
  centro: [
    { hora: "09:05", texto: "Los regantes piden fotovoltaica en las cuatro estaciones de bombeo", slug: "regadio-modernizacion-comunidad" },
    { hora: "08:35", texto: "Cuatro alcaldes anuncian alegación contra el nuevo mapa sanitario", slug: "despoblacion-servicios-comarca" },
    { hora: "08:00", texto: "La biblioteca amplía a doce los puestos con toma de corriente", slug: "biblioteca-municipal-horario" },
    { hora: "07:40", texto: "El embalse baja del treinta y dos por ciento de su capacidad" },
    { hora: "07:15", texto: "El museo pide partida extraordinaria para armarios de conservación", slug: "museo-etnografico-donacion" },
  ],
  levante: [
    { hora: "09:30", texto: "La mesa sectorial de cítricos se reúne el viernes con las dos partes", slug: "citricos-campana-precios" },
    { hora: "08:55", texto: "El trazado del metro se aprueba sin la variante del polígono", slug: "metro-linea-ampliacion" },
    { hora: "08:20", texto: "Las Cortes encargan dos informes y aplazan la votación", slug: "cortes-debate-financiacion" },
    { hora: "07:50", texto: "Aviso por lluvias localmente fuertes en el interior de la provincia" },
    { hora: "07:20", texto: "Cuatro talleres jóvenes se reparten los moldes del obrador histórico", slug: "fallas-artistas-relevo" },
  ],
  capital: [
    { hora: "09:40", texto: "El índice de alquiler entra en vigor el día uno en catorce barrios", slug: "vivienda-alquiler-indice" },
    { hora: "09:00", texto: "Cercanías adelanta a octubre la obra del enclavamiento", slug: "cercanias-incidencias-linea" },
    { hora: "08:25", texto: "La ordenanza de terrazas recorta media hora el cierre entre semana", slug: "pleno-ordenanza-terrazas" },
    { hora: "07:55", texto: "Retenciones de entrada por obras en dos accesos del sur" },
    { hora: "07:25", texto: "El derbi se jugará con nueve mil localidades menos", slug: "derbi-aforo-entradas" },
  ],
  horizonte: [
    { hora: "09:18", texto: "El aforo del olivar de secano cae un treinta y cuatro por ciento", slug: "olivar-cosecha-agua" },
    { hora: "08:45", texto: "Las plantas fotovoltaicas suman 340 alegaciones al cierre del plazo", slug: "fotovoltaica-suelo-alegaciones" },
    { hora: "08:10", texto: "El plan de rehabilitación recibe el doble de solicitudes que ayudas", slug: "casco-historico-rehabilitacion" },
    { hora: "07:35", texto: "Aviso naranja por altas temperaturas en la campiña" },
    { hora: "07:05", texto: "La peña localiza dos grabaciones que no constan en ningún registro", slug: "flamenco-peña-archivo" },
  ],
};
