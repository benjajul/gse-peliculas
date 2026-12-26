// ---------- Fichas de películas ----------
// [título, duración aproximada en minutos (redondeada a 5), géneros, sinopsis propia y sin spoilers]
const SINOPSIS=[
["Los increíbles",115,["Animación","Acción"],"Una familia con superpoderes intenta llevar una vida normal hasta que papá extraña los viejos tiempos."],
["Coco",105,["Animación","Musical"],"Un niño que sueña con ser músico termina en la Tierra de los Muertos buscando a su tatarabuelo."],
["Mi pobre angelito",105,["Comedia"],"La familia se va de viaje y olvida al hijo menor, que defiende la casa de dos ladrones."],
["Pequeña Miss Sunshine",100,["Comedia","Drama"],"Una familia a punto de estallar cruza el país en furgón para llevar a la hija a un concurso."],
["Los Simpson: la película",85,["Animación","Comedia"],"Homero contamina el lago, el pueblo queda encerrado y la familia tiene que arreglarlo."],
["Mujercitas",135,["Drama","Romance"],"Cuatro hermanas crecen con poca plata, mucho carácter y ganas de decidir su propio camino."],
["Encanto",100,["Animación","Musical"],"En una familia donde todos tienen un don mágico, la única que no lo tiene nota que la casa se agrieta."],
["CODA: señales del corazón",110,["Drama","Musical"],"La única oyente de una familia sorda descubre que quiere cantar, justo cuando más la necesitan en el bote."],
["Kramer vs. Kramer",105,["Drama"],"Un publicista aprende a ser papá cuando su señora se va, y después le toca pelear la tuición."],
["Belleza americana",120,["Drama"],"Un papá de barrio acomodado se aburre de su vida perfecta y empieza a romper todas las reglas."],
["Volver",120,["Drama","Comedia"],"Una mujer saca adelante a su hija mientras un secreto familiar, y quizás un fantasma, tocan la puerta."],
["Up",95,["Animación","Aventura"],"Un viudo amarra miles de globos a su casa para cumplir una promesa, con un polizón a bordo."],
["Toy Story",80,["Animación","Comedia"],"Los juguetes de un niño se enfrentan a un recién llegado que se cree guardián espacial de verdad."],
["Relatos salvajes",120,["Comedia","Suspenso"],"Seis historias de gente común que un día pierde la paciencia del todo."],
["Amélie",120,["Romance","Comedia"],"Una garzona tímida decide arreglarles la vida a los demás, hasta que le toca atreverse con la suya."],
["El diario de Bridget Jones",95,["Romance","Comedia"],"Soltera y en sus treinta, Bridget anota sus enredos entre un jefe encantador y un abogado pesado."],
["Titanic",195,["Romance","Drama"],"Dos jóvenes de mundos opuestos se enamoran a bordo del barco que no podía hundirse."],
["500 días con ella",95,["Romance","Comedia"],"Él cree en el amor para siempre y ella no: su historia contada a saltos, de lo bueno a lo triste."],
["Muñequita de lujo",115,["Romance","Comedia"],"Una joven que vive de fiestas y regalos conoce a un vecino escritor que la ve de verdad."],
["Mujer bonita",120,["Romance","Comedia"],"Un empresario contrata a una mujer por una semana y ninguno de los dos sale igual."],
["Un lugar llamado Notting Hill",125,["Romance","Comedia"],"El dueño de una librería se enamora de la actriz más famosa del mundo."],
["El apartamento",125,["Romance","Comedia"],"Un oficinista presta su depto a los jefes para ascender, hasta que se enamora de quien no esperaba."],
["Casablanca",100,["Romance","Drama"],"En plena guerra, el dueño de un bar se reencuentra con el amor que lo dejó en París."],
["Ella",125,["Ciencia ficción","Romance"],"Un hombre solitario se enamora de la voz de su sistema operativo."],
["La forma del agua",125,["Fantasía","Romance"],"Una mujer muda que limpia un laboratorio secreto se encariña con la criatura que tienen encerrada."],
["Crepúsculo",120,["Romance","Fantasía"],"Una estudiante nueva en un pueblo lluvioso se enamora de un compañero que no envejece."],
["El padrino",175,["Drama","Crimen"],"El hijo que no quería saber del negocio familiar termina metido hasta el cuello en la mafia."],
["Tiempos violentos",155,["Crimen","Suspenso"],"Matones, un boxeador y una pareja de asaltantes se cruzan en historias desordenadas."],
["El gran Lebowski",115,["Comedia","Crimen"],"Confunden a un flojo de tiempo completo con un millonario, y todo por una alfombra."],
["Infiltrados",150,["Suspenso","Crimen"],"Un policía infiltrado en la mafia y un mafioso infiltrado en la policía se buscan sin conocerse."],
["Sin lugar para los débiles",120,["Suspenso","Crimen"],"Un hombre encuentra una maleta con plata y a quien la busca nada lo detiene."],
["El secreto de sus ojos",130,["Suspenso","Drama"],"Un funcionario jubilado escribe sobre un caso antiguo y sobre lo que nunca se atrevió a decir."],
["Thelma y Louise",130,["Drama","Crimen"],"Dos amigas salen por el fin de semana y terminan arrancando por la carretera."],
["El silencio de los inocentes",120,["Suspenso","Crimen"],"Una agente en formación pide ayuda a un asesino brillante para atrapar a otro."],
["Iron Man",125,["Acción","Ciencia ficción"],"Un fabricante de armas cae prisionero, construye una armadura y cambia de rubro."],
["Rápido y furioso",105,["Acción","Crimen"],"Un policía se infiltra entre corredores callejeros y se encariña con la familia."],
["Spider-Man",120,["Acción","Aventura"],"A un estudiante tímido lo pica una araña y aprende que los poderes traen responsabilidades."],
["John Wick",100,["Acción","Suspenso"],"Le quitan el auto y lo que más quería a un asesino retirado. Grave error."],
["Batman inicia",140,["Acción"],"Un heredero vuelve a su ciudad decidido a usar el miedo contra los que mandan."],
["Gladiador",155,["Acción","Drama"],"Un general traicionado vuelve a Roma como esclavo y se gana al público en la arena."],
["Pantera Negra",135,["Acción","Ciencia ficción"],"El nuevo rey de un país escondido debe decidir si comparte su riqueza con el mundo."],
["Mad Max: Furia en el camino",120,["Acción","Ciencia ficción"],"En un desierto sin ley, una conductora rebelde escapa con las prisioneras del tirano."],
["Una batalla tras otra",160,["Suspenso","Acción"],"Un exrevolucionario escondido debe volver a la acción cuando un viejo enemigo va por su hija."],
["Parásitos",130,["Drama","Suspenso"],"Una familia sin pega se va colando, uno a uno, en la casa de una familia rica."],
["La nana",95,["Drama"],"Después de décadas en la misma casa, una trabajadora defiende su lugar cuando llega ayuda nueva."],
["El gran Gatsby",145,["Romance","Drama"],"Un millonario misterioso da fiestas enormes esperando que una sola persona aparezca."],
["Anora",140,["Drama","Comedia"],"Una bailarina se casa con el hijo de un oligarca y la familia de él parte a deshacer el cuento."],
["Nomadland",110,["Drama"],"Una mujer que lo perdió todo recorre el país viviendo en su furgón."],
["¿Quién quiere ser millonario?",120,["Drama","Romance"],"Un joven de barrio pobre está a una pregunta del gran premio, y nadie le cree."],
["Mi bella dama",170,["Romance","Musical"],"Un profesor apuesta que puede hacer pasar por dama a una vendedora de flores cambiándole el habla."],
["Roma",135,["Drama"],"Un año en la vida de una trabajadora de casa particular en el México de los setenta."],
["Moonlight",110,["Drama"],"Tres momentos en la vida de un joven que aprende a mostrarse como es."],
["Guasón",120,["Drama","Suspenso"],"Un payaso solitario se hunde en una ciudad que lo ignora, hasta que deja de pasar inadvertido."],
["El diablo viste a la moda",110,["Comedia","Drama"],"Una periodista recién egresada sobrevive como asistente de la jefa más temida de la moda."],
["Legalmente rubia",95,["Comedia"],"Entra a Derecho para recuperar al pololo y descubre que es mejor abogada que todos."],
["Ratatouille",110,["Animación","Comedia"],"Una rata con paladar de chef ayuda en secreto a un joven sin talento para la cocina."],
["Zootopia",110,["Animación","Aventura"],"Una coneja policía y un zorro buscavidas investigan una desaparición en la gran ciudad."],
["El gran hotel Budapest",100,["Comedia","Aventura"],"Un conserje legendario y su botones huyen por media Europa con un cuadro muy valioso."],
["101 dálmatas",105,["Comedia","Aventura"],"Una diseñadora obsesionada con las pieles se roba una camada, y los animales se organizan."],
["Rain Man",135,["Drama"],"Un vendedor de autos descubre que tiene un hermano mayor autista y cruza el país con él."],
["Los cazafantasmas",105,["Comedia","Fantasía"],"Tres científicos sin pega arman una empresa para atrapar fantasmas en Nueva York."],
["Forrest Gump",140,["Drama","Romance"],"Un hombre sencillo cruza la historia de su país casi sin darse cuenta, pensando en su amor de infancia."],
["Mente indomable",125,["Drama"],"Un joven que limpia pisos resuelve problemas imposibles, pero le cuesta hablar de sí mismo."],
["Ni idea",95,["Comedia","Romance"],"La más popular del colegio arregla la vida amorosa de todos sin entender la propia."],
["Barbie",115,["Fantasía","Comedia"],"Una muñeca sale de su mundo perfecto y descubre que el real funciona bastante distinto."],
["Gloria",110,["Drama","Romance"],"Separada y con los hijos grandes, sale a bailar y se da otra oportunidad."],
["Una mujer fantástica",105,["Drama"],"Tras la muerte de su pareja, una mujer trans pelea por su derecho a despedirse."],
["Pobres criaturas",140,["Fantasía","Comedia"],"Una mujer con mente nueva sale a conocer el mundo sin pedirle permiso a nadie."],
["La La Land",130,["Romance","Musical"],"Una actriz y un pianista se enamoran mientras cada uno persigue su sueño."],
["Whiplash",105,["Drama","Musical"],"Un baterista joven se exige hasta el límite por un profesor que nunca está conforme."],
["Dirty Dancing",100,["Romance","Musical"],"En unas vacaciones familiares, una joven aprende a bailar y a contradecir a su papá."],
["Billy Elliot",110,["Drama","Musical"],"En plena huelga minera, un niño cambia los guantes de boxeo por las zapatillas de ballet."],
["Soul",100,["Animación","Musical"],"Un profesor de música tiene un accidente justo antes de su gran noche y busca cómo volver."],
["Birdman",120,["Drama","Comedia"],"Un actor recordado por un superhéroe apuesta todo a una obra de teatro."],
["El crepúsculo de los dioses",110,["Suspenso","Drama"],"Un guionista quebrado se queda en la mansión de una estrella del cine mudo que no acepta el olvido."],
["Rocky",120,["Drama","Deporte"],"Un boxeador de barrio recibe la oportunidad de su vida contra el campeón mundial."],
["Karate Kid",125,["Drama","Deporte"],"Un joven recién llegado aprende karate, y bastante más, con el maestro menos pensado."],
["Million Dollar Baby",130,["Drama","Deporte"],"Una garzona convence a un entrenador terco de que la prepare para boxear."],
["Volver al futuro",115,["Ciencia ficción","Comedia"],"Un joven viaja treinta años atrás y tiene que lograr que sus papás se enamoren."],
["Matrix",135,["Ciencia ficción","Acción"],"Un programador descubre que el mundo que conoce es una simulación."],
["Terminator",105,["Ciencia ficción","Acción"],"Una máquina llega del futuro a eliminar a una garzona que aún no sabe por qué importa."],
["Todo en todas partes al mismo tiempo",140,["Ciencia ficción","Comedia"],"La dueña de una lavandería salta entre universos para salvar el mundo y a su familia."],
["WALL·E",100,["Animación","Ciencia ficción"],"El último robot recolector de la Tierra se enamora y termina en el espacio."],
["Avatar",160,["Ciencia ficción","Aventura"],"Un exmarine se infiltra en un pueblo de otro planeta y cambia de bando."],
["E.T., el extraterrestre",115,["Ciencia ficción","Aventura"],"Un niño esconde en su casa a un visitante del espacio que solo quiere volver a la suya."],
["La guerra de las galaxias",120,["Ciencia ficción","Aventura"],"Un joven del campo se une a una princesa y a un contrabandista contra un imperio."],
["Shrek",90,["Animación","Comedia"],"Un ogro rescata a una princesa para que le devuelvan su pantano, y se complica."],
["Los cazadores del arca perdida",115,["Aventura","Acción"],"Un arqueólogo compite con los nazis por encontrar una reliquia con poderes."],
["Harry Potter y la piedra filosofal",150,["Fantasía","Aventura"],"Un niño huérfano descubre que es mago y entra a un colegio lleno de secretos."],
["El señor de los anillos: El retorno del rey",200,["Fantasía","Aventura"],"Dos amigos llegan al final del camino para destruir el anillo mientras los demás ganan tiempo."],
["Frozen",100,["Animación","Musical"],"Una princesa parte a la montaña a buscar a su hermana, que congeló el reino sin querer."],
["El viaje de Chihiro",125,["Animación","Fantasía"],"Una niña trabaja en una casa de baños para espíritus para salvar a sus papás."],
["El club de la pelea",140,["Drama","Suspenso"],"Un oficinista con insomnio y un vendedor de jabones arman un club del que no se habla."],
["Psicópata americano",100,["Suspenso","Terror"],"Un ejecutivo obsesionado con las apariencias esconde algo mucho peor que su vanidad."],
["Taxi Driver",115,["Suspenso","Drama"],"Un taxista que no duerme se convence de que tiene que limpiar la ciudad."],
["El cisne negro",110,["Suspenso","Drama"],"Una bailarina consigue el papel soñado y la perfección empieza a pasarle la cuenta."],
["¡Huye!",105,["Terror","Suspenso"],"Un fotógrafo va a conocer a la familia de su polola y algo no cuadra."],
["Pecadores",135,["Terror","Musical"],"Dos gemelos abren un local de blues y la primera noche llega una visita que no conviene invitar."],
["El resplandor",145,["Terror"],"Una familia cuida un hotel vacío durante el invierno, y el hotel no está tan vacío."],
["Sexto sentido",105,["Terror","Suspenso"],"Un psicólogo intenta ayudar a un niño que ve cosas que los demás no ven."]
];

// País principal de producción. Lo que no aparece acá es Estados Unidos.
const PAISES={"Francia": ["Amélie"], "España": ["Volver"], "Argentina": ["Relatos salvajes", "El secreto de sus ojos"], "Corea del Sur": ["Parásitos"], "Chile": ["La nana", "Gloria", "Una mujer fantástica"], "México": ["Roma"], "Japón": ["El viaje de Chihiro"], "Reino Unido": ["Billy Elliot", "¿Quién quiere ser millonario?", "Un lugar llamado Notting Hill", "El diario de Bridget Jones", "Harry Potter y la piedra filosofal"], "Irlanda": ["Pobres criaturas"], "Nueva Zelanda": ["El señor de los anillos: El retorno del rey"], "Australia": ["Mad Max: Furia en el camino"], "Alemania": ["El gran hotel Budapest"]};
const paisDe=t=>Object.keys(PAISES).find(k=>PAISES[k].includes(t))||'Estados Unidos';

const sinTildes=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const slug=s=>sinTildes(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const decada=a=>a?Math.floor(a/10)*10:0;

// Revisa a cada personaje antes de mostrarlo: completa lo que falta y descarta lo que no se puede usar.
function validaPersonaje(p){
 if(!p||!p.n||!p.p)return null;
 const n=(v,a,b,z)=>{v=Math.round(+v);return Number.isFinite(v)?Math.min(b,Math.max(a,v)):z},ls=v=>(Array.isArray(v)?v:[]).filter(Boolean).map(String);
 return Object.assign(p,{a:n(p.a,1890,2100,0)||0,e:n(p.e,0,4,2),o:n(p.o,0,5,2),t:n(p.t,0,6,2),h:n(p.h,1,8,2),k:p.k?1:0,m:[0,1,2,3,4].map(i=>n(p.m?.[i],0,10,5)),c:p.c||'pareada',w:ls(p.w),f:ls(p.f),casa:String(p.casa??''),l:ls(p.l).filter(i=>LUG[i])});
}
for(let i=P.length-1;i>=0;i--)if(!validaPersonaje(P[i])){console.warn('Personaje descartado',P[i]);P.splice(i,1)}

// Esquema estable de película. Lo que no se sabe queda en null y la página lo dice.
const FICHAS={};
for(const [titulo,min,generos,sinopsis] of SINOPSIS){const g=P.find(p=>p.p==titulo),[tema,oscars,mejor]=PELI[titulo]||['Otras',0,0];
 if(g)FICHAS[titulo]={id:slug(titulo),titulo,anio:g.a||null,generos,min,sinopsis,pais:paisDe(titulo),tema,oscars,mejor:!!mejor}}
const fichaDe=(titulo,p)=>FICHAS[titulo]||{id:slug(titulo),titulo,anio:p?.a||null,generos:p?.g?[p.g]:[],min:null,sinopsis:null,pais:null,tema:PELI[titulo]?.[0]||(TEMAS.includes(p?.tm)?p.tm:'Otras'),oscars:PELI[titulo]?.[1]||0,mejor:!!PELI[titulo]?.[2]};
const duracion=m=>m?`aprox. ${Math.floor(m/60)?Math.floor(m/60)+' h ':''}${m%60?m%60+' min':''}`.trim():null;
