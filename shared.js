/* Gerado por sim/build-shared.js. Edite sim/_data.js e sim/_engine.js. */
(function(root){
const DOMS={
 natureza:{n:'Natureza e cultivo',p:'Agricultor',c:'#4caf50',kw:'planta arvore fruta semente solo terra flor cultivo colheita horta jardim adubo floresta folha raiz broto muda polinizacao abelha verdura legume plantar regar fotossintese inseto insetos cacar caca grilo besouro gafanhoto mariposa vagalume'},
 construcao:{n:'Construção',p:'Construtor',c:'#d08b3c',kw:'casa construir construcao parede telhado tijolo fundacao arquitetura ponte estrutura cimento argila viga porta janela alicerce obra planta baixa'},
 carpintaria:{n:'Carpintaria',p:'Carpinteiro',c:'#a5683a',kw:'madeira serra prego movel moveis mesa cadeira martelo tabua carpinteiro galho lenha cola entalhe marcenaria verniz'},
 pedra:{n:'Pedras e minerais',p:'Pedreiro',c:'#8b93a1',kw:'pedra rocha mineral cristal geologia granito areia montanha caverna metal ferro cobre ouro quartzo marmore cascalho'},
 culinaria:{n:'Culinária',p:'Cozinheiro',c:'#e5683c',kw:'comida cozinhar receita pao sopa fogo forno sabor tempero mel bolo suco cozinha assar ferver geleia alimento nutricao'},
 ciencia:{n:'Ciência e saber',p:'Sábio',c:'#7a5cf0',kw:'ciencia matematica numero estrela sol lua fisica quimica experimento livro ler escrever historia energia planeta universo gravidade luz tempo calculo pesquisa por que'},
 arte:{n:'Arte e música',p:'Artista',c:'#e0509a',kw:'musica cancao cantar pintura pintar desenho desenhar cor arte danca poesia poema teatro beleza instrumento melodia escultura'},
 saude:{n:'Saúde e cura',p:'Curandeiro',c:'#2fb39b',kw:'saude remedio erva cha doenca cura corpo dormir sono descanso medico cuidar vitamina ferida exercicio higiene respirar'},
 defesa:{n:'Defesa',p:'Guardião da Vila',c:'#c0392b',kw:'defesa defender proteger protecao cerca muro guarda vigia vigiar torre lobo raposa javali perigo fogueira espantalho ataque coragem alarme ronda espantar seguranca'},
 agua:{n:'Água e rios',p:'Guardião das Águas',c:'#2f8cf0',kw:'agua rio riacho cachoeira chuva peixe lago nadar poco irrigacao nascente limpar mar onda gelo vapor ciclo filtrar'}
};
const DK=Object.keys(DOMS);
for(const d of DK)DOMS[d].kws=DOMS[d].kw.split(' ').filter(w=>w.length>2);
const RES={frutas:'Frutas',madeira:'Madeira',pedra:'Pedra',agua:'Água',ervas:'Ervas',tijolos:'Tijolos',mudas:'Mudas',ferramentas:'Ferramentas',refeicoes:'Refeições',insetos:'Insetos',remedios:'Remédios',arte:'Obras de arte'};
const B={
 ninho:{n:'Ninho de folhas',home:1,lv:1,tot:2,req:{},cost:{madeira:2},d:'Primeira moradia, de folhas e galhos caídos.'},
 cabana:{n:'Cabana de madeira',home:1,lv:2,req:{construcao:8},cost:{madeira:12},d:'Uma casinha de verdade.'},
 casa:{n:'Casa de pedra',home:1,lv:3,req:{construcao:25,pedra:8},cost:{madeira:10,pedra:20},d:'Firme e quentinha.'},
 sobrado:{n:'Sobrado',home:1,lv:4,req:{construcao:60},cost:{madeira:25,pedra:30,tijolos:20},d:'Dois andares, com varanda.'},
 casarao:{n:'Casarão',home:1,lv:5,req:{construcao:150},cost:{madeira:60,pedra:60,tijolos:50},d:'Casa grande com jardim, para slimes experientes.'},
 predio:{n:'Prediozinho',home:1,lv:6,tech:'engenharia',req:{construcao:300},needs:'escola',cost:{tijolos:150,pedra:100,ferramentas:10},d:'Três andares com janelas iluminadas. Precisa de escola e da descoberta Engenharia.'},
 edificio:{n:'Edifício',home:1,lv:7,tech:'eletricidade',req:{construcao:600},needs:'garagem',cost:{tijolos:300,pedra:200,ferramentas:40},d:'Prédio alto. Precisa da descoberta Eletricidade.'},
 torre_jardim:{n:'Torre-jardim',home:1,lv:8,tech:'fut3',req:{construcao:900},cost:{tijolos:400,pedra:250,mudas:120,ferramentas:60},d:'Prédio coberto de plantas, com hortas em cada andar. Precisa de 3 descobertas do futuro.'},
 cupula:{n:'Casa-cúpula',home:1,lv:9,tech:'fut8',req:{construcao:1300},cost:{tijolos:700,pedra:400,ferramentas:150},d:'Cúpula de vidro com jardim por dentro. Precisa de 8 descobertas do futuro.'},
 arcologia:{n:'Arcologia',home:1,lv:10,tech:'fut15',req:{construcao:1800},cost:{tijolos:1200,pedra:800,ferramentas:300,mudas:250},d:'Uma cidade inteira dentro de um prédio gigante. Precisa de 15 descobertas do futuro.'},
 horta:{n:'Horta',req:{natureza:10},cost:{madeira:6},d:'+30% de frutas para todos.'},
 viveiro:{n:'Viveiro de mudas',req:{natureza:25},cost:{madeira:10,agua:10},d:'Planta árvores novas e aumenta a floresta.'},
 oficina:{n:'Oficina',req:{carpintaria:12},cost:{madeira:15},d:'Carpinteiros fazem ferramentas (+produção).'},
 fonte:{n:'Fonte',req:{agua:10},cost:{pedra:10},d:'+50% de água coletada.'},
 cozinha:{n:'Cozinha',req:{culinaria:12},cost:{madeira:10,pedra:5},d:'Cozinheiros rendem mais refeições.'},
 biblioteca:{n:'Biblioteca',req:{ciencia:20},cost:{madeira:20,pedra:10},d:'+25% de conhecimento nas conversas.'},
 atelie:{n:'Ateliê',req:{arte:12},cost:{madeira:10},d:'Artistas criam o dobro de obras.'},
 enfermaria:{n:'Casa de cura',req:{saude:12},cost:{madeira:10,ervas:5},d:'Curandeiros preparam remédios.'},
 cerca:{n:'Cerca de madeira',req:{defesa:10},cost:{madeira:15},d:'Dificulta a entrada dos bichos e diminui o estrago.'},
 fogueira:{n:'Fogueira e espantalho',req:{defesa:16},max:3,cost:{madeira:8,pedra:6},d:'Afasta os bichos: ataques ficam mais raros.'},
 torre:{n:'Torre de vigia',req:{defesa:28},max:2,cost:{madeira:20,pedra:12},d:'Avisa cedo e chama mais slimes para defender.'},
 celeiro:{n:'Celeiro',req:{culinaria:40},max:2,cost:{madeira:60,pedra:40},d:'Guarda comida: as frutas estragam bem menos.'},
 moinho:{n:'Moinho',tech:'roda',req:{natureza:60},max:1,cost:{madeira:80,pedra:50},d:'Mói grãos: cozinheiros rendem 50% mais.'},
 escola:{n:'Escola',tech:'escrita',req:{ciencia:60},max:1,cost:{madeira:80,pedra:60,tijolos:40},d:'Slimes novos nascem sabendo o dobro.'},
 mercado:{n:'Mercado',req:{construcao:80},max:1,cost:{madeira:100,tijolos:80},d:'Troca o que sobra pelo que falta.'},
 observatorio:{n:'Observatório',tech:'astronomia',req:{ciencia:120},max:1,cost:{pedra:150,tijolos:100},d:'Estudam o céu: todos aprendem 15% mais.'},
 ponte:{n:'Ponte',req:{construcao:120},max:0,cost:{madeira:200,pedra:100},d:'Liga as margens: a vila encontra espaço novo mais rápido.'},
 farol:{n:'Farol',req:{defesa:80},max:1,cost:{pedra:200,tijolos:120},d:'Luz forte à noite: os bichos quase não chegam perto.'},
 estabulo:{n:'Oficina de carroças',tech:'roda',req:{carpintaria:40},max:1,cost:{madeira:60},kw:'carroca carrocas carreta',d:'Carroças levam madeira e pedra mais rápido.'},
 estaleiro:{n:'Estaleiro',tech:'barco',req:{agua:60},max:1,cost:{madeira:120},kw:'barco barcos barquinho canoa jangada navio',d:'Barquinhos navegam pelo rio e pescam algas para a cozinha.'},
 garagem:{n:'Garagem de carrinhos',tech:'motor',req:{ciencia:250},needs:'caminho',max:1,cost:{pedra:200,tijolos:150,ferramentas:20},kw:'carro carros carrinho automovel caminhao onibus',d:'Carrinhos andam pelas ruas levando materiais. Precisa de caminhos e do Motor.'},
 hangar:{n:'Hangar',tech:'aviao',req:{ciencia:500},needs:'garagem',max:1,cost:{pedra:300,tijolos:250,ferramentas:60},kw:'aviao avioes aviaozinho aeroporto helicoptero',d:'Aviõezinhos sobrevoam a floresta e trazem novidades de longe. Precisa do Avião.'},
 fabrica:{n:'Fábrica',tech:'vapor',req:{carpintaria:150},max:2,cost:{madeira:300,pedra:300,tijolos:200},d:'Faz ferramentas sem parar, mas solta fumaça.'},
 usina:{n:'Usina solar',tech:'energia_solar',req:{ciencia:400},max:3,cost:{pedra:400,tijolos:300,ferramentas:50},d:'Energia limpa: limpa a poluição e acende a vila.'},
 reciclagem:{n:'Centro de reciclagem',tech:'reciclagem',req:{natureza:300},max:2,cost:{madeira:200,tijolos:300},d:'Transforma lixo em material e reduz a poluição.'},
 antena:{n:'Torre de comunicação',tech:'internet',req:{ciencia:600},max:1,cost:{pedra:500,tijolos:500,ferramentas:100},d:'Liga as vilas: ideias viajam na hora.'},
 foguete:{n:'Plataforma de foguetes',tech:'foguete',req:{ciencia:900},max:1,cost:{pedra:1500,tijolos:1500,ferramentas:300},d:'De vez em quando um foguete sobe ao céu!'},
 custom:{n:'Construção inventada',req:{},max:0,cost:{},d:''},
 obra:{n:'Grande obra',req:{},max:0,cost:{},d:'Obras enormes que a vila decide construir juntos com a sobra de recursos.'},
 design:{n:'Invenção dos slimes',req:{},max:0,cost:{},d:'Modelos de máquinas que os slimes desenharam sozinhos e que evoluem com o tempo.'},
 praca:{n:'Praça',req:{arte:30},cost:{pedra:25},d:'Mais bem-estar para todo mundo.'}
};
const NAMES='Gotinha Lírio Bambu Coral Faísca Pérola Cometa Estrela Trovão Aurora Luar Vagalume Sabiá Ipê Jabuti Caju Pitanga Acerola Jambo Graviola Maracujá Amora Framboesa Kiwi Melado Pudim Paçoca Quindim Brigadeiro Cocada Tapioca Mandioca Pequi Buriti Cajá Umbu Ingá Araçá Cambuci Jabuticaba Goiaba Manga Limão Hortelã Alecrim Sálvia Manjericão Canela Cravo Anis Gengibre Açafrão Baunilha Melissa Camomila Violeta Hortênsia Margarida Girassol Tulipa Orquídea Azaleia Begônia Bolha Anil Celeste Lume Pingo Safira Brisa Orvalho Neblina Cristal Marola Turquesa Índigo Lagoa Chuvisco Geleia Mirtilo Nuvem Riacho Cascata Seixo Garoa Azulão Fofura Musgo Pétala Bruma Sereno Tilápia Jujuba Pipoca Cacau Ameixa Ventinho'.split(' ');
const ENC={
 natureza:['Árvores frutíferas precisam de abelhas para polinizar as flores.','Folhas caídas viram adubo e deixam o solo fértil.','Plantar mudas perto do riacho protege a margem da erosão.','A raiz das árvores segura a terra quando chove forte.','Frutas maduras podem guardar sementes para plantar de novo.'],
 construcao:['Uma boa fundação deixa a casa firme no chão.','Telhados inclinados deixam a chuva escorrer.','Argila misturada com palha vira tijolo quando seca ao sol.','Construir longe da margem do rio evita enchentes em casa.','Janelas viradas para o sol deixam a casa clara e quente.'],
 carpintaria:['Galhos caídos podem virar madeira sem cortar árvores vivas.','Madeira seca é mais leve e racha menos.','Encaixes bem feitos seguram móveis sem pregos.','Lixar a madeira deixa a superfície lisa.','Cada tipo de madeira tem uma dureza diferente.'],
 pedra:['O granito é uma rocha muito dura, ótima para construir.','Pedras do riacho ficam arredondadas pela água.','Areia é feita de pedrinhas muito pequenas.','Cristais crescem devagar dentro das rochas.','Pedras guardam calor do sol durante o dia.'],
 culinaria:['Ferver a água deixa ela segura para beber.','Frutas cozidas com mel viram geleia.','O pão cresce porque o fermento solta gás.','Temperos com ervas deixam a comida mais gostosa.','Comer frutas variadas dá energia e saúde.'],
 ciencia:['O Sol é uma estrela e nos dá luz e calor.','A Lua muda de forma porque vemos partes iluminadas dela.','A água evapora, vira nuvem e volta como chuva.','A gravidade faz as frutas caírem das árvores.','As plantas usam a luz do Sol para fazer o próprio alimento.'],
 arte:['Misturar azul com amarelo faz verde.','Música é feita de ritmo, melodia e harmonia.','Pigmentos podem ser feitos com frutas e terra colorida.','Dançar junto deixa a comunidade feliz.','Poemas brincam com o som das palavras.'],
 saude:['Dormir bem ajuda o corpo a se recuperar.','Chá de camomila acalma e ajuda a descansar.','Lavar ferimentos com água limpa evita infecções.','Beber água todo dia mantém o corpo saudável.','Hortelã ajuda na digestão.'],
 defesa:['Raposas fogem de barulho e de luz.','Javalis atacam em linha reta; desviar para o lado é mais seguro.','Lobos andam em grupo e têm medo de fogo.','Uma cerca bem fechada protege a comida guardada.','Quem vigia de um lugar alto vê o perigo chegando mais cedo.'],
 agua:['Nascentes são onde os rios começam.','Manter as árvores na margem deixa a água do riacho limpa.','Peixes precisam de água limpa e com oxigênio.','A cachoeira mistura ar na água do rio.','Areia e carvão ajudam a filtrar a água.']
};
const TASK={
 natureza:{v:'colhendo frutas',spot:'fruta',topic:'como cultivar árvores frutíferas e colher no ponto certo',f:[['colhi frutas verdes','Fruta madura solta fácil do galho.'],['pisei numa mudinha','Mudinhas precisam de espaço e cuidado ao passar perto.'],['esqueci de regar a muda','Mudas novas precisam de água todos os dias.']]},
 construcao:{v:'fazendo tijolos',spot:'casa',topic:'como fazer tijolos de barro e construir paredes firmes',f:[['o tijolo rachou ao secar','Tijolo seca melhor à sombra, bem devagar.'],['a parede ficou torta','Um fio com uma pedrinha na ponta ajuda a deixar a parede reta.'],['coloquei água demais no barro','Barro bom tem consistência de massinha.']]},
 carpintaria:{v:'juntando galhos caídos',spot:'T',topic:'como trabalhar madeira sem cortar árvores vivas',f:[['peguei um galho podre','Galho bom é seco, firme e sem fungos.'],['a tábua rachou','Trabalhar a madeira a favor dos veios evita rachaduras.'],['bati o martelo na minha gelatina','Segurar o prego com uma pinça protege o corpo.']]},
 pedra:{v:'buscando pedras',spot:'C',topic:'como escolher e carregar pedras para construir',f:[['a pedra rolou ladeira abaixo','Pedras pesadas devem ser roladas com calma.'],['escolhi uma pedra que esfarela','Pedra boa para construir é dura e não esfarela.'],['cheguei perto demais do paredão','Perto do paredão é preciso olhar se há pedras soltas.']]},
 culinaria:{v:'cozinhando',spot:'cozinha',topic:'receitas simples com frutas da floresta',f:[['queimei a geleia','Fogo baixo e mexer sempre evita queimar.'],['a sopa ficou sem gosto','Provar enquanto cozinha ajuda a acertar o tempero.'],['misturei frutas que não combinam','Frutas doces combinam com um pouco de fruta azedinha.']]},
 ciencia:{v:'observando o mundo',spot:'biblioteca',topic:'como fazer experimentos e aprender observando a natureza',f:[['minha teoria estava errada','Testar uma ideia várias vezes mostra se ela é verdadeira.'],['anotei tudo misturado','Organizar as anotações ajuda a lembrar e comparar.'],['contei as estrelas e me perdi','Dividir um problema grande em partes facilita.']]},
 arte:{v:'criando arte',spot:'atelie',topic:'como fazer tintas naturais e criar músicas',f:[['a tinta escorreu','Tinta mais grossa escorre menos.'],['desafinei a canção','Ouvir com atenção antes de cantar ajuda a afinar.'],['misturei cores demais e virou marrom','Misturar poucas cores de cada vez mantém o brilho.']]},
 saude:{v:'colhendo ervas',spot:'T',topic:'ervas medicinais seguras e como usá-las',f:[['colhi a erva errada','Antes de colher, compare a folha com uma erva conhecida.'],['fiz o chá forte demais','Chá de ervas fica melhor fraquinho e com água quente, não fervendo.'],['esqueci de descansar','Descansar também faz parte de cuidar da saúde.']]},
 defesa:{v:'fazendo ronda',spot:'T',topic:'como proteger uma vila de animais selvagens sem machucá-los',f:[['me assustei com um barulho à toa','Nem todo barulho é perigo; olhar com calma antes de correr.'],['deixei um buraco na cerca','Conferir a cerca toda ajuda a achar os buracos.'],['dormi durante a vigia','Vigiar em turnos deixa todo mundo descansado.']]},
 agua:{v:'buscando água',spot:'W',topic:'como manter a água dos riachos limpa',f:[['peguei água turva','Água da parte que corre é mais limpa que a parada.'],['derrubei o balde no riacho','Andar devagar na margem molhada evita escorregar.'],['peguei água cheia de folhas','Tirar as folhas da nascente mantém a água limpa.']]}
};
const BUGS={
 grilo:{n:'grilo',c:'#7cb342',food:1.2,ag:.25,w:4,f:['o grilo pulou para longe','Grilos sentem a vibração do chão; chegar bem devagar ajuda.']},
 besouro:{n:'besouro',c:'#4e342e',food:1.6,ag:.08,w:3,f:['o besouro se escondeu debaixo de uma folha','Besouros se escondem sob folhas e cascas; vale olhar embaixo delas.']},
 gafanhoto:{n:'gafanhoto',c:'#9ccc65',food:1.8,ag:.32,w:2,f:['o gafanhoto deu um salto enorme','Gafanhotos saltam para a frente; chegar por trás funciona melhor.']},
 mariposa:{n:'mariposa',c:'#d7ccc8',food:1,ag:.38,w:2,fly:1,f:['a mariposa voou bem alto','Mariposas voam devagar ao entardecer, quando é mais fácil pegá-las.']},
 vagalume:{n:'vaga-lume',c:'#ffe066',food:2.2,ag:.45,w:1,fly:1,water:1,f:['o vaga-lume apagou e sumiu','Vaga-lumes piscam em ritmo; esperar a próxima piscada mostra onde estão.']}
};
TASK.caca={v:'caçando insetos',spot:'T',topic:'',f:[]};
const PRED={
 raposa:{n:'raposa',art:'uma',ele:'Ela',c:'#e07b39',hp:3,str:6,minN:1,w:5,leva:['frutas','insetos'],perda:.25,medo:0,f:['a raposa pegou uma fruta e correu','Raposas fogem de barulho e de luz; bater palmas espanta.']},
 javali:{n:'javali',art:'um',ele:'Ele',c:'#6d4c3d',hp:5,str:14,minN:3,w:3,leva:['madeira','tijolos','frutas'],perda:.2,medo:1,f:['o javali veio correndo direto em mim','Javalis atacam em linha reta; desviar para o lado é mais seguro.']},
 lobo:{n:'lobo',art:'um',ele:'Ele',c:'#8a8f99',hp:8,str:22,minN:6,w:1,leva:['refeicoes','insetos','frutas'],perda:.3,medo:3,f:['o lobo uivou e eu travei de medo','Lobos têm medo de fogo; uma tocha acesa ajuda a afastá-los.']}
};
const IDEAK=[
 ['caminho',/(rua|ruas|caminho|calcad|estrada|trilha|passarela|pavimento|asfalto)/],
 ['jardim',/(jardim|canteiro|flores|floreira)/],
 ['poco',/(poco|cisterna|caixa d)/],
 ['parque',/(parque|parquinho|balanco|escorrega|gangorra|playground)/],
 ['estatua',/(estatua|monumento|escultura|totem)/],
 ['coreto',/(coreto|banco|mesa|quiosque|palco)/],
 ['chafariz',/(chafariz|piscina|lago|espelho d)/],
 ['muro',/(muro|muralha|portao|paliçada|palicada)/],
 ['generico',/./]
];
const JOKES=['Por que o slime não briga com ninguém? Porque ele é muito molenga! Hihi!','O que o slime falou para a gelatina? “Prima, você treme igual a mim!”','Por que a árvore foi ao médico? Porque estava com dor de galho!','Qual é o peixe que cai do prédio? Aaaatum! Hihi!','O que a pedra falou para o riacho? “Pare de me lamber!”','Por que o vaga-lume é tão bom aluno? Porque ele é muito brilhante!'];
const FRUITC=['#e8433f','#ff9d2e','#f4d23c','#a24fd0'];
const WIKI={defesa:['Cerca','Torre de vigia','Espantalho','Lobo-cinzento','Javali'],natureza:['Fruticultura','Polinização','Adubo','Árvore frutífera','Compostagem'],construcao:['Tijolo','Adobe','Taipa de pilão','Telhado','Alvenaria'],carpintaria:['Carpintaria','Marcenaria','Madeira','Serrote'],pedra:['Granito','Rocha','Cantaria','Quartzo'],culinaria:['Geleia','Pão','Conservação de alimentos','Fermentação'],ciencia:['Método científico','Ciclo da água','Fotossíntese','Gravidade'],arte:['Pigmento','Melodia','Tinta','Escultura'],saude:['Planta medicinal','Camomila','Hortelã','Higiene'],agua:['Nascente','Mata ciliar','Filtração','Cachoeira']};

// ---- civilização: descobertas, eras, problemas e cultura ----
const ERAS=['Floresta','Aldeia','Vila','Cidade','Era Industrial','Era Moderna','Era Digital','Era Espacial'];
const ERAI=['🌳','🛖','🏡','🏙️','🏭','🚗','💻','🚀'];
// id:[nome, era, requisitos, domínio, custo, efeito]
const DISC={
 fogo:['Fogo',0,[],'culinaria',20,'Cozinhar e espantar bichos.'],
 ferramentas:['Ferramentas de pedra',0,[],'pedra',25,'Trabalhos mais rápidos.'],
 coleta:['Coleta organizada',0,[],'natureza',20,'Mais frutas colhidas.'],
 cordas:['Cordas de cipó',0,[],'carpintaria',25,'Amarrar, puxar e construir.'],
 agricultura:['Agricultura',1,['coleta'],'natureza',60,'Plantar de propósito: muito mais comida.'],
 ceramica:['Cerâmica',1,['fogo'],'construcao',60,'Potes para guardar comida e água.'],
 tijolo:['Tijolo cozido',1,['ceramica'],'construcao',80,'Casas mais firmes.'],
 roda:['Roda',1,['ferramentas','cordas'],'carpintaria',90,'Carroças e moinhos.'],
 ervas_med:['Ervas que curam',1,['coleta'],'saude',60,'Primeiros remédios.'],
 escrita:['Escrita',2,['ceramica'],'ciencia',150,'Guardar o saber em livros.'],
 irrigacao:['Irrigação',2,['agricultura'],'agua',140,'Água chegando às plantações.'],
 metalurgia:['Metalurgia',2,['fogo','ferramentas'],'pedra',170,'Ferramentas de metal.'],
 barco:['Barco',2,['cordas'],'agua',130,'Navegar pelo rio.'],
 musica:['Instrumentos musicais',2,['cordas'],'arte',120,'Festas mais alegres.'],
 matematica:['Matemática',3,['escrita'],'ciencia',300,'Contar, medir e planejar.'],
 engenharia:['Engenharia',3,['matematica','tijolo'],'construcao',380,'Prédios e diques.'],
 moinho_agua:['Moinho de água',3,['roda','irrigacao'],'agua',320,'Força do rio trabalhando.'],
 imprensa:['Imprensa',3,['escrita','metalurgia'],'ciencia',360,'Livros para todos.'],
 astronomia:['Astronomia',3,['matematica'],'ciencia',340,'Estudar as estrelas.'],
 saneamento:['Saneamento',3,['engenharia'],'saude',400,'Água limpa e menos doenças.'],
 vapor:['Máquina a vapor',4,['metalurgia','engenharia'],'ciencia',700,'Fábricas e trens.'],
 eletricidade:['Eletricidade',4,['vapor','matematica'],'ciencia',850,'Luz à noite em toda a vila.'],
 motor:['Motor',4,['vapor'],'carpintaria',800,'Carrinhos que andam sozinhos.'],
 vacinas:['Vacinas',4,['saneamento','imprensa'],'saude',750,'Proteção contra doenças.'],
 aviao:['Avião',5,['motor','engenharia'],'ciencia',1500,'Voar sobre a floresta.'],
 reciclagem:['Reciclagem',5,['saneamento','vapor'],'natureza',1300,'Nada vira lixo.'],
 energia_solar:['Energia solar',5,['eletricidade','astronomia'],'ciencia',1600,'Energia limpa do Sol.'],
 computador:['Computador',6,['eletricidade','matematica'],'ciencia',2600,'Máquinas que pensam rápido.'],
 internet:['Rede de computadores',6,['computador'],'ciencia',3000,'Todas as vilas conversando.'],
 cidade_verde:['Cidade verde',6,['energia_solar','reciclagem'],'natureza',3200,'Crescer sem ferir a floresta.'],
 robos:['Robozinhos ajudantes',6,['computador','motor'],'carpintaria',3400,'Ajudam nos trabalhos pesados.'],
 foguete:['Foguete',7,['aviao','computador'],'ciencia',6000,'Ir além do céu.'],
 satelite:['Satélite',7,['foguete'],'ciencia',7000,'Ver o mundo lá de cima.'],
 estacao_lunar:['Estação na Lua',7,['foguete','cidade_verde'],'construcao',9000,'Uma vila na Lua!']
};
const INV_A=['Moinho','Ponte','Lanterna','Jardim','Máquina','Torre','Barco','Robô','Estufa','Telescópio','Bicicleta','Balão','Trem','Farol','Relógio','Aqueduto','Painel','Ninho','Escada','Elevador'];
const INV_B=['solar','flutuante','de cristal','musical','de vento','que canta','gigante','de bolso','de mel','das estrelas','de folhas','saltitante','de gelatina','das nuvens','de orvalho','arco-íris','de luz','que dança','silencioso','mágico'];
const EVENTS={
 seca:{n:'Seca',i:'☀️',era:1,sol:'irrigacao',dur:900,d:'Pouca chuva: água e frutas rendem metade.'},
 praga:{n:'Praga nas plantações',i:'🐛',era:1,sol:'ervas_med',dur:700,d:'Bichinhos estragam as frutas.'},
 enchente:{n:'Enchente',i:'🌊',era:2,sol:'engenharia',dur:600,d:'O rio subiu e atrapalha os trabalhos.'},
 doenca:{n:'Gripe dos slimes',i:'🤧',era:3,sol:'vacinas',dur:800,d:'Muitos slimes espirrando e trabalhando devagar.'},
 poluicao:{n:'Poluição',i:'🏭',era:4,sol:'reciclagem',dur:1200,d:'Fumaça das fábricas faz mal às plantas.'},
 tempestade:{n:'Tempestade forte',i:'⛈️',era:0,sol:'engenharia',dur:400,d:'Ventania e chuva forte atrapalham o trabalho.'},
 chuva_meteoros:{n:'Chuva de meteoros',i:'☄️',era:7,sol:'satelite',dur:500,d:'Pedrinhas do céu assustam a vila.'},
 apagao:{n:'Apagão',i:'🔌',era:5,sol:'energia_solar',dur:500,d:'Falta energia e tudo fica mais lento.'}
};
const CULT=[['artistas','arte'],['inventores','ciencia'],['agricultores','natureza'],['navegantes','agua'],['construtores','construcao'],['curandeiros','saude'],['cozinheiros','culinaria']];
const VNAMES=['Vila Orvalho','Recanto Azul','Pedra Lisa','Vale das Gotas','Porto Riacho','Bosque Alto','Lagoa Clara','Colina do Sol','Ninho Verde','Campo Lume','Cachoeira Nova','Serra Gelatina'];
const SONGS=['Canção da Chuva','Ciranda do Riacho','Valsa das Gotinhas','Hino da Primeira Fogueira','Toada do Vaga-lume','Samba da Colheita','Cantiga da Lua','Baião do Moinho','Marcha dos Construtores','Acalanto da Floresta'];

const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const MAXS=120;
function h2(x,y,s){let n=(Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1442695041))|0;n=Math.imul(n^(n>>>13),1274126177);n^=n>>>16;return (n>>>0)/4294967296}
function vn(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=h2(xi,yi,s),b=h2(xi+1,yi,s),c=h2(xi,yi+1,s),d=h2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const fbm=(x,y,s)=>vn(x,y,s)*.65+vn(x*2.1,y*2.1,s+7)*.35;
const rx=y=>6+Math.round(Math.sin(y*.18)*2.5+Math.sin(y*.07+1)*3);
const ry=x=>9+Math.round(Math.sin(x*.15)*2+Math.sin(x*.05+2)*3);
const fmt=n=>n>=100?Math.floor(n).toString():n>=10?n.toFixed(0):n.toFixed(1).replace('.0','');
const total=s=>DK.reduce((a,d)=>a+(s.k[d]||0),0);
const level=s=>Math.floor(Math.sqrt(total(s)/4))+1;
function profOf(s){if(s.profD)return s.profD;if(s.aprD)return s.aprD;let best=null,bv=9.999;for(const d of DK)if((s.k[d]||0)>bv){bv=s.k[d];best=d}return best}
function profName(s){if(s.profN){const v=s.k[s.profD]||0;return (v<30?'Aprendiz de ':v<80?'':'Mestre ')+s.profN}if(s.apr&&s.aprN)return 'Aprendiz de '+s.aprN;const d=profOf(s);if(!d)return'Explorador curioso';const v=s.k[d],p=DOMS[d].p;return v<30?'Aprendiz de '+p:v<80?p:'Mestre '+p}
function detect(text){const t=' '+norm(text)+' ';const hits={};for(const d of DK)for(const w of DOMS[d].kws)if(t.includes(w))hits[d]=(hits[d]||0)+1;return hits}
const pick=a=>a[Math.floor(Math.random()*a.length)];
// --- segurança: limpa dados pessoais e palavrões, e barra temas impróprios ---
const BAD=/\b(porra|caralh\w*|merda|puta\w*|foda\w*|fod[ea]r?|buceta|viad\w*|arrombad\w*|fdp|vtnc|pqp|cuzao|desgraçad\w*|otari\w*|idiota|imbecil|bost\w*)\b/gi;
function clean(t){return String(t||'')
 .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'[removido]')
 .replace(/\b(?:https?:\/\/|www\.)\S+/gi,'[removido]')
 .replace(/\b[\w-]+\.(?:com|net|org|br|io|me|gg|app|xyz)(?:\/\S*)?\b/gi,'[removido]')
 .replace(/(?:\+?\d[\d\s().-]{7,}\d)/g,'[removido]')
 .replace(/@\w{2,}/g,'[removido]')
 .replace(BAD,m=>m[0]+'*'.repeat(Math.max(2,m.length-1)))}
const UNSAFE=/(morte|morre|mort[oa]s?\b|matou|matar|acidente|nuclear|radia|reator|guerra|bomba|arma\b|armas|assassin|homic|suic|crime|criminos|drog|sexo|sexual|estupr|terror|violen|tortur|massacre|explos|cadaver|evacua|abuso|sequestr|genocid|nazis|escrav|pornogr|alcool|cigarr|tabaco|aposta|cassino|politic|eleic|partido|religi|resid(uo|uos)\b|caucas|etni|racia|racis|colonizad|imigra|escravi|ditadur|militar|soldad|sociedade|populacao|economi|imposto|dinheiro)/;
function safeText(t){return !UNSAFE.test(norm(t))}
const STOP=new Set('para como porque quando onde qual quais quanto quantos quem voce voces sobre isso essa esse esta este aqui tudo muito mais menos pode podem fazer sabe saber tem tinha uma umas uns dos das nos nas com sem por que ele ela eles elas meu minha seu sua sim nao entao tambem ainda'.split(' '));
const words=t=>norm(t).replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>3&&!STOP.has(w));
// --- relógio do mundo: um dia = 300 passos (1 hora real) e cada estação dura 7 dias ---
const DAYSTEPS=300,SEASONS=[{n:'Primavera',i:'🌸',fr:1.1,bug:1.3},{n:'Verão',i:'☀️',fr:1.25,bug:1.2},{n:'Outono',i:'🍂',fr:.8,bug:.9},{n:'Inverno',i:'❄️',fr:.35,bug:.35}];
function clock(steps){const st=(steps||0)+DAYSTEPS*8/24,day=Math.floor(st/DAYSTEPS)+1,hour=(st%DAYSTEPS)/DAYSTEPS*24,si=Math.floor((day-1)/7)%4;return{day,hour,si,season:SEASONS[si],night:hour<6||hour>=19,dayOfSeason:(day-1)%7+1}}

function newState(){
 const now=Date.now();
 const S={v:2,seed:(Math.random()*1e9)|0,created:now,last:now,bounds:{x0:-14,y0:-14,x1:14,y1:12},slimes:[],buildings:[],planted:[],res:{frutas:10,madeira:4},log:[],nextId:1,steps:0};
 for(const k in RES)S.res[k]=S.res[k]||0;
 const s={id:S.nextId++,name:'Azulim',hue:210,gen:1,k:{},facts:[],chat:[],home:null,x:0,y:1,nextSplit:25,born:now,topic:'',w:{},ok:0,err:0};
 s.chat.push({r:'s',t:'Oi! Eu sou o Azulim. Acabei de acordar nesta floresta… Tem tantas árvores e um barulhinho de cachoeira! Me ensina coisas?',at:now});
 S.slimes.push(s);S.log.unshift({t:'Azulim acordou na clareira da floresta.',at:now});
 return S;
}

async function wikiSearch(q,s,d,opt){
 opt=opt||{};const M={safeText,words,DOMS,DK,detect,profOf};
 const api='https://pt.wikipedia.org/w/api.php?format=json&origin=*&';
 const get=async u=>{const r=await fetch(api+u,opt.headers?{headers:opt.headers}:{});if(!r.ok)throw new Error('wiki '+r.status);return r.json()};
 const sr=await get('action=query&list=search&srlimit=5&srsearch='+encodeURIComponent(q));
 const known=new Set(s.facts.map(f=>f.f));if(opt.seen)for(const x of opt.seen)known.add(x);
 const BAD=/telenovela|filme|série|serie de televisão|álbum|canção|single|banda|futebol|clube|desambiguação|episódio|jogo eletrônico|videogame|personagem|novela|reality|cantor|ator|atriz|anime|mangá/i;
 for(const hit of (sr.query&&sr.query.search)||[]){
  if(BAD.test(hit.title)||BAD.test((hit.snippet||'').replace(/<[^>]+>/g,'').slice(0,120)))continue;
  const ex=await get('action=query&prop=extracts&exintro=1&explaintext=1&pageids='+hit.pageid);
  const pg=Object.values((ex.query&&ex.query.pages)||{})[0];if(!pg)continue;
  const txt=(pg.extract||'').replace(/\s+/g,' ');
  if(!M.safeText(pg.title))continue;
  if(BAD.test(txt.slice(0,200)))continue;
  const all=txt.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú])/).map(x=>x.trim()).filter(x=>x.length>=40&&x.length<=230&&!/[{}=]/.test(x));
  if(!all.length||all.filter(x=>!M.safeText(x)).length>all.length*.25)continue;
  const qw=new Set(M.words(q+' '+(d?M.DOMS[d].kw:'')));
  const qOnly=new Set(M.words(q)),dk=new Set(M.DK.flatMap(k=>M.DOMS[k].kws));
  const hitW=(w,set)=>set.has(w)||[...set].some(y=>y.length>4&&w.startsWith(y.slice(0,5)));
  const rel=x=>{const ws=M.words(x);const nq=ws.filter(w=>hitW(w,qOnly)).length,nd=ws.filter(w=>hitW(w,dk)).length;return nq>=2||(nq>=1&&nd>=1)||(!qOnly.size&&nd>=2)};
  const sents=all.filter(x=>M.safeText(x)&&!known.has(x)&&rel(x));
  if(!sents.length)continue;
  if(!d){const h=M.detect(txt);d=Object.keys(h).sort((a,b)=>h[b]-h[a])[0]||M.profOf(s)||'ciencia'}
  const url='https://pt.wikipedia.org/wiki/'+encodeURIComponent(pg.title.replace(/ /g,'_'));
  return{title:pg.title,reply:`Fui até a grande biblioteca da internet e li sobre “${pg.title}”!`,learn:sents.slice(0,3).map(f=>({dominio:d,fato:f,fonte:url})),cands:sents.slice(0,8),dom:d,url,web:true};
 }
 return null;
}

function Engine(S){
 S.disc=S.disc||{};S.inv=S.inv||[];S.lib=S.lib||{};S.memorial=S.memorial||[];S.villages=S.villages||[];S.history=S.history||[];S.culture=S.culture||{songs:[],legends:[],fest:null};if(S.pol===undefined)S.pol=0;if(S.era===undefined)S.era=0;
 S.lang=S.lang||{games:0,wins:0,invented:0,dict:{},agreed:{},hist:[],first:null,grammar:0,fav:null};if(!S.profV1){S.profV1=1;S._needProf=1}for(const x of S.slimes)if(x.fala===undefined)x.fala=Math.min(40,8+level(x)*1.2);S.designs=S.designs||[];S.evo=S.evo||{hist:[],tries:0,wins:0};S.ideas=S.ideas||[];S.paths=S.paths||[];S.friends=S.friends||{};S.taught=S.taught||{};
 S.queue=S.queue||[];for(const x of S.slimes){const cap=Math.round(total(x)+40+S.slimes.length*3);if(!x.nextSplit||x.nextSplit>cap)x.nextSplit=cap}
 S.queue=S.queue||[];if(S.seasonIdx===undefined)S.seasonIdx=clock(S.steps).si;
 for(const x of S.slimes){x.facts=x.facts.filter(f=>safeText(f.f));x.chat=x.chat.filter(m=>m.r==='u'||safeText(m.t))}
 if(!S.privV1){S.privV1=1;// o chat público passa a guardar só o nome do visitante e um resumo curto
  S.ideasScanned=1;
  for(const x of S.slimes){x.chat=x.chat.filter(m=>m.pub||(m.r==='s'&&/(fonte: Wikipédia)|^Fui olhar pela floresta|^Oi! Eu sou/.test(m.t)));x.facts=x.facts.filter(f=>f.src||/^Lição/.test(f.f)||(ENC[f.d]||[]).includes(f.f)||/ ensinou como fazer /.test(f.f))}
  S.log=S.log.filter(l=>!/“[^”]*”\s*\((a pedido|porque alguém perguntou)/.test(l.t));S.queue=[];
 }
 S.bugs=S.bugs||[];S.threat=S.threat||0;S.alerta=S.alerta||0;if(S.pred===undefined)S.pred=null;S.bugId=S.bugId||1;S.res.insetos=S.res.insetos||0;
 const plantedSet=new Set(S.planted.map(p=>p[0]+','+p[1]));
 S.cut=S.cut||[];const cutSet=new Set(S.cut.map(p=>p[0]+','+p[1]));if(S.replantDue===undefined)S.replantDue=0;
 const tcache=new Map(),bAt=new Map();
 let fruitTrees=0,treeCount=0;
 function treeAt(x,y){const k=h2(x,y,S.seed+11);return{t:'T',kind:y<-10?(k<.2?'fruta':'pinho'):k<.32?'fruta':k<.72?'copa':'pinho',fc:FRUITC[Math.floor(k*1000)%4],sz:.85+h2(x,y,S.seed+5)*.35}}
 function baseTerrain(x,y){
  const s=S.seed,r0=Math.min(rx(y),rx(y+1)),r1=Math.max(rx(y),rx(y+1))+1,main=x>=r0&&x<=r1;
  if(y===-10||y===-9)return main?{t:'F'}:{t:'C'};
  const px=rx(-7)+.5;
  if(((x-px)/2.8)**2+((y+6.2)/1.7)**2<1)return{t:'W',pond:1};
  if(main)return{t:'W'};
  const a=ry(x),b=ry(x+1);
  if(y>=Math.min(a,b)&&y<=Math.max(a,b))return{t:'W'};
  const hv=h2(x,y,s+3);
  if(Math.hypot(x,y-1)<4.6)return{t:'G',fl:hv<.12};
  const n=fbm(x*.16,y*.16,s)+(y<-10?.16:0);
  if(n>.56||hv<.05)return treeAt(x,y);
  return{t:'G',fl:hv<.1,rk:y>-9&&y<-5&&hv>.92};
 }
 function T(x,y){const key=x+','+y;let t=tcache.get(key);if(!t){t=plantedSet.has(key)?treeAt(x,y):baseTerrain(x,y);if(t.t==='T'&&cutSet.has(key))t={t:'G',cut:1};if(t.t==='T'&&S.villages&&S.villages.length&&inZone(x,y))t={t:'G'};tcache.set(key,t)}return t}
 const isWet=t=>t.t==='W'||t.t==='F';
 const pathSet=new Set((S.paths||[]).map(p=>p[0]+','+p[1]));
 function indexB(){bAt.clear();for(const b of S.buildings)bAt.set(b.x+','+b.y,b)}
 function inB(x,y){const b=S.bounds;return x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1}
 function countTrees(){fruitTrees=0;treeCount=0;const b=S.bounds;for(let y=b.y0+1;y<b.y1;y++)for(let x=b.x0+1;x<b.x1;x++){const t=T(x,y);if(t.t==='T'){treeCount++;if(t.kind==='fruta')fruitTrees++}}}
 indexB();countTrees();
 function buildable(x,y){
  if(S.villages.length&&inZone(x,y))return false;
  if(!inB(x,y)||T(x,y).t!=='G'||pathSet.has(x+','+y))return false;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const t=T(x+dx,y+dy);if(isWet(t)||t.t==='C')return false;if(bAt.has((x+dx)+','+(y+dy)))return false}
  return true;
 }
 function freeSpots(limit){let n=0;const b=S.bounds;for(let y=b.y0+1;y<b.y1;y++)for(let x=b.x0+1;x<b.x1;x++)if(buildable(x,y)&&++n>=limit)return n;return n}
 // árvores perto da vila podem ser cortadas para dar lugar a construções, mas cada uma precisa ser replantada bem mais longe
 const hubXY=()=>{const h=S.buildings.find(b=>b.type==='praca');return h?{x:h.x,y:h.y}:{x:0,y:1}};
 const coreR=()=>6+Math.sqrt(S.buildings.length)*1.6;
 function clearable(x,y){
  if(S.villages.length&&inZone(x,y))return false;
  if(!inB(x,y)||T(x,y).t!=='T'||plantedSet.has(x+','+y))return false;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const t=T(x+dx,y+dy);if(isWet(t)||t.t==='C')return false;if(bAt.has((x+dx)+','+(y+dy)))return false}
  return true;
 }
 function cutTree(x,y,s){const k=x+','+y;S.cut.push([x,y]);cutSet.add(k);tcache.delete(k);S.replantDue++;S.cutTotal=(S.cutTotal||0)+1;add('madeira',8);countTrees();
  if(Math.random()<.25)log(`🪓 ${s?s.name:'Os construtores'} cortou uma árvore perto da vila para abrir espaço e prometeu replantar uma muda bem mais longe.`)}
 function replant(){
  if(S.replantDue<=0||(S.res.mudas||0)<1)return;const b=S.bounds,h=hubXY(),R=coreR()+6;
  for(let i=0;i<50;i++){const x=b.x0+1+Math.floor(Math.random()*(b.x1-b.x0-1)),y=b.y0+1+Math.floor(Math.random()*(b.y1-b.y0-1));
   if(Math.hypot(x-h.x,y-h.y)<R||T(x,y).t!=='G'||inZone(x,y)||pathSet.has(x+','+y))continue;
   if(S.buildings.some(bb=>Math.abs(bb.x-x)<=2&&Math.abs(bb.y-y)<=2))continue;
   const k=x+','+y;if(cutSet.has(k))continue;S.planted.push([x,y]);plantedSet.add(k);tcache.delete(k);S.replantDue--;S.res.mudas-=1;S.replanted=(S.replanted||0)+1;countTrees();
   if(S.replanted%25===0)log(`🌳 Os slimes já replantaram ${S.replanted} árvores longe da vila para cada árvore que cortaram. A floresta continua crescendo!`);return}
 }
 function findSpot(cx,cy,s){let best=null,bd=1e9,cb=null,cd=1e9;const b=S.bounds,h=hubXY(),R=coreR();for(let y=b.y0+1;y<b.y1;y++)for(let x=b.x0+1;x<b.x1;x++){const d=Math.hypot(x-cx,(y-cy)*1.2)+h2(x,y,S.seed+99)*1.5;
  if(d<cd&&S.replantDue<20&&Math.hypot(x-h.x,y-h.y)<R&&clearable(x,y)){cd=d;cb={x,y}}
  if(!buildable(x,y))continue;if(d<bd){bd=d;best={x,y}}}
  if(cb&&cd+3<bd){cutTree(cb.x,cb.y,s);if(buildable(cb.x,cb.y))return cb}
  return best}
 const home=s=>S.buildings.find(b=>b.id===s.home);
 const has=t=>S.buildings.some(b=>b.type===t);
 const cnt=t=>S.buildings.filter(b=>b.type===t).length;
 const add=(r,v)=>{S.res[r]=(S.res[r]||0)+v};
 function log(t){S.log.unshift({t,at:Date.now()});if(S.log.length>80)S.log.length=80}
 function pushChat(s,m){m.at=m.at||Date.now();s.chat.push(m);if(s.chat.length>20)s.chat=s.chat.slice(-20)}
 function addFact(s,d,f,src){if(s.facts.some(x=>x.f===f))return false;const o={d,f:String(f).slice(0,240)};if(src)o.src=src;s.facts.push(o);if(s.facts.length>40)s.facts.shift();return true}

 function gain(s,d,pts){
  if(!DOMS[d]||!(pts>0))return;
  const pn0=profName(s),l0=level(s);
  if(has('observatorio'))pts*=1.15;pts*=learnMult()*gLearn(s,d)*(1+dBonus('comunicacao')*.5);
  s.k[d]=Math.round(((s.k[d]||0)+pts)*100)/100;
  if(level(s)>l0&&level(s)%10===0)log(`${s.name} chegou ao nível ${level(s)}.`);
  if(total(s)>=s.nextSplit&&S.slimes.length<MAXS&&(S.steps||0)-(S.lastSplit??-1e9)>=4*S.slimes.length){S.lastSplit=S.steps||0;split(s)}
 }
 function split(s){
  s.nextSplit=Math.round(total(s)+40+S.slimes.length*3);
  const used=new Set(S.slimes.map(x=>x.name));
  let name=NAMES.find(n=>!used.has(n));if(!name){const suf=['do Riacho','da Colina','do Bosque','da Cachoeira','do Vale','da Lagoa','Júnior','Segundo'];for(const a of NAMES){for(const b of suf){if(!used.has(a+' '+b)){name=a+' '+b;break}}if(name)break}}name=name||('Slime '+S.nextId);
  const hue=Math.max(175,Math.min(290,s.hue+(Math.random()*50-25)));
  const c={id:S.nextId++,name,hue:Math.round(hue),gen:s.gen+1,k:{},facts:s.facts.slice(-3).map(f=>({...f})),chat:[],home:null,x:s.x+.6,y:s.y+.3,nextSplit:0,born:Date.now(),topic:'',w:{},ok:0,err:0};
  const inh=has('escola')?.3:.15,pm=profOf(s);for(const d of DK)if(s.k[d])c.k[d]=Math.round(s.k[d]*inh*(d===pm?.3:1)*10)/10;
  c.nextSplit=Math.round(total(c)+25);
  const cov=DK.map(d=>[d,S.slimes.filter(x=>profOf(x)===d).length]).sort((a,b)=>a[1]-b[1]||Math.random()-.5);c.w[cov[0][0]]=6;c.focus={d:cov[0][0],n:80};
  pushChat(c,{r:'s',t:`Oi! Eu nasci do ${s.name}! Lembro de umas coisinhas que ele sabia, mas quero aprender as minhas próprias. Acho que vou gostar de ${DOMS[cov[0][0]].n.toLowerCase()}!`});
  {const m=mateFor(s),h=inherit(s,m);c.g=h.g;c.brain=inheritBrain(s,m);inheritLex(s,c);c.fala=Math.round(Math.min(20,(s.fala||0)*.15*h.g.soc)*10)/10;c.par=[s.name,m?m.name:s.name];if(h.big)log(`${c.name} nasceu com uma mutação rara: ${GK.map(k=>[k,h.g[k]-genes(s)[k]]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).map(([k,v])=>(v>0?'mais ':'menos ')+{cur:'curioso',dil:'dedicado',cri:'criativo',soc:'amigável'}[k])[0]} que os pais!`)}
  c.bornStep=S.steps||0;c.life=Math.round(DAYSTEPS*(96+Math.random()*48));libBoost(c);
  S.slimes.push(c);
  log(`${s.name} atingiu ${Math.floor(total(s))} de conhecimento e se dividiu! Nasceu ${name}.`);
 }
 const canAfford=c=>Object.entries(c).every(([r,v])=>(S.res[r]||0)>=v);
 function qualifies(s,type){const b=B[type];if(b.tot&&total(s)<b.tot)return false;if(b.minN&&S.slimes.length<b.minN)return false;if(b.tech&&!known(b.tech))return false;if(b.needs&&!(b.needs==='caminho'?S.paths.length>=20:has(b.needs)))return false;const f=S.taught[type]?.6:1;return Object.entries(b.req).every(([d,v])=>(s.k[d]||0)>=v*f)}
 const facLimit=()=>1+Math.floor(S.slimes.length/25)+Math.max(0,(S.era||0)-5)*2;
 function build(s,type,by){
  const b=B[type];by=by||s;if(!qualifies(by,type)||!canAfford(b.cost))return false;
  let spot;
  if(b.home){const h=home(s);if(h&&B[h.type].lv>=b.lv)return false;if(b.lv>=4){const sorted=S.slimes.map(total).sort((x,y)=>y-x),rank=sorted.indexOf(total(s))/Math.max(1,sorted.length),cap=(rank<.25?7:rank<.5?6:rank<.75?5:4)+Math.min(3,Math.floor((S.futN||0)/3));if(b.lv>cap)return false}if(h){spot={x:h.x,y:h.y};S.buildings=S.buildings.filter(x=>x!==h)}}
  else if(cnt(type)>=Math.min(facLimit(),(b.max??99)))return false;
  if(!spot){const hh=home(s);spot=findSpot(hh?hh.x:0,hh?hh.y+1:1,s);if(!spot)return false}
  for(const[r,v]of Object.entries(b.cost))S.res[r]-=v;
  const nb={id:S.nextId++,type,x:spot.x,y:spot.y,owner:s.id,at:Date.now()};
  S.buildings.push(nb);if(b.home)s.home=nb.id;indexB();
  log(by!==s?`${by.name} ajudou ${s.name} a construir: ${b.n}.`:`${s.name} construiu: ${b.n}.`);return true;
 }
 function autoBuild(){
  for(const s of S.slimes)if(!home(s)){const f=S.buildings.find(b=>b.free&&B[b.type].home);if(f){f.free=0;f.owner=s.id;s.home=f.id}}
  const builders=S.slimes.slice().sort((a,b)=>(b.k.construcao||0)-(a.k.construcao||0)).slice(0,3);
  const hl=s=>{const h=home(s);return h?B[h.type].lv:0};
  for(const s of S.slimes.slice().sort((a,b)=>hl(a)-hl(b))){const h=home(s);for(const t of Object.keys(B).filter(t=>B[t].home).sort((a,b)=>B[b].lv-B[a].lv)){if(h&&B[h.type].lv>=B[t].lv)break;if(build(s,t))return;for(const bd of builders)if(bd!==s&&build(s,t,bd))return}}
  if(S.slimes.some(s=>!s.home))return;
  for(const t of Object.keys(B)){if(B[t].home||cnt(t)>=Math.min(facLimit(),(B[t].max??99)))continue;const s=S.slimes.find(x=>qualifies(x,t));if(s&&build(s,t))return}
 }
 function plantTree(){
  if(S.event&&S.event.k==='poluicao')return false;const b=S.bounds;if(treeCount>(b.x1-b.x0-1)*(b.y1-b.y0-1)*.3)return false;
  for(let i=0;i<60;i++){
   const x=b.x0+1+Math.floor(Math.random()*(b.x1-b.x0-1)),y=b.y0+1+Math.floor(Math.random()*(b.y1-b.y0-1));
   if(T(x,y).t!=='G'||Math.hypot(x,y-1)<5||inZone(x,y))continue;
   if(S.buildings.some(bb=>Math.abs(bb.x-x)<=2&&Math.abs(bb.y-y)<=2))continue;
   let tr=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(T(x+dx,y+dy).t==='T')tr++;
   if(tr<2)continue;
   S.planted.push([x,y]);plantedSet.add(x+','+y);tcache.delete(x+','+y);countTrees();return true;
  }
  return false;
 }
 function checkExpand(){
  const n=S.slimes.length,b=S.bounds,cL=S.vedgeL??b.x0,cR=S.vedgeR??b.x1,w=cR-cL,h=b.y1-b.y0;
  const gx=(l,r)=>{if(S.vedgeL!==undefined){S.vedgeL-=l;for(const v of S.villages)if(v.zone&&(v.side||1)<0){v.zone.x0-=l;v.zone.x1-=l}}if(S.vedgeR!==undefined){S.vedgeR+=r;for(const v of S.villages)if(v.zone&&(v.side||1)>0){v.zone.x0+=r;v.zone.x1+=r}}b.x0-=l;b.x1+=r;if(S.villages.length)tcache.clear()};
  // o mundo se alarga para os lados conforme a população cresce (e um pouco para cima e para baixo)
  const tw=Math.min(240,30+Math.round(n*.9)),th=Math.min(120,26+Math.round(n*.5));
  let grew=false;
  if(w<tw){gx(2,2);grew=true}
  if(h<th&&S.steps%9===0){b.y0-=1;b.y1+=1;grew=true}
  const want=has('ponte')?8+n*1.3:4+n;
  if(!grew&&freeSpots(want)<want&&w<240){gx(3,3);b.y0-=1;b.y1+=1;grew=true}
  if(grew){countTrees();if(!S.lastGrowLog||S.steps-S.lastGrowLog>150){S.lastGrowLog=S.steps;log('O mundo cresceu! Novas áreas de floresta foram descobertas nas laterais.')}}
 }
 function needs(){
  const n=S.slimes.length,r=S.res,nd={};for(const d of DK)nd[d]=0;
  if(r.frutas+(r.insetos||0)+r.refeicoes*2<n*6)nd.natureza+=2;
  if(r.madeira<15)nd.carpintaria+=1.5;
  if(r.pedra<12)nd.pedra+=1;
  if(r.agua<10)nd.agua+=.8;
  if(r.frutas>20&&r.refeicoes<n*2)nd.culinaria+=.8;
  if(S.slimes.some(x=>{const h=home(x);return!h||B[h.type].lv<2}))nd.construcao+=1;
  {const ck=clock(S.steps);if(ck.si===2){nd.culinaria+=1.5;nd.natureza+=.5}if(ck.si===3&&r.frutas+r.refeicoes<n*8)nd.culinaria+=1}
  if(S.threat>0)nd.defesa+=Math.min(3,S.threat);if(S.pred)nd.defesa+=2;
  if(n>=3){const cov=new Set(S.slimes.map(profOf));for(const d of DK)if(!cov.has(d))nd[d]+=1}
  return nd;
 }
 function chooseDomain(s,nd){
  if(s.focus&&s.focus.n>0){s.focus.n--;if(!s.focus.n)delete s.focus;return s.focus?s.focus.d:chooseDomain(s,nd)}
  if(s.profD&&Math.random()<.7)return s.profD;if(s.aprD&&Math.random()<.7)return s.aprD;
  const sc=brainScores(s,nd),gg=genes(s);let tot=0;const ws=DK.map(d=>{const w=Math.exp(Math.max(-20,Math.min(20,sc[d])))*Math.pow(s.w[d]||1,.3)*(gg.gd[d]||1);tot+=w;return w});
  let x=Math.random()*tot;for(let i=0;i<DK.length;i++){x-=ws[i];if(x<=0)return DK[i]}return DK[0];
 }
 function spotFor(s,want){
  const h=home(s),cx=h?h.x:0,cy=h?h.y+1:1;
  if(B[want]){const bs=S.buildings.filter(x=>x.type===want);if(bs.length){const b=Math.random()<.6?bs.slice().sort((p,q)=>Math.hypot(p.x-cx,p.y-cy)-Math.hypot(q.x-cx,q.y-cy))[0]:pick(bs);for(let i=0;i<8;i++){const x=b.x+Math.random()*3-1.5,y=b.y+.9+Math.random()*2-.8;if(inB(Math.round(x),Math.round(y))&&!isWet(T(Math.round(x),Math.round(y))))return{x,y}}return{x:b.x+.1,y:b.y+.9}}}
  if(want==='casa'||want==='cozinha'||want==='biblioteca'||want==='atelie')return{x:cx+(Math.random()*3-1.5),y:cy+(Math.random()*2-1)};
  for(let i=0;i<50;i++){const r=3+i*.15,x=Math.round(cx+(Math.random()*2-1)*r),y=Math.round(cy+(Math.random()*2-1)*r);const t=T(x,y);
   const ok=want==='fruta'?(t.t==='T'&&t.kind==='fruta'):want==='W'?t.t==='W':want==='C'?t.t==='C':t.t==='T';
   if(!ok)continue;for(const[dx,dy]of[[0,1],[1,0],[-1,0],[0,-1]]){const n=T(x+dx,y+dy);if(n.t==='G'&&inB(x+dx,y+dy))return{x:x+dx,y:y+dy}}}
  return{x:cx+(Math.random()*4-2),y:cy+(Math.random()*3-1.5)};
 }
 function doTask(s,nd,last){
  const d=chooseDomain(s,nd);s.w[d]=s.w[d]||1;
  if(last){const sp=spotFor(s,TASK[d].spot);s.x=Math.round(sp.x*100)/100;s.y=Math.round(sp.y*100)/100;s.task=d}
  const sk=s.k[d]||0,gd=genes(s).dil,r=(1+3*sk/(sk+400))*techMult(d)*Math.sqrt(gd)*(1+dBonus('transporte')*.5)*(d==='natureza'?1+dBonus('cultivo'):1),mult=has('biblioteca')?1.25:1;
  if(d==='culinaria'&&S.res.frutas<1&&S.res.insetos<1){s.w[d]=Math.max(.2,s.w[d]-.3);return}
  let p=.3+.62*sk/(sk+25)+Math.min(.08,(S.res.ferramentas||0)*.004)-((S.res.frutas+S.res.refeicoes+S.res.insetos)<=.01?.12:0);
  if(d==='saude'||d==='ciencia'||d==='arte')p+=.05;p+=(gd-1)*.12;
  if(Math.random()<p){
   let txt='';const hz=has('horta')?1.3:1;
   if(d==='natureza'){const v=2.4*Math.min(1.7,Math.pow(r,.25))*hz;add('frutas',v);add('mudas',.3);txt=`+${fmt(v)} frutas`}
   else if(d==='construcao'){const v=1.2*r;add('tijolos',v);txt=`+${fmt(v)} tijolos`}
   else if(d==='carpintaria'){if(has('oficina')&&S.res.madeira>=4&&Math.random()<.4){S.res.madeira-=3;add('ferramentas',1);txt='fiz uma ferramenta!'}else{const v=2*r;add('madeira',v);txt=`+${fmt(v)} madeira`}}
   else if(d==='pedra'){const v=1.6*r;add('pedra',v);txt=`+${fmt(v)} pedras`}
   else if(d==='culinaria'){const fr=S.res.frutas>=1,f=Math.min(fr?S.res.frutas:S.res.insetos,2);if(fr)S.res.frutas-=f;else S.res.insetos-=f;const v=f*(has('cozinha')?1.6:1.2)*(has('moinho')?1.2:1)*Math.min(1.4,Math.sqrt(r));add('refeicoes',v);txt=fr?`+${fmt(v)} refeições`:`espetinho de inseto! +${fmt(v)} refeições`}
   else if(d==='ciencia'){const o=S.slimes.filter(x=>x!==s);if(o.length){const t=pick(o);for(let q=0;q<(s.prof==='professor'?3:1);q++)gain(q?pick(o):t,profOf(t)||'ciencia',.35*mult*genes(s).soc);txt=`ensinei algo a ${t.name}!`}else{gain(s,'ciencia',.2);txt='descobri algo!'}}
   else if(d==='arte'){const v=.7*r*(has('atelie')?2:1);add('arte',v);txt=`+${fmt(v)} arte`}
   else if(d==='saude'){if(has('enfermaria')&&S.res.ervas>=2&&Math.random()<.5){S.res.ervas-=2;add('remedios',1);txt='fiz um remédio!'}else{const v=1.3*r;add('ervas',v);txt=`+${fmt(v)} ervas`}}
   else if(d==='defesa'){const v=1*r;S.alerta=Math.min(30,S.alerta+v);if(S.pred){S.pred.hp-=.5;txt='ajudei a espantar o bicho!'}else txt='ronda feita, tudo seguro'}
   else if(d==='agua'){const v=2.5*r*(has('fonte')?1.5:1);add('agua',v);txt=`+${fmt(v)} água`}
   s.ok++;s.w[d]+=.5;brainLearn(s,d,true,nd);gain(s,d,.15*mult);
   if(last)s.say='Consegui! '+txt;
  }else{
   const f=pick(TASK[d].f);
   s.err++;s.w[d]=Math.max(.2,s.w[d]-.2);s.lastFail=d;brainLearn(s,d,false,nd);gain(s,d,.25*mult);
   if(last)s.say='Ops… '+f[0]+'.';
   if(Math.random()<.5&&addFact(s,d,'Lição: '+f[1])&&(S.slimes.length<25||Math.random()<.12))log(`${s.name} errou (“${f[0]}”) e aprendeu: ${f[1]}`);
  }
  for(const k in s.w)s.w[k]=Math.round(s.w[k]*100)/100;
 }
 function spawnBugs(){
  for(let r=0;r<1+Math.floor(S.slimes.length/15);r++)spawnBug(r===0);
 }
 function spawnBug(first){
  const n=S.slimes.length,cap=Math.min(60,4+Math.floor(n/2)+Math.floor(treeCount/40));
  if(first){for(const b of S.bugs)b.age++;S.bugs=S.bugs.filter(b=>b.age<60)}
  const ck=clock(S.steps);
  if(S.bugs.length>=cap*Math.min(1,ck.season.bug)||Math.random()>.45*ck.season.bug)return;
  const bw=q=>BUGS[q].w*(BUGS[q].fly?(ck.night?3:.6):(ck.night?.5:1));
  let tw=0;for(const k in BUGS)tw+=bw(k);let x0=Math.random()*tw,k='grilo';for(const q in BUGS){x0-=bw(q);if(x0<=0){k=q;break}}
  const bb=S.bounds;
  for(let i=0;i<40;i++){
   const x=bb.x0+1+Math.floor(Math.random()*(bb.x1-bb.x0-1)),y=bb.y0+1+Math.floor(Math.random()*(bb.y1-bb.y0-1));
   if(T(x,y).t!=='G'||bAt.has(x+','+y))continue;
   let ok=false;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]]){const t=T(x+dx,y+dy);if(BUGS[k].water?(t.t==='W'):(t.t==='T')){ok=true;break}}
   if(!ok)continue;
   S.bugs.push({id:S.bugId++,k,x:Math.round((x+Math.random()*.6-.3)*100)/100,y:Math.round((y+Math.random()*.6-.3)*100)/100,age:0});return;
  }
 }
 function hunt(s,last){
  const h=home(s),cx=h?h.x:s.x,cy=h?h.y:s.y;
  let bug=null,bd=1e9;for(const b of S.bugs){const d=Math.hypot(b.x-cx,b.y-cy)+Math.random()*6;if(d<bd){bd=d;bug=b}}
  if(!bug)return false;
  const K=BUGS[bug.k],sk=s.k.natureza||0,mult=has('biblioteca')?1.25:1;
  if(last){s.x=Math.round((bug.x-.4)*100)/100;s.y=bug.y;s.task='caca'}
  const p=Math.max(.12,Math.min(.92,.32+.55*sk/(sk+20)-K.ag*.6+level(s)*.01));
  if(Math.random()<p){
   S.bugs.splice(S.bugs.indexOf(bug),1);
   const v=K.food*(1+Math.min(1,sk/80));add('insetos',v);
   s.ok++;s.caught=(s.caught||0)+1;gain(s,'natureza',.12*mult);
   if(last)s.say=`Peguei um ${K.n}! +${fmt(v)} de comida`;
   if(s.caught===1||s.caught%100===0)log(s.caught===1?`${s.name} caçou o primeiro inseto: um ${K.n}!`:`${s.name} já caçou ${s.caught} insetos.`);
  }else{
   bug.x=Math.round((bug.x+Math.random()*2-1)*100)/100;bug.y=Math.round((bug.y+Math.random()*2-1)*100)/100;
   s.err++;gain(s,'natureza',.2*mult);
   if(last)s.say='Ops… '+K.f[0]+'.';
   if(Math.random()<.5&&addFact(s,'natureza','Lição: '+K.f[1])&&(S.slimes.length<25||Math.random()<.12))log(`${s.name} errou (“${K.f[0]}”) e aprendeu: ${K.f[1]}`);
  }
  return true;
 }
 function predEdge(){
  const b=S.bounds;
  for(let i=0;i<40;i++){const side=Math.floor(Math.random()*4);let x,y;
   if(side<2){x=side?b.x1-1:b.x0+1;y=b.y0+1+Math.floor(Math.random()*(b.y1-b.y0-1))}else{y=side===2?b.y0+1:b.y1-1;x=b.x0+1+Math.floor(Math.random()*(b.x1-b.x0-1))}
   const t=T(x,y);if(t.t==='G'||t.t==='T')return{x,y}}
  return null;
 }
 function predSpawn(){
  const n=S.slimes.length;
  const nt=clock(S.steps).night;let ch=.0025*(1+Math.min(n,24)/12)*(nt?1.8:.6);if(has('fogueira'))ch*=nt?.4:.7;if(has('farol')&&nt)ch*=.5;
  if(Math.random()>ch)return;
  const ks=Object.keys(PRED).filter(k=>n>=PRED[k].minN);let tw=0;for(const k of ks)tw+=PRED[k].w;let x=Math.random()*tw,k=ks[0];for(const q of ks){x-=PRED[q].w;if(x<=0){k=q;break}}
  const e=predEdge();if(!e)return;
  S.pred={k,x:e.x,y:e.y,age:0,hp:PRED[k].hp};
  log(has('torre')?`A torre de vigia avistou ${PRED[k].art} ${PRED[k].n} chegando! Todos em alerta.`:`${PRED[k].art[0].toUpperCase()+PRED[k].art.slice(1)} ${PRED[k].n} apareceu na beira da floresta…`);
 }
 function predStep(last){
  const P=S.pred,K=PRED[P.k];P.age++;
  const h=S.buildings.length?S.buildings[Math.floor(Math.random()*S.buildings.length)]:{x:0,y:1};
  const dx=h.x-P.x,dy=h.y-P.y,d=Math.hypot(dx,dy)||1,m=Math.min(d,1.5);P.x=Math.round((P.x+dx/d*m)*100)/100;P.y=Math.round((P.y+dy/d*m)*100)/100;
  const torre=has('torre'),fog=has('fogueira'),cer=cnt('cerca');
  const free=S.slimes.filter(s=>!(s.scared>0)).sort((a,b)=>(b.k.defesa||0)-(a.k.defesa||0));
  const defs=free.filter((s,i)=>profOf(s)==='defesa'||i<1||Math.random()<(torre?.55:.25)).slice(0,torre?5:3);
  const mult=has('biblioteca')?1.25:1;
  for(const s of defs){
   const sk=s.k.defesa||0;
   const p=Math.max(.08,Math.min(.9,.15+.6*sk/(sk+20)+(cer?.06+.03*Math.min(3,cer):0)+(fog?.1:0)+(torre?.05:0)+S.alerta*.004-K.str*.01));
   if(last){s.x=Math.round((P.x+(Math.random()*2-1))*100)/100;s.y=Math.round((P.y+(Math.random()*1.4-.7))*100)/100;s.task='defesa'}
   if(Math.random()<p){P.hp-=1+sk/25;gain(s,'defesa',.25*mult);s.ok++;if(last)s.say=pick(['Xô, xô! Vai embora!','Fiquem atrás de mim!','Aqui não, bicho!'])}
   else{gain(s,'defesa',.35*mult);s.err++;if(last)s.say='Ops… '+K.f[0]+'.';if(Math.random()<.5&&addFact(s,'defesa','Lição: '+K.f[1])&&(S.slimes.length<25||Math.random()<.12))log(`${s.name} errou (“${K.f[0]}”) e aprendeu: ${K.f[1]}`)}
   if(P.hp<=0){
    for(const x of defs)gain(x,'defesa',.6*mult);
    log(`${defs.map(x=>x.name).slice(0,3).join(', ')}${defs.length>3?' e outros':''} espantaram ${K.art} ${K.n}! ${K.ele} voltou para o fundo da floresta.`);
    S.threat=Math.max(0,S.threat-.5);S.pred=null;return defs;
   }
  }
  if(P.age<(torre?7:5))return defs;
  // ataque
  const prot=Math.min(.75,(cer?.3+.1*Math.min(3,cer-1):0)+(fog?.1:0));
  const lost=[];
  for(const r of K.leva){const v=(S.res[r]||0)*K.perda*(1-prot);if(v>=.5){S.res[r]-=v;lost.push(`${fmt(v)} de ${RES[r].toLowerCase()}`)}}
  const nScare=Math.max(0,Math.round(K.medo*(1-prot)));const sc=[];
  for(let i=0;i<nScare&&i<free.length;i++){const s=pick(free);if(!(s.scared>0)){s.scared=12;sc.push(s.name);if(last)s.say='Que medo! Vou ficar quietinho um pouco…'}}
  for(const s of S.slimes){gain(s,'defesa',.8*mult);addFact(s,'defesa','Lição: '+K.f[1])}
  S.threat=Math.min(6,S.threat+1.5+K.medo*.5);
  log(`${K.art[0].toUpperCase()+K.art.slice(1)} ${K.n} atacou a vila${lost.length?' e levou '+lost.join(', '):''}${sc.length?'. Ficaram assustados: '+sc.join(', '):''}${prot?' (as proteções ajudaram)':''}. Ninguém se machucou, e todos aprenderam a se defender melhor.`);
  S.pred=null;return defs;
 }
 function upgrade(){
  const cand=S.buildings.filter(b=>B[b.type]&&!B[b.type].home&&b.type!=='custom'&&b.type!=='obra'&&b.type!=='design'&&(b.nv||1)<5);if(!cand.length)return;
  const b=pick(cand),T0=B[b.type],nv=b.nv||1,cost={};for(const[r,v]of Object.entries(T0.cost))cost[r]=Math.round(v*Math.pow(2,nv)*1.5);
  if(!canAfford(cost))return;
  const s=S.slimes.find(x=>Object.entries(T0.req).every(([d,v])=>(x.k[d]||0)>=v*(1+nv*.6)));if(!s)return;
  for(const[r,v]of Object.entries(cost))S.res[r]-=v;b.nv=nv+1;
  log(`${s.name} melhorou ${T0.n} para o nível ${b.nv}.`);
 }
 function market(){
  const ks=['madeira','pedra','tijolos','ervas','agua'],need={madeira:1,pedra:1,tijolos:.8,ervas:.5,agua:.8};
  const sc=ks.map(k=>[k,(S.res[k]||0)/need[k]]).sort((a,b)=>a[1]-b[1]);const lo=sc[0],hi=sc[sc.length-1];
  if(hi[1]>lo[1]*3&&hi[1]>50){const v=(S.res[hi[0]]||0)*.04;S.res[hi[0]]-=v;add(lo[0],v*.8*need[lo[0]]/need[hi[0]])}
 }
 const vbonus=()=>Math.min(.8,S.buildings.reduce((a,b)=>a+((b.nv||1)-1)*.01+(b.type==='custom'?.01:0)+(b.type==='estabulo'?.02*(b.nv||1):0)+(b.type==='garagem'?.03*(b.nv||1):0),0)+(S.paths.length>=20?.05:0));
 // ---- construções inventadas a partir da conversa ----
 function ideaFrom(text){
  const t=norm(text).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ');
  const sing=w=>w.length>4&&w.endsWith('s')?w.slice(0,-1):w;
  const cap=x=>x.charAt(0).toUpperCase()+x.slice(1);
  const orig=ws=>{let nome=ws.join(' ');const ow=String(text).split(/\s+/).map(w=>w.replace(/[^\p{L}\p{N}-]/gu,'')).filter(Boolean),nw=ow.map(w=>norm(w));for(let i=0;i<=nw.length-ws.length;i++){if(ws.every((w,j)=>nw[i+j]===w)){nome=ow.slice(i,i+ws.length).join(' ').toLowerCase();break}}return nome};
  const known=ws=>{const w0=sing(ws[0]);for(const[k,b]of Object.entries(B)){if(k==='custom')continue;const bn=norm(b.n).split(' ').map(sing);if(bn.includes(w0)||(b.kw&&b.kw.split(' ').map(sing).includes(w0))||k===w0)return{type:k,nome:b.n}}if(/^(casa|predio|edificio|cabana)$/.test(w0))return{type:w0==='predio'||w0==='edificio'?'predio':'cabana',nome:w0};return null};
  // ruas e caminhos são reconhecidos mesmo sem verbo
  const pm=t.match(/\b((?:ruas?|caminhos?|calcadas?|estradas?|trilhas?|passarelas?)(?: e (?:ruas?|caminhos?|calcadas?|estradas?|trilhas?))?(?: de (?:pedra|pedras|tijolo|tijolos|madeira|terra))?)\b/);
  if(pm&&/(caminh|rua|calcad|estrad|trilh|passarel)/.test(pm[1])){const ws=pm[1].split(' ');if(!S.ideas.some(i=>i.kind==='caminho'))return{kind:'caminho',nome:cap(orig(ws))}}
  const stop=new Set('para que com e na no nas nos perto ao em porque pra pois aqui ali la entre sobre ate onde quando se mas muito bem bonito bonita grande pequeno pequena alto alta'.split(' '));
  const bad=new Set('tijolo tijolos madeira pedra pedras comida agua equipe equipes espaco espacos coisa coisas tudo algo isso isto melhor melhores amigos amigo voce voces ele ela parte trabalho tarefa sobre mais novo nova uns umas'.split(' '));
  const re=/\b(construir|construam|construa|construindo|fazer|facam|faca|criar|criem|crie|montar|montem|erguer|ergam|levantar|inventar)\s+((?:(?:um|uma|uns|umas|o|a|os|as|mais|novos?|novas?|pequenos?|pequenas?|grandes?)\s+)*)([a-z0-9 ]{3,60})/g;
  let m,fallback=null;
  while((m=re.exec(t))){
   const ws=[];for(const w of m[3].trim().split(/\s+/)){if(stop.has(w))break;ws.push(w);if(ws.length>=4)break}
   while(ws.length&&['de','da','do','das','dos'].includes(ws[ws.length-1]))ws.pop();
   if(!ws.length||ws.join('').length<3||bad.has(ws[0]))continue;
   const nome=orig(ws);if(!safeText(nome))continue;
   const k=known(ws);if(k)return k;
   const kind=IDEAK.find(([k2,re2])=>re2.test(nome))[0];
   if(kind!=='generico')return{kind,nome:cap(nome)};
   if(!fallback)fallback={kind,nome:cap(nome)};
  }
  return fallback;
 }
 let lastIdea=null;
 function teachIdea(s,author,text){
  const id=ideaFrom(text);if(!id)return null;lastIdea=id.type?B[id.type].n:id.nome;
  if(id.type){S.taught[id.type]=1;addFact(s,'construcao',`${author} ensinou como fazer ${B[id.type].n.toLowerCase()}.`);
   const done=has(id.type);return done?`A gente já tem ${B[id.type].n.toLowerCase()} aqui! Mas com o que você contou vou fazer ainda melhor.`:`${B[id.type].n}! Eu já tinha ouvido falar… Com a sua explicação vai ficar mais fácil aprender a construir. Quando eu souber o bastante, vou fazer!`}
  if(S.ideas.some(i=>norm(i.nome)===norm(id.nome))){const i=S.ideas.find(i=>norm(i.nome)===norm(id.nome));i.prog=(i.prog||0)+3;return i.done?`${i.nome}? Já sei fazer! Vou fazer mais um quando sobrar material.`:`Estou praticando ${i.nome.toLowerCase()}! Com essa dica avancei mais um pouco.`}
  if(S.ideas.length>=24)S.ideas.shift();
  S.ideas.push({id:S.nextId++,nome:id.nome,kind:id.kind,prog:2,done:false,by:s.id,autor:author});
  log(`${author} ensinou ${s.name} a ideia de construir: ${id.nome.toLowerCase()}.`);
  return pick([`Uau, ${id.nome.toLowerCase()}! Nunca construí isso. Vou juntar material, treinar com os construtores e tentar fazer!`,`Que ideia boa! ${id.nome}… Já estou imaginando como vai ficar. Vou começar a praticar agora mesmo!`,`Ninguém aqui sabia fazer ${id.nome.toLowerCase()}. Vou ser o primeiro a tentar! Depois você vem ver?`]);
 }
 function makePaths(limit){
  const hub=S.buildings.find(b=>b.type==='praca')||S.buildings[0];if(!hub)return 0;
  let add=0;const put=(x,y)=>{const k=x+','+y;if(pathSet.has(k)||bAt.has(k)||!inB(x,y))return;const t=T(x,y);if(t.t!=='G')return;pathSet.add(k);S.paths.push([x,y]);add++};
  const tg=S.buildings.filter(b=>b.type!=='ninho').sort((a,b)=>Math.hypot(a.x-hub.x,a.y-hub.y)-Math.hypot(b.x-hub.x,b.y-hub.y));
  for(const b of tg){if(pathSet.has(b.x+','+(b.y+1)))continue;let x=hub.x,y=hub.y+1;const tx=b.x,ty=b.y+1;while(x!==tx){x+=Math.sign(tx-x);put(x,y)}while(y!==ty){y+=Math.sign(ty-y);put(x,y)}if(add>=limit)break}
  return add;
 }
 function workIdeas(){
  for(const i of S.ideas){
   const b=S.slimes.slice().sort((a,c)=>(c.k.construcao||0)-(a.k.construcao||0))[0];if(!b)return;
   const sk=b.k.construcao||0;
   if(!i.done){i.prog=Math.round(((i.prog||0)+.5+sk/200)*100)/100;
    if(i.prog>=12){const cost={madeira:20,pedra:25};if(!canAfford(cost))continue;for(const[r,v]of Object.entries(cost))S.res[r]-=v;i.done=true;
     if(i.kind==='caminho'){makePaths(60);log(`${b.name} aprendeu a fazer ${i.nome.toLowerCase()} (ideia de ${i.autor}) e começou a ligar as casas da vila!`)}
     else{const sp=findSpot(0,1);if(sp){S.buildings.push({id:S.nextId++,type:'custom',kind:i.kind,nome:i.nome,x:sp.x,y:sp.y,owner:b.id,at:Date.now()});indexB()}log(`${b.name} aprendeu a construir ${i.nome.toLowerCase()} (ideia de ${i.autor}) e fez o primeiro!`)}
     addFact(b,'construcao',`Aprendi a fazer ${i.nome.toLowerCase()}.`);gain(b,'construcao',3);}
   }else if(i.kind==='caminho'){makePaths(8)}
   else if(Math.random()<.15&&S.buildings.filter(x=>x.type==='custom'&&x.nome===i.nome).length<1+Math.floor(S.slimes.length/20)&&canAfford({madeira:30,pedra:30})){const sp=findSpot((Math.random()*2-1)*S.slimes.length,1);if(sp){S.res.madeira-=30;S.res.pedra-=30;S.buildings.push({id:S.nextId++,type:'custom',kind:i.kind,nome:i.nome,x:sp.x,y:sp.y,owner:b.id,at:Date.now()});indexB();log(`${b.name} construiu mais um(a) ${i.nome.toLowerCase()}.`)}}
  }
 }
 // =================== CIVILIZAÇÃO ===================
 const COSTM=8;
 const day=()=>clock(S.steps).day;
 const yearOf=d=>Math.floor((d-1)/28)+1;
 function hist(t){S.history.unshift({d:day(),t});if(S.history.length>300)S.history.length=300}
 const known=id=>id&&id.startsWith&&id.startsWith('fut')?(S.futN||0)>=+id.slice(3):!!S.disc[id];
 function grant(id){if(!DISC[id]||S.disc[id])return;for(const r of DISC[id][2])grant(r);S.disc[id]=day()}
 const dcost=id=>Math.round(DISC[id][4]*COSTM*(1+DISC[id][1]*1.2));
 const invCost=()=>Math.round(250000*Math.pow(1.1,S.invN||0));
 function eraName(i){if(i<ERAS.length)return ERAS[i];const k=i-ERAS.length;return k===0?'Era Estelar':k===1?'Era Galáctica':'Era Cósmica '+(k-1)}
 const eraIcon=i=>i<ERAI.length?ERAI[i]:'🌌';
 function calcEra(){
  let e=0;for(let i=0;i<ERAS.length;i++){const ids=Object.keys(DISC).filter(k=>DISC[k][1]===i);const kn=ids.filter(known).length;if(kn>=Math.ceil(ids.length*.6))e=i;else break}
  if(Object.keys(DISC).every(known))e=ERAS.length-1+1+Math.floor(((S.invN||0)+(S.futN||0))/8);
  return e;
 }
 function available(){return Object.keys(DISC).filter(k=>!known(k)&&DISC[k][2].every(known))}
 function pickTarget(){
  const av=available();
  if(S.event&&!S.event.soft&&EVENTS[S.event.k]&&av.includes(EVENTS[S.event.k].sol))return EVENTS[S.event.k].sol;
  if(!av.length)return Object.keys(DISC).every(known)?(Math.random()<.65?'fut':'inv'):null;
  av.sort((a,b)=>dcost(a)-dcost(b));return pick(av.slice(0,2));
 }
 const TM={natureza:['coleta','agricultura','irrigacao','moinho_agua','cidade_verde'],construcao:['tijolo','engenharia'],culinaria:['fogo','ceramica'],saude:['ervas_med','saneamento','vacinas'],arte:['musica'],agua:['barco','moinho_agua'],carpintaria:['roda','motor'],pedra:['roda','metalurgia'],ciencia:['escrita','imprensa','computador'],defesa:['fogo','metalurgia']};
 function techMult(d){let m=1+futBonus(d);for(const id of TM[d]||[])if(known(id))m+=.15;m*=eventMult(d);return m}
 function techAll(){let m=1;for(const id of ['ferramentas','metalurgia','robos','eletricidade'])if(known(id))m+=.05;m+=.25*Math.log2(1+(S.invN||0))+obraEf('trabalho')*.1;return m}
 const learnMult=()=>1+['escrita','imprensa','computador','internet'].filter(known).length*.08+obraEf('saber')*.1;
 function eventMult(d){
  const e=S.event&&EVENTS[S.event.k]?S.event.k:null;if(!e)return 1;const m=eventRaw(e,d);return S.event.soft?1-(1-m)*.3:m;
 }
 function eventRaw(e,d){
  if(e==='seca')return d==='agua'||d==='natureza'?.5:1;
  if(e==='praga')return d==='natureza'?.4:1;
  if(e==='enchente')return .75;
  if(e==='doenca')return .7;
  if(e==='poluicao')return d==='natureza'?.6:.9;
  if(e==='apagao')return .8;
  if(e==='tempestade')return .8;
  if(e==='chuva_meteoros')return .85;
  return 1;
 }
 function rpGain(){
  const n=S.slimes.length;let base=n*.05;for(const s of S.slimes)base+=(s.k.ciencia||0)/500;
  for(const v of S.villages)base+=v.pop*.02;
  const m=1+.2*has('biblioteca')+.2*has('observatorio')+.2*known('escrita')+.3*known('imprensa')+.5*known('computador')+.5*has('antena')+.05*S.villages.length+(S.event&&S.event.k==='apagao'?-.3:0);
  return base*m*(1+dBonus('energia'))*(1+Math.min(.6,roleN('pesquisa')*.06)+obraEf('pesquisa')*.3);
 }
 function research(){
  if(!S.cur||(S.cur!=='inv'&&S.cur!=='fut'&&known(S.cur)))S.cur=pickTarget();
  if(S.event&&EVENTS[S.event.k]&&!known(EVENTS[S.event.k].sol)&&available().includes(EVENTS[S.event.k].sol))S.cur=EVENTS[S.event.k].sol;
  if(!S.cur)return;
  S.rp=(S.rp||0)+rpGain();
  if(S.cur==='fut'){
   const c=futCost();if(S.rp<c)return;S.rp-=c;const {d,nome}=futStep();
   S.futN=(S.futN||0)+1;S.fut=S.fut||[];S.fut.unshift({n:nome,d,day:day()});if(S.fut.length>60)S.fut.length=60;
   const s=S.slimes.slice().sort((a,b)=>(b.k[d]||0)*genes(b).cur-(a.k[d]||0)*genes(a).cur)[0];if(s){gain(s,d,6);addFact(s,d,`A vila descobriu: ${nome}.`)}
   const tier=Object.entries(B).find(([k,b])=>b.tech==='fut'+S.futN);
   log(`🔭 Descoberta do futuro nº ${S.futN}: ${nome}! ${s?s.name+' liderou a pesquisa. ':''}${DOMS[d].n} rende um pouco mais.${tier?` Agora dá para construir: ${tier[1].n}!`:''}`);hist(`Descobriram ${nome} (descoberta do futuro nº ${S.futN}).`);
   S.cur=null;checkEra();return;
  }
  if(S.cur==='inv'){
   const c=invCost2();if(S.rp<c)return;S.rp-=c;
   let nm=null;{const inv=S.slimes.slice().sort((a,b)=>genes(b).cri*(1+(b.k.ciencia||0))-genes(a).cri*(1+(a.k.ciencia||0)))[0];for(let i=0;i<25&&!nm;i++){const d=tryDesign(inv,null,true);if(d)nm=d.nome}}
   if(!nm||S.inv.includes(nm))for(let i=0;i<30;i++){nm=pick(INV_A)+' '+pick(INV_B);if(!S.inv.includes(nm))break}
   S.invN=(S.invN||0)+1;S.inv.unshift(nm);if(S.inv.length>40)S.inv.length=40;
   const s=pick(S.slimes);gain(s,pick(DK),5);
   log(`${s.name} inventou: ${nm}! (invenção nº ${S.invN})`);hist(`${s.name} inventou ${nm}.`);
   S.cur=null;checkEra();return;
  }
  const c=dcost(S.cur);if(S.rp<c)return;S.rp-=c;
  const id=S.cur,D=DISC[id];S.disc[id]=day();
  const s=S.slimes.slice().sort((a,b)=>(b.k[D[3]]||0)-(a.k[D[3]]||0))[0];
  if(s){gain(s,D[3],6);addFact(s,D[3],`A vila descobriu: ${D[0]}. ${D[5]}`)}
  log(`Descoberta! ${s?s.name+' liderou':'A vila'} a invenção de: ${D[0]}. ${D[5]}`);hist(`Descobriram ${D[0]}${s?' (graças a '+s.name+')':''}.`);
  if(s&&Math.random()<.3)legend(`${s.name}, que ajudou a descobrir ${D[0].toLowerCase()}`);
  if(S.event&&EVENTS[S.event.k]&&EVENTS[S.event.k].sol===id){log(`A vila venceu: ${EVENTS[S.event.k].n}! A descoberta de ${D[0]} resolveu o problema.`);hist(`Venceram ${EVENTS[S.event.k].n.toLowerCase()} com ${D[0]}.`);S.event=null}
  S.cur=null;checkEra();
 }
 function checkEra(){const e=calcEra();if(e>(S.era||0)){S.era=e;log(`${eraIcon(e)} A vila entrou na ${eraName(e)}!`);hist(`Começou a ${eraName(e)}.`);festival(`Festa da ${eraName(e)}`)}}
 // ---- gerações ----
 const lifeOf=s=>Math.round((s.life||DAYSTEPS*120)*(1+.1*has('enfermaria')+.1*known('saneamento')+.2*known('vacinas')+.1*obraEf('vida')));
 const ageDays=s=>Math.max(0,Math.floor(((S.steps||0)-(s.bornStep||0))/DAYSTEPS));
 function retire(s){
  succession(s);
  for(const d of DK)if(s.k[d])S.lib[d]=Math.round(((S.lib[d]||0)+s.k[d]*.5)*10)/10;
  const h=home(s);if(h){h.owner=0;h.free=1}
  S.slimes=S.slimes.filter(x=>x!==s);
  S.memorial.unshift({name:s.name,gen:s.gen,prof:profName(s),lv:level(s),days:ageDays(s),d:day()});if(S.memorial.length>80)S.memorial.length=80;
  log(`${s.name} viveu ${ageDays(s)} dias, chegou ao nível ${level(s)} e virou uma gotinha de memória que voltou para a floresta. Seus livros ficam na biblioteca.`);
  if(level(s)>=18){hist(`${s.name}, ${profName(s).toLowerCase()}, virou gotinha de memória depois de ${ageDays(s)} dias.`);legend(`${s.name}, ${profName(s).toLowerCase()} de nível ${level(s)}`)}
 }
 function generations(){
  for(const s of S.slimes.slice()){if(s.gen===1)continue;if((S.steps||0)-(s.bornStep||0)>lifeOf(s)&&S.slimes.length>8)retire(s)}
 }
 function libBoost(c){const f=.005*(has('escola')?2:1)*(known('imprensa')?1.5:1)*(known('internet')?1.5:1);for(const d of DK)if(S.lib[d])c.k[d]=Math.round(((c.k[d]||0)+S.lib[d]*f)*10)/10}
 // ---- novas vilas ----
 function colonies(){
  for(const v of S.villages){if(Math.random()<.08&&v.pop<30+5*(S.era||0))v.pop++}
  if(S.steps%300===0)for(const v of S.villages){
   const c=CULT.find(x=>x[0]===v.cult)||CULT[0],amt=Math.round(v.pop*3);
   const rmap={arte:'arte',ciencia:null,natureza:'frutas',agua:'refeicoes',construcao:'tijolos',saude:'remedios',culinaria:'refeicoes'},r=rmap[c[1]];
   if(r)add(r,amt);else S.rp=(S.rp||0)+amt;
   const s=pick(S.slimes);gain(s,c[1],1);
   if(Math.random()<.35)log(`Uma caravana de ${v.name} (vila de ${v.cult}) trouxe ${r?amt+' de '+RES[r].toLowerCase():'ideias novas para os sábios'}.`);
  }
  if(S.slimes.length>=MAXS-10&&(known('barco')||known('roda'))&&(S.steps||0)-(S.lastColony??-1e9)>DAYSTEPS*2&&S.villages.length<8){
   const go=S.slimes.filter(x=>x.gen>1).sort((a,b)=>(b.bornStep||0)-(a.bornStep||0)).slice(0,8);if(go.length<8)return;
   const used=new Set(S.villages.map(v=>v.cult)),cult=(CULT.find(c=>!used.has(c[0]))||pick(CULT))[0];
   const name=VNAMES.find(n=>!S.villages.some(v=>v.name===n))||('Vila '+(S.villages.length+1));
   for(const s of go){const h=home(s);if(h){h.owner=0;h.free=1}}
   S.slimes=S.slimes.filter(x=>!go.includes(x));
   S.villages.push({id:S.nextId++,name,cult,pop:8,side:S.villages.length%2?-1:1,d:day(),founders:go.map(x=>x.name)});
   S.lastColony=S.steps;
   log(`${go.slice(0,3).map(x=>x.name).join(', ')} e mais ${go.length-3} partiram para fundar ${name}, uma nova vila de ${cult}!`);hist(`Fundaram ${name}, uma vila de ${cult}.`);
  }
 }
 // ---- problemas que mudam ----
 function events(){
  if(S.event){if((S.steps||0)-S.event.start>S.event.dur){log(`${EVENTS[S.event.k].n} passou. A vila aprendeu a se preparar melhor.`);S.event=null}return}
  if(S.steps%300!==0||Math.random()>.22)return;
  const ck=clock(S.steps);
  const ok=Object.keys(EVENTS).filter(k=>(S.era||0)>=EVENTS[k].era&&(k!=='poluicao'||S.pol>40)&&(k!=='apagao'||known('eletricidade'))&&(k!=='seca'||ck.si!==3));
  if(!ok.length)return;const k=pick(ok),E0=EVENTS[k];
  if(known(E0.sol)&&k!=='poluicao'){S.event={k,start:S.steps,dur:Math.round(E0.dur/2),soft:1};log(`${E0.i} ${E0.n} chegou, mas graças à descoberta ${DISC[E0.sol][0]} atrapalhou bem pouco.`);return}
  S.event={k,start:S.steps,dur:E0.dur};log(`${E0.i} Problema na vila: ${E0.n}. ${E0.d} Os sábios vão pesquisar ${DISC[E0.sol][0].toLowerCase()} para resolver.`);hist(`${E0.n} atingiu a vila.`);
 }
 function pollution(){
  S.pol=Math.max(0,Math.min(100,(S.pol||0)+.02*cnt('fabrica')-.03*cnt('usina')-.03*cnt('reciclagem')-treeCount/40000-(known('cidade_verde')?.03:0)));
  if(S.event&&S.event.k==='poluicao'&&S.pol<10&&known('reciclagem')){log('O ar ficou limpo de novo! A poluição foi vencida.');hist('Venceram a poluição.');S.event=null}
 }
 // ---- cultura ----
 function legend(t){S.culture.legends.unshift({d:day(),t:'A lenda de '+t});if(S.culture.legends.length>30)S.culture.legends.length=30}
 function festival(nome){
  if(!has('praca'))return;S.culture.fest={n:nome,until:(S.steps||0)+DAYSTEPS/2};
  for(const s of S.slimes)gain(s,'arte',.3);add('arte',S.slimes.length*2);
  const s=pick(S.slimes),song=Math.random()<.5?pick(SONGS):`Canção de ${s.name}`;
  if(!S.culture.songs.some(x=>x.n===song)){S.culture.songs.unshift({n:song,by:s.name,d:day()});if(S.culture.songs.length>30)S.culture.songs.length=30}
  let comp='';if(S.villages.length){const v=pick(S.villages),c=CULT.find(x=>x[0]===v.cult);const win=Math.random()<.5;comp=` Na competição de ${DOMS[c[1]].n.toLowerCase()} contra ${v.name}, ${win?'nossa vila ganhou':v.name+' ganhou'}!`;if(Math.random()<.5)hist(`Competição de ${DOMS[c[1]].n.toLowerCase()}: ${win?'vitória nossa':'vitória de '+v.name}.`)}
  log(`🎉 ${nome}! Todos dançaram na praça e ${s.name} cantou “${song}”.${comp}`);
 }
 // ---- língua dos slimes: um jogo de nomes em que eles inventam palavras e combinam o significado entre si ----
 const CONC={fruta:'🍎',comida:'🍲',agua:'💧',casa:'🏠',madeira:'🪵',pedra:'🪨',perigo:'⚠️',remedio:'🌿',musica:'🎵',ideia:'💡',oi:'👋',amigo:'💙',bom:'👍',noite:'🌙',festa:'🎉',ajuda:'🤝',inseto:'🐞',sol:'☀️'};
 const CK=Object.keys(CONC);
 const CNOME={agua:'água',musica:'música',remedio:'remédio'},cn=c=>CNOME[c]||c;
 const TCONC={natureza:['fruta','inseto'],culinaria:['comida'],agua:['agua'],construcao:['casa'],carpintaria:['madeira'],pedra:['pedra'],saude:['remedio'],defesa:['perigo'],arte:['musica'],ciencia:['ideia']};
 const SYLC='bplmzrgtnksv',SYLV='aeiou';
 function invent(){const L=S.lang,n=2+(Math.random()<.35?1:0);let w='';for(let i=0;i<n;i++){const c=Math.random()<.6&&L.fav?pick(L.fav):SYLC[Math.floor(Math.random()*SYLC.length)];w+=c+SYLV[Math.floor(Math.random()*5)]}if(Math.random()<.25)w+=pick(['p','k','m','n','s']);L.invented++;return w}
 function shift(w){const i=Math.floor(Math.random()*w.length),ch=w[i];if(SYLV.includes(ch))return w.slice(0,i)+pick(SYLV.replace(ch,'').split(''))+w.slice(i+1);if(SYLC.includes(ch))return w.slice(0,i)+pick(SYLC.replace(ch,'').split(''))+w.slice(i+1);return w}
 const topWord=(s,c)=>{const l=s.lex&&s.lex[c];if(!l||!l.length)return null;let b=l[0];for(const x of l)if(x[1]>b[1])b=x;return b[0]};
 function hear(s,c,w,ok){s.lex=s.lex||{};const l=s.lex[c]||(s.lex[c]=[]);const e=l.find(x=>x[0]===w);
  if(ok){for(const x of l)x[1]=x===e?Math.min(1,Math.round((x[1]+.2)*100)/100):Math.round((x[1]-.2)*100)/100;s.lex[c]=l.filter(x=>x[1]>0)}
  else if(!e){l.push([w,.4]);l.sort((a,b)=>b[1]-a[1]);if(l.length>3)l.length=3}}
 function conceptFor(s){const r=Math.random();if(S.pred&&r<.5)return 'perigo';if(S.culture&&S.culture.fest&&S.culture.fest.until>(S.steps||0)&&r<.4)return 'festa';
  const ck=clock(S.steps);if(r<.12)return ck.night?'noite':'sol';if(r<.22)return pick(['oi','amigo','bom','ajuda']);const t=s.task&&TCONC[s.task];return t?pick(t):pick(CK)}
 function nameGame(last){
  const n=S.slimes.length;if(n<2)return;
  const a=pick(S.slimes),b=pick(S.slimes);if(a===b)return;const c=conceptFor(a);
  let w=topWord(a,c);const L=S.lang;
  if(!w){w=invent();a.lex=a.lex||{};a.lex[c]=[[w,.5]];if(!L.first){L.first={w,c,by:a.name,d:day()};hist(`${a.name} inventou a primeira palavra da língua slime: “${w}”, que quer dizer ${cn(c)}.`);log(`🗣️ ${a.name} inventou a primeira palavra slime: “${w}” (${cn(c)})!`)}}
  const ok=topWord(b,c)===w||(b.lex&&b.lex[c]&&b.lex[c].some(x=>x[0]===w)&&Math.random()<.6);
  hear(a,c,w,ok);hear(b,c,w,ok);L.games++;a.fala=Math.round(((a.fala||0)+.04*genes(a).soc)*100)/100;b.fala=Math.round(((b.fala||0)+.03*genes(b).soc)*100)/100;if(ok)L.wins++;
  // frases de duas palavras quando a vila já combina bem algumas palavras
  if(last){const cap=x=>x.charAt(0).toUpperCase()+x.slice(1);const mods=['bom','ajuda','amigo'].concat(clock(S.steps).night?['noite']:[]).filter(k=>k!==c&&L.dict&&L.dict[k]&&L.dict[k].share>.4);const w2=mods.length&&L.grammar?pick(mods):null;
   a.say=w2?(L.order?`“${cap(w)} ${L.dict[w2].w}!” (${cn(c)} ${cn(w2)})`:`“${cap(L.dict[w2].w)} ${w}!” (${cn(w2)} ${cn(c)})`):`“${cap(w)}!” (${cn(c)})`}
 }
 function langDay(){
  const L=S.lang,dict={};let agreed=0;
  for(const c of CK){const cnt={};let tot=0;for(const s of S.slimes){const w=topWord(s,c);if(w){cnt[w]=(cnt[w]||0)+1;tot++}}const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
   if(best){const share=Math.round(best[1]/S.slimes.length*100)/100;dict[c]={w:best[0],share,rivals:Object.keys(cnt).length-1};if(share>=.6){agreed++;if(!L.agreed[c]){L.agreed[c]=day();log(`🗣️ A vila combinou: “${best[0]}” quer dizer ${cn(c)}!`);if(Object.keys(L.agreed).length%4===1)hist(`A vila combinou que “${best[0]}” quer dizer ${cn(c)} na língua slime.`)}}}}
  L.dict=dict;
  if(!L.grammar&&agreed>=4){L.grammar=day();L.order=Math.random()<.5;hist('Os slimes começaram a juntar duas palavras para formar frases!');log('🗣️ Os slimes começaram a falar frases de duas palavras!')}
  // letras preferidas da vila: palavras novas soam parecidas com as que já existem
  const letters=Object.values(dict).map(x=>x.w).join('').split('').filter(ch=>SYLC.includes(ch));if(letters.length)L.fav=letters.slice(0,40);
  L.hist.push({d:day(),words:Object.keys(dict).length,agreed});if(L.hist.length>90)L.hist.shift();
  // dialetos das outras vilas: herdam a língua quando nascem e os sons vão mudando
  for(const v of S.villages){if(!v.dial){v.dial={};for(const c of CK)if(dict[c])v.dial[c]=dict[c].w}else if(Math.random()<.5){const ks=Object.keys(v.dial);if(ks.length){const k=pick(ks);v.dial[k]=shift(v.dial[k])}}}
 }
 function inheritLex(p,c){const o={};for(const k of Object.keys(p.lex||{})){const w=topWord(p,k);if(w)o[k]=[[Math.random()<.05?shift(w):w,.5]]}c.lex=o}
 function slimeWord(c){const d=S.lang&&S.lang.dict&&S.lang.dict[c];return d&&d.share>=.3?d.w:null}
 // ---- cérebro: uma rede neural pequena por slime que escolhe o trabalho; evolui pelos genes ----
 // entradas por área: necessidade da vila, habilidade própria, lotação da profissão, perigo, noite, inverno, fome, viés
 const BI=['need','skill','crowd','pred','night','winter','hungry','bias'];
 function newBrain(){const b={};for(const d of DK){const r=[1,1,-2,d==='defesa'?1.5:0,0,0,(d==='natureza'||d==='culinaria')?.8:0,0];b[d]=r.map(x=>Math.round((x+gauss()*.15)*100)/100)}return b}
 function brain(s){if(!s.brain)s.brain=newBrain();return s.brain}
 let ctxStep=-1,CTX=null;
 function brainCtx(){if(ctxStep===S.steps&&CTX)return CTX;const n=Math.max(1,S.slimes.length),pc={};for(const x of S.slimes){const p=profOf(x);if(p)pc[p]=(pc[p]||0)+1}const ck=clock(S.steps),r=S.res;
  CTX={pc,n,pred:S.pred?1:0,night:ck.night?1:0,winter:ck.si===3?1:0,hungry:r.frutas+(r.insetos||0)+r.refeicoes*2<n*2?1:0};ctxStep=S.steps;return CTX}
 function brainScores(s,nd){const b=brain(s),c=brainCtx(),mk=Math.max(1,...DK.map(d=>s.k[d]||0)),lb=s.lb||{},out={};
  for(const d of DK){const w=b[d],x=[nd[d]||0,(s.k[d]||0)/mk*2,(c.pc[d]||0)/c.n*5,c.pred,c.night,c.winter,c.hungry,1];let z=lb[d]||0;for(let i=0;i<8;i++)z+=w[i]*x[i];out[d]=z}return out}
 function brainProbs(s){const nd=needs(),sc=brainScores(s,nd);let t=0;const p={};for(const d of DK){p[d]=Math.exp(Math.max(-20,Math.min(20,sc[d])))*Math.pow(s.w[d]||1,.3)*(genes(s).gd[d]||1);t+=p[d]}for(const d of DK)p[d]/=t;return p}
 function brainLearn(s,d,ok,nd){s.lb=s.lb||{};let v=(s.lb[d]||0)*.998;v+=ok?.03*((nd[d]||0)>0?1:.3):-.01;s.lb[d]=Math.round(Math.max(-1.5,Math.min(1.5,v))*1000)/1000;if(ok)s.ct=Math.round(((s.ct||0)+1+(nd[d]||0))*10)/10}
 function inheritBrain(a,b){const A=brain(a),B2=b?brain(b):A,o={};const big=Math.random()<.06;for(const d of DK){const src=Math.random()<.5?A[d]:B2[d];o[d]=src.map(x=>Math.round(Math.max(-4,Math.min(4,x+gauss()*(big?.3:.08)))*100)/100)}return o}
 // ---- evolução: genes dos slimes e designs de invenções que evoluem sozinhos ----
 const GK=['cur','dil','cri','soc'];
 const gauss=()=>{let u=0;for(let i=0;i<4;i++)u+=Math.random();return (u-2)/.58};
 const clampG=v=>Math.round(Math.max(.5,Math.min(2.2,v))*1000)/1000;
 function newGenes(){const g={gd:{}};for(const k of GK)g[k]=clampG(1+gauss()*.08);for(const d of DK)g.gd[d]=clampG(1+gauss()*.1);return g}
 function genes(s){if(!s.g)s.g=newGenes();return s.g}
 function fitness(s){const n=(s.ok||0)+(s.err||0);return ((s.ok||0)+2)/(n+4)*Math.log(2+total(s))*(1+.1*(level(s)))*(.5+(s.ct||0)/(n+1))*(1+.04*(s.dw||0))}
 function mateFor(s){const o=S.slimes.filter(x=>x!==s);if(!o.length)return null;let best=null;for(let i=0;i<3;i++){const c=pick(o);if(!best||fitness(c)>fitness(best))best=c}return best}
 function inherit(a,b){
  const A=genes(a),B2=b?genes(b):A,big=Math.random()<.06,sd=big?.22:.05,g={gd:{}};
  const mix=(x,y)=>Math.random()<.5?x:y*.5+x*.5;
  for(const k of GK)g[k]=clampG(mix(A[k],B2[k])+gauss()*sd);
  for(const d of DK)g.gd[d]=clampG(mix(A.gd[d]||1,B2.gd[d]||1)+gauss()*sd*1.2);
  return {g,big};
 }
 const gLearn=(s,d)=>{const g=genes(s);return Math.sqrt(g.cur)*(.6+.4*(g.gd[d]||1))};
 function geneDay(){
  const E2=S.evo;if(!S.slimes.length)return;const av={d:day()};for(const k of GK)av[k]=Math.round(S.slimes.reduce((a,s)=>a+genes(s)[k],0)/S.slimes.length*1000)/1000;for(const [k,i] of [['bn',0],['bs',1],['bc',2]])av[k]=Math.round(S.slimes.reduce((a,s)=>a+DK.reduce((q,d)=>q+brain(s)[d][i],0)/DK.length,0)/S.slimes.length*100)/100;av.fit=Math.round(S.slimes.reduce((a,s)=>a+fitness(s),0)/S.slimes.length*100)/100;
  for(const s of S.slimes)s.fala=Math.round(((s.fala||0)+.3)*100)/100;
  E2.hist.push(av);if(E2.hist.length>90)E2.hist.shift();
 }
 // designs: corpo + peças; cada peça só existe depois da descoberta que a libera
 const PARTS={
  rodas:{n:'rodas',req:'roda',u:{transporte:3,cultivo:.5}},vela:{n:'vela',req:'barco',u:{transporte:2,energia:1}},
  asas:{n:'asas',req:'aviao',u:{transporte:4.5}},helice:{n:'hélice',req:'motor',u:{transporte:2.5,energia:1.5}},
  chamine:{n:'chaminé',req:'fogo',u:{energia:2,moradia:1},bad:1},caldeira:{n:'caldeira',req:'vapor',u:{energia:3,transporte:1.5},bad:1},
  catavento:{n:'cata-vento',req:'moinho_agua',u:{energia:3,cultivo:1}},painel:{n:'painel solar',req:'energia_solar',u:{energia:5,moradia:1}},
  regador:{n:'regador',req:'irrigacao',u:{cultivo:3}},bracos:{n:'braços',req:'ferramentas',u:{cultivo:2,moradia:.5}},
  robo:{n:'cérebro robô',req:'robos',u:{cultivo:3,comunicacao:2,transporte:1}},folhas:{n:'folhagem',req:null,u:{cultivo:1.5,moradia:1}},
  janelas:{n:'janelas',req:'tijolo',u:{moradia:2.5,comunicacao:.5}},jarro:{n:'jarros',req:'ceramica',u:{cultivo:1,moradia:1}},
  sino:{n:'sino',req:'metalurgia',u:{comunicacao:2}},bandeira:{n:'bandeira',req:'cordas',u:{comunicacao:1.5,transporte:.3}},
  luzes:{n:'luzes',req:'eletricidade',u:{comunicacao:2.5,moradia:1.5}},antena:{n:'antena',req:'internet',u:{comunicacao:5}},
  lente:{n:'luneta',req:'astronomia',u:{comunicacao:2,transporte:.5}},foguete:{n:'propulsor',req:'foguete',u:{transporte:6,energia:1},bad:1}
 };
 const PURP={transporte:{n:'transporte',ideal:[.8,.7]},energia:{n:'energia',ideal:[.9,1.4]},cultivo:{n:'cultivo',ideal:[1.2,.8]},comunicacao:{n:'comunicação',ideal:[.6,1.6]},moradia:{n:'moradia',ideal:[1.1,1.3]}};
 const PNOUN={rodas:'Carrinho',vela:'Veleiro',asas:'Planador',helice:'Voador',chamine:'Fornalha',caldeira:'Locomotiva',catavento:'Cata-vento',painel:'Coletor solar',regador:'Regador',bracos:'Colhedeira',robo:'Robô ajudante',folhas:'Estufa',janelas:'Casinha',jarro:'Celeirinho',sino:'Sineta',bandeira:'Mastro',luzes:'Farolete',antena:'Torre de sinais',lente:'Observatório',foguete:'Foguetinho'};
 const COR=h=>['Rubi','Âmbar','Ouro','Lima','Esmeralda','Turquesa','Safira','Anil','Lavanda','Rosa'][Math.floor(((h%360)+360)%360/36)];
 const partsOk=()=>Object.keys(PARTS).filter(k=>!PARTS[k].req||known(PARTS[k].req));
 function dFit(x){
  const P=PURP[x.p];let f=0,cnt=0,bad=0;
  for(const [k,c] of Object.entries(x.parts)){if(!c)continue;const pt=PARTS[k];if(!pt||(pt.req&&!known(pt.req)))return 0;f+=(pt.u[x.p]||0)*Math.pow(c,.7);cnt+=c;if(pt.bad)bad+=c}
  f-=.35*cnt*cnt/(4+cnt);
  f-=2.2*(Math.abs(x.b.w-P.ideal[0])+Math.abs(x.b.h-P.ideal[1]));
  if(bad&&known('reciclagem'))f-=.6*bad;
  const hd=Math.abs(((x.b.h1-x.b.h2)%360+540)%360-180);f+=Math.min(1.5,(S.res.arte||0)/400)*(hd>90&&hd<170?1:0);
  if((x.p==='transporte'&&x.b.s===1)||(x.p==='moradia'&&x.b.s===3)||(x.p==='energia'&&x.b.s===2)||(x.p==='comunicacao'&&x.b.s===3)||(x.p==='cultivo'&&x.b.s===0))f+=1;
  return Math.max(0,Math.round(f*100)/100);
 }
 function dName(x){const top=Object.entries(x.parts).filter(e=>e[1]).sort((a,b)=>(PARTS[b[0]].u[x.p]||0)*b[1]-(PARTS[a[0]].u[x.p]||0)*a[1])[0];return `${top?PNOUN[top[0]]:'Engenhoca'} ${COR(x.b.h1)}`}
 function mutateD(x,other){
  const y=JSON.parse(JSON.stringify(x));const ok=partsOk();
  if(other&&Math.random()<.5){for(const k of Object.keys(other.parts))if(Math.random()<.5)y.parts[k]=other.parts[k];if(Math.random()<.5)y.b={...other.b}}
  const n=1+Math.floor(Math.random()*3);
  for(let i=0;i<n;i++){const r=Math.random();
   if(r<.45){const k=pick(ok);y.parts[k]=Math.max(0,Math.min(4,(y.parts[k]||0)+(Math.random()<.6?1:-1)));if(!y.parts[k])delete y.parts[k]}
   else if(r<.75){y.b.w=Math.round(Math.max(.4,Math.min(1.8,y.b.w+gauss()*.12))*100)/100;y.b.h=Math.round(Math.max(.4,Math.min(1.9,y.b.h+gauss()*.12))*100)/100}
   else if(r<.9){y.b.h1=Math.round(y.b.h1+gauss()*40+360)%360;if(Math.random()<.5)y.b.h2=Math.round(y.b.h2+gauss()*60+360)%360}
   else y.b.s=Math.floor(Math.random()*4);
  }
  for(const k of Object.keys(y.parts))if(PARTS[k].req&&!known(PARTS[k].req))delete y.parts[k];
  return y;
 }
 function seedD(p){const ok=partsOk(),parts={};parts[pick(ok)]=1;return{p,b:{s:Math.floor(Math.random()*4),w:1,h:1,h1:Math.floor(Math.random()*360),h2:Math.floor(Math.random()*360)},parts}}
 const bestD=p=>S.designs.filter(x=>x.p===p).sort((a,b)=>b.fit-a.fit)[0];
 function dBonus(p){const b=bestD(p);return b?.3*(1-Math.exp(-b.fit/18)):0}
 function tryDesign(s,p,quiet){
  p=p||pick(Object.keys(PURP));const pool=S.designs.filter(x=>x.p===p).sort((a,b)=>b.fit-a.fit);
  const par=pool.length&&Math.random()<.85?(Math.random()<.7?pool[0]:pick(pool)):null;
  const oth=pool.length>1&&Math.random()<.35?pick(pool):null;
  for(const x of pool)x.fit=dFit(x);
  const cand=par?mutateD(par,oth):seedD(p);cand.fit=dFit(cand);S.evo.tries++;
  const top=pool[0];
  if(cand.fit>0&&(!top||cand.fit>top.fit+.05)){
   const ver=(top?top.v:0)+1;const d={id:S.nextId++,p,b:cand.b,parts:cand.parts,fit:cand.fit,v:ver,by:s.name,gen:s.gen,d:day()};if(top&&top.base){d.base=top.base;d.desc=top.desc;d.ai=1}d.nome=(d.base||dName(d))+(ver>1?' '+ver:'');
   S.designs.push(d);s.dw=(s.dw||0)+1;
   const ps=S.designs.filter(x=>x.p===p).sort((a,b)=>b.fit-a.fit);for(const x of ps.slice(4))S.designs.splice(S.designs.indexOf(x),1);
   gain(s,pick(['ciencia','arte','construcao']),1.5);S.evo.wins++;
   if(!quiet)log(`💡 ${s.name} desenhou sozinho um modelo novo de ${PURP[p].n}: ${d.nome} (${Object.entries(d.parts).map(([k,c])=>c+' '+PARTS[k].n).join(', ')}).`);
   if(ver%5===0)hist(`${s.name} criou o ${d.nome}, a ${ver}ª versão de máquina de ${PURP[p].n}.`);
   showcase(d);return d;
  }
  if(cand.fit>0&&Math.random()<.04&&!quiet){const pt=Object.keys(cand.parts)[0];if(pt)addFact(s,'ciencia',`Lição: Um protótipo com ${PARTS[pt].n} demais não funcionou; menos às vezes é melhor.`)}
  return null;
 }
 function showcase(d){
  const mine=S.buildings.filter(b=>b.type==='design');
  const same=mine.find(b=>b.p===d.p);
  if(same){same.did=d.id;same.nome=d.nome;return}
  if(mine.length>=Math.min(5,1+Math.floor(S.slimes.length/15))||!canAfford({madeira:25,pedra:25}))return;
  const sp=findSpot((Math.random()*2-1)*6,2);if(!sp)return;S.res.madeira-=25;S.res.pedra-=25;
  S.buildings.push({id:S.nextId++,type:'design',p:d.p,did:d.id,nome:d.nome,x:sp.x,y:sp.y,owner:0,at:Date.now()});indexB();
 }
 function evoStep(){
  if(S.steps%DAYSTEPS===0)geneDay();
  if(S.steps%20!==0||!known('ferramentas'))return;
  let tot=0;const ws=S.slimes.map(s=>{const w=Math.pow(genes(s).cri,3)*(1+(s.k.ciencia||0)+(s.k.arte||0)*.5+(s.k.construcao||0)*.5)*(s.prof==='inventor'?6:1);tot+=w;return w});
  let r=Math.random()*tot,s=S.slimes[0];for(let i=0;i<ws.length;i++){r-=ws[i];if(r<=0){s=S.slimes[i];break}}
  const tries=(genes(s).cri>1.15?2:1)+(s.prof==='inventor'?1:0);for(let i=0;i<tries;i++)tryDesign(s);
 }
 // ===================== PROFISSÕES DE VERDADE =====================
 // cada slime tem um ofício; cada ofício tem vagas limitadas; mestres escolhem aprendizes que herdam o ofício;
 // quando todos os ofícios lotam, a vila inventa um ofício novo.
 const PROFS={
  agricultor:{n:'Agricultor',d:'natureza'},construtor:{n:'Construtor',d:'construcao'},carpinteiro:{n:'Carpinteiro',d:'carpintaria'},pedreiro:{n:'Pedreiro',d:'pedra'},
  cozinheiro:{n:'Cozinheiro',d:'culinaria'},sabio:{n:'Sábio',d:'ciencia'},artista:{n:'Artista',d:'arte'},curandeiro:{n:'Curandeiro',d:'saude'},guardiao:{n:'Guardião',d:'defesa'},aguadeiro:{n:'Aguadeiro',d:'agua'},
  cacador:{n:'Caçador de insetos',d:'natureza',req:'coleta',role:'caca'},professor:{n:'Professor',d:'ciencia',req:'escrita',role:'ensina'},
  inventor:{n:'Inventor',d:'ciencia',req:'ferramentas',role:'inventa'},arquiteto:{n:'Arquiteto',d:'construcao',req:'engenharia',role:'arquiteta'},
  comerciante:{n:'Comerciante',d:'arte',req:'roda',role:'comercio'},explorador:{n:'Explorador',d:'agua',req:'barco',role:'explora'},
  astronomo:{n:'Astrônomo',d:'ciencia',req:'astronomia',role:'pesquisa'},engenheiro:{n:'Engenheiro',d:'construcao',req:'eletricidade',role:'pesquisa'},
  medico:{n:'Médico',d:'saude',req:'vacinas',role:'cura'},programador:{n:'Programador',d:'ciencia',req:'computador',role:'pesquisa'},
  astronauta:{n:'Astronauta',d:'ciencia',req:'foguete',role:'pesquisa'},linguista:{n:'Linguista',d:'arte',req:'lingua',role:'lingua'}
 };
 const NEWP={natureza:['Guardião das abelhas','Jardineiro de cogumelos','Cuidador de sementes','Pastor de vagalumes'],construcao:['Construtor de pontes','Mestre de telhados','Pintor de paredes','Montador de torres'],carpintaria:['Fazedor de brinquedos','Entalhador','Construtor de barquinhos','Marceneiro de móveis'],pedra:['Lapidador de cristais','Escultor de pedras','Minerador de brilhos','Calçador de ruas'],culinaria:['Mestre das geleias','Padeiro de bolinhos','Cozinheiro de sopas','Confeiteiro de mel'],ciencia:['Contador de estrelas','Colecionador de folhas','Medidor de ventos','Inventor de relógios'],arte:['Contador de histórias','Tecelão de cores','Dançarino da praça','Fazedor de lanternas'],saude:['Massagista de gelatina','Cuidador de filhotes','Herbalista','Guardião do sono'],defesa:['Vigia do farol','Treinador de guardiões','Batedor da floresta','Guardião da ponte'],agua:['Mergulhador','Pescador de luzes','Cuidador da cachoeira','Mestre dos canais']};
 const profOk=k=>{const p=PROFS[k]||(S.newProfs||{})[k];if(!p)return false;if(!p.req)return true;if(p.req==='lingua')return !!(S.lang&&S.lang.grammar);return known(p.req)};
 const allProfs=()=>Object.keys(PROFS).concat(Object.keys(S.newProfs||{})).filter(profOk);
 const profInfo=k=>PROFS[k]||(S.newProfs||{})[k];
 const profCount=k=>S.slimes.filter(x=>x.prof===k).length;
 const profCap=()=>Math.max(2,Math.ceil(S.slimes.length/Math.max(1,allProfs().length)*1.25));
 function setProf(s,k,why){const p=profInfo(k);if(!p)return;s.prof=k;s.profD=p.d;s.profN=p.n;delete s.apr;delete s.aprN;delete s.aprD;if(why)log(why)}
 function inventProf(){
  S.newProfs=S.newProfs||{};if(Object.keys(S.newProfs).length>=30)return null;
  const nd=needs(),ds=DK.slice().sort((a,b)=>(nd[b]||0)-(nd[a]||0)+(Math.random()-.5)*2);
  for(const d of ds){const used=new Set(Object.values(S.newProfs).map(p=>p.n));const nm=NEWP[d].find(x=>!used.has(x));if(nm){const k='np'+S.nextId++;S.newProfs[k]={n:nm,d,day:day()};log(`🧑‍🔧 A vila precisava de mais ofícios e inventou um novo: ${nm}!`);hist(`Surgiu um ofício novo na vila: ${nm}.`);return k}}
  return null;
 }
 function chooseProf(s){
  const cap=profCap(),nd=needs(),sc=brainScores(s,nd);
  let opts=allProfs().filter(k=>profCount(k)<cap);
  if(opts.includes('guardiao')&&profCount('guardiao')<Math.min(cap,2+Math.floor((S.wild||[]).filter(x=>x.k==='lobo').length/2))&&Math.random()<.75)return 'guardiao';
  if(!opts.length){const k=inventProf();if(k)opts=[k];else opts=allProfs().sort((a,b)=>profCount(a)-profCount(b)).slice(0,3)}
  opts.sort((a,b)=>(sc[profInfo(b).d]+(s.k[profInfo(b).d]||0)/200+Math.random()*.5)-(sc[profInfo(a).d]+(s.k[profInfo(a).d]||0)/200+Math.random()*.5));
  return opts[0];
 }
 function profStep(){
  // vagas: quem não tem ofício (e não é aprendiz) escolhe um ofício livre
  const cap=profCap();
  for(const s of S.slimes){
   if(s.prof&&!profInfo(s.prof)){delete s.prof;delete s.profD;delete s.profN}
   if(s.apr&&!S.slimes.some(m=>m.id===s.apr)){delete s.apr;delete s.aprN;delete s.aprD}
   if(!s.prof&&!s.apr&&ageDays(s)>=1){const k=chooseProf(s);if(k)setProf(s,k,Math.random()<.3?`${s.name} escolheu ser ${profInfo(k).n.toLowerCase()}.`:null)}
  }
  // ofícios lotados demais (quando a vila encolhe) liberam vagas aos poucos
  for(const k of allProfs()){const xs=S.slimes.filter(x=>x.prof===k);if(xs.length>cap+1){const s=xs.sort((a,b)=>(a.k[profInfo(k).d]||0)-(b.k[profInfo(k).d]||0))[0];delete s.prof;delete s.profD;delete s.profN}}
  // mestres escolhem aprendizes (sucessores)
  for(const m of S.slimes){
   if(!m.prof||m.suc&&S.slimes.some(x=>x.id===m.suc&&x.apr===m.id))continue;
   if(m.gen!==1&&ageDays(m)<Math.round(lifeOf(m)/DAYSTEPS*.35))continue;
   const pool=S.slimes.filter(x=>x!==m&&!x.apr&&ageDays(x)<20&&!S.slimes.some(y=>y.suc===x.id));
   if(!pool.length)continue;
   const d=m.profD,c=pool.sort((a,b)=>((b.k[d]||0)+brainScores(b,needs())[d]*5)-((a.k[d]||0)+brainScores(a,needs())[d]*5))[0];
   m.suc=c.id;c.apr=m.id;c.aprN=m.profN;c.aprD=m.profD;if(c.prof){delete c.prof;delete c.profD;delete c.profN}
   if(Math.random()<.5)log(`🎓 ${m.name} escolheu ${c.name} como aprendiz de ${m.profN.toLowerCase()}.`);
  }
 }
 function succession(s){
  const c=s.suc&&S.slimes.find(x=>x.id===s.suc&&x.apr===s.id);
  if(c&&s.prof){const d=s.profD;c.k[d]=Math.round(((c.k[d]||0)+(s.k[d]||0)*.25)*10)/10;setProf(c,s.prof,`🎓 ${c.name} assumiu o ofício de ${s.profN.toLowerCase()} que aprendeu com ${s.name}.`);
   if(!c.tradicao)c.tradicao=[];c.tradicao=(s.tradicao||[]).concat([s.name]).slice(-5)}
 }
 const hasRole=r=>S.slimes.some(x=>x.prof&&profInfo(x.prof)&&profInfo(x.prof).role===r);
 const roleN=r=>S.slimes.filter(x=>x.prof&&profInfo(x.prof)&&profInfo(x.prof).role===r).length;

 // ===================== RECURSOS QUE ESTRAGAM =====================
 const SPOIL={frutas:.014,insetos:.016,refeicoes:.007,ervas:.002,mudas:.0012,agua:.0012,remedios:.0006,madeira:.0003,arte:.0002};
 function spoilMult(){return Math.max(.25,(1-.12*cnt('celeiro'))*(known('ceramica')?.9:1)*(known('eletricidade')?.6:1)*(known('reciclagem')?.85:1))}
 function spoil(){const m=spoilMult();let lost=0;for(const [k,r] of Object.entries(SPOIL)){const food=k==='frutas'||k==='insetos'||k==='refeicoes',X=S.res[k]||0,fresh=S.slimes.length*12*(1+.15*cnt('celeiro')),v=X*r*(food?Math.max(.55,m):m)+(food&&X>fresh?(X-fresh)*.035:0);S.res[k]-=v;if(k==='frutas'||k==='insetos'||k==='refeicoes')lost+=v}S.spoiled=(S.spoiled||0)*.99+lost;
  if(S.steps%DAYSTEPS===200&&S.spoiled>20)log(`🍂 Parte da comida estragou guardada. Os slimes precisam buscar frutas e insetos fresquinhos!`)}

 // ===================== GRANDES OBRAS =====================
 const OBRAS=[
  {k:'monumento',n:'Monumento à Primeira Gota',req:'tijolo',c:{pedra:900,arte:250},ef:'arte',d:'Uma estátua gigante do Azulim na praça.'},
  {k:'biblioteca_g',n:'Grande Biblioteca',req:'escrita',c:{madeira:900,tijolos:900},ef:'saber',d:'Todos os filhotes aprendem mais rápido.'},
  {k:'porto',n:'Grande Porto',req:'barco',c:{madeira:1500,pedra:800},ef:'comercio',d:'Barcos levam e trazem presentes das outras vilas.'},
  {k:'aqueduto',n:'Aqueduto',req:'irrigacao',c:{pedra:1500,tijolos:1000},ef:'agua',d:'Água fresquinha chega em todas as casas.'},
  {k:'torre_relogio',n:'Torre do Relógio',req:'metalurgia',c:{pedra:1200,ferramentas:200},ef:'trabalho',d:'Todo mundo sabe a hora certa de trabalhar.'},
  {k:'observatorio_g',n:'Observatório das Estrelas',req:'astronomia',c:{pedra:2000,tijolos:1500,ferramentas:300},ef:'pesquisa',d:'Os sábios descobrem coisas muito mais rápido.'},
  {k:'parque_eolico',n:'Parque dos Cata-ventos',req:'energia_solar',c:{madeira:2500,ferramentas:500},ef:'pesquisa',d:'Energia limpa para toda a vila.'},
  {k:'arranha_ceu',n:'Arranha-céu das Gotas',req:'eletricidade',c:{tijolos:4000,pedra:3000,ferramentas:600},ef:'trabalho',d:'O prédio mais alto que um slime já viu.'},
  {k:'cidade_jardim',n:'Jardins Suspensos',req:'cidade_verde',c:{mudas:1500,agua:2000,tijolos:2500},ef:'vida',d:'Os slimes vivem mais felizes e por mais tempo.'},
  {k:'estacao',n:'Estação Espacial',req:'foguete',c:{ferramentas:1500,pedra:5000,tijolos:5000},ef:'pesquisa',d:'Uma casa no céu para olhar as estrelas de perto.'},
  {k:'base_lunar',n:'Base na Lua',req:'estacao_lunar',c:{ferramentas:3000,pedra:8000,tijolos:8000},ef:'saber',d:'Os slimes plantaram uma árvore na Lua!'}
 ];
 function obraList(){const done=new Set((S.obras||[]).map(o=>o.k));const l=OBRAS.filter(o=>!done.has(o.k)&&known(o.req));
  if(!l.length&&OBRAS.every(o=>done.has(o.k))){const n=(S.obras||[]).length-OBRAS.length+1,L=(S.culture.legends[0]||{}).t,base=pick(OBRAS),f=1+n*.5;l.push({k:'maravilha'+n,n:`Maravilha nº ${n}`+(L?`: ${L.replace(/^A lenda de /,'')}`:''),req:null,c:Object.fromEntries(Object.entries(base.c).map(([r,v])=>[r,Math.round(v*f)])),ef:base.ef,d:'Uma obra nova que ninguém nunca imaginou.',shape:base.k})}
  return l}
 function obraStep(){
  if(!S.obra){
   if(S.steps%DAYSTEPS!==100)return;const l=obraList();if(!l.length)return;
   const votes={};for(const s of S.slimes){const g=genes(s);let best=null,bv=-1e9;for(const o of l){const ef={arte:g.gd.arte,saber:g.cur,comercio:g.soc,agua:g.gd.agua,trabalho:g.dil,pesquisa:g.cri*(g.gd.ciencia||1),vida:g.gd.saude}[o.ef]||1;const v=ef+Math.random()*.4;if(v>bv){bv=v;best=o}}votes[best.k]=(votes[best.k]||0)+1}
   const win=l.slice().sort((a,b)=>(votes[b.k]||0)-(votes[a.k]||0))[0];
   S.obra={k:win.k,n:win.n,c:win.c,got:{},ef:win.ef,d:win.d,shape:win.shape||win.k,start:day(),votes:votes[win.k]||0};
   log(`🗳️ A vila votou e decidiu construir uma grande obra: ${win.n}! (${votes[win.k]} de ${S.slimes.length} votos)`);hist(`A vila decidiu construir: ${win.n}.`);return;
  }
  const o=S.obra,builders=S.slimes.filter(x=>x.task==='construcao'||x.profD==='construcao').length+2;
  let done=true;for(const [r,need] of Object.entries(o.c)){const got=o.got[r]||0;if(got>=need)continue;done=false;const free=Math.max(0,(S.res[r]||0)-capOf(r)*.2),v=Math.min(free,need-got,builders*.07);if(v>0){S.res[r]-=v;o.got[r]=Math.round((got+v)*10)/10}}
  if(done){
   const sp=findSpot((Math.random()*2-1)*8,0);
   S.obras=S.obras||[];S.obras.push({k:o.k,n:o.n,ef:o.ef,d:day()});
   if(sp){S.buildings.push({id:S.nextId++,type:'obra',ok:o.shape,nome:o.n,x:sp.x,y:sp.y,owner:0,at:Date.now()});indexB()}
   log(`🏛️ A grande obra ficou pronta: ${o.n}! ${o.d}`);hist(`Terminaram a grande obra: ${o.n}.`);festival(`Festa da ${o.n}`);legend(`a construção de ${o.n}`);S.obra=null;
  }
 }
 const obraEf=e=>(S.obras||[]).filter(o=>o.ef===e).length;

 // ===================== ARQUITETURA QUE EVOLUI =====================
 // estilos de casa: cores, telhado, janelas e enfeites; arquitetos desenham versões novas e as casas vão sendo reformadas
 const DECO={flores:{n:'floreiras',req:null,v:1.2},chamine:{n:'chaminé',req:'fogo',v:.6},varanda:{n:'varanda',req:'carpintaria_x',v:1},toldo:{n:'toldo',req:'cordas',v:.8},
  bandeira:{n:'bandeira',req:'cordas',v:.5},painel:{n:'painéis solares',req:'energia_solar',v:1.6},luzes:{n:'luzes',req:'eletricidade',v:1.2},jardim:{n:'jardim no telhado',req:'cidade_verde',v:1.8},antena:{n:'antena',req:'internet',v:.7},cata:{n:'cata-vento',req:'moinho_agua',v:.9}};
 const decoOk=k=>{const r=DECO[k].req;return !r||r==='carpintaria_x'||known(r)};
 const ROOFS=['pontudo','reto','cúpula','escadinha'],WINS=['quadradas','redondas','compridas'];
 function archFit(a){
  let f=0;for(const k of a.deco){if(!decoOk(k))return 0;f+=DECO[k].v}
  f-=.25*a.deco.length*a.deco.length;
  const hd=Math.abs(((a.wall-a.roof)%360+540)%360-180);f+=hd>100&&hd<170?1.5:hd<30?.3:.8;
  f+=Math.min(2,(S.res.arte||0)/800)*(a.light>60&&a.light<88?1:.4);
  if(a.roofT===2&&known('engenharia'))f+=.6;if(a.roofT===1&&known('eletricidade'))f+=.6;if(a.roofT===3&&known('tijolo'))f+=.3;if(a.win===2&&known('eletricidade'))f+=.4;
  return Math.round(f*100)/100;
 }
 function archName(a){const r={0:'Chalé',1:'Moderno',2:'Cúpula',3:'Escadinha'}[a.roofT];const c=COR(a.wall);return `Estilo ${r} ${c}`}
 function bestArch(){return (S.arch||[]).slice().sort((a,b)=>b.fit-a.fit)[0]}
 function tryArch(s){
  S.arch=S.arch||[];const top=bestArch();
  const y=top?JSON.parse(JSON.stringify(top)):{wall:Math.floor(Math.random()*360),light:75,roof:Math.floor(Math.random()*360),roofT:0,win:0,deco:['flores']};
  for(let i=0,n=1+Math.floor(Math.random()*2);i<n;i++){const r=Math.random();
   if(r<.35){const ok=Object.keys(DECO).filter(decoOk);const k=pick(ok);if(y.deco.includes(k))y.deco=y.deco.filter(x=>x!==k);else y.deco.push(k)}
   else if(r<.55)y.wall=Math.round(y.wall+gauss()*35+360)%360;else if(r<.7)y.roof=Math.round(y.roof+gauss()*50+360)%360;
   else if(r<.8)y.light=Math.round(Math.max(45,Math.min(92,y.light+gauss()*8)));else if(r<.9)y.roofT=Math.floor(Math.random()*4);else y.win=Math.floor(Math.random()*3)}
  y.deco=y.deco.filter(decoOk);y.fit=archFit(y);
  if(!top||y.fit>top.fit+.05){y.id=S.nextId++;y.v=(top?top.v:0)+1;y.by=s.name;y.d=day();y.nome=archName(y)+(y.v>1?' '+y.v:'');S.arch.push(y);if(S.arch.length>12)S.arch.splice(0,S.arch.length-12);
   s.dw=(s.dw||0)+1;gain(s,'construcao',1.5);log(`📐 ${s.name} desenhou um estilo novo de casa: ${y.nome} (telhado ${ROOFS[y.roofT]}, janelas ${WINS[y.win]}${y.deco.length?', '+y.deco.map(k=>DECO[k].n).join(', '):''}).`);return y}
  return null;
 }
 function archStep(){
  if(S.steps%25===0){const ar=S.slimes.filter(x=>x.prof==='arquiteto');const s=ar.length?pick(ar):(known('tijolo')&&Math.random()<.3?S.slimes.slice().sort((a,b)=>(b.k.construcao||0)*genes(b).cri-(a.k.construcao||0)*genes(a).cri)[0]:null);if(s)tryArch(s)}
  if(S.steps%12===0){const top3=(S.arch||[]).slice().sort((a,b)=>b.fit-a.fit).slice(0,3),st=top3.length?top3[Math.floor(Math.random()*top3.length)]:null;if(st){const hs=S.buildings.filter(b=>B[b.type]&&B[b.type].home&&!top3.some(a=>a.id===b.st));if(hs.length&&canAfford({tijolos:5,madeira:5})){const h=pick(hs);h.st=st.id;S.res.tijolos-=5;S.res.madeira-=5}}}
 }

 // ===================== PONTES DE VERDADE =====================
 function bridgeStep(){
  if(S.steps%40!==0||!(known('engenharia')||known('cordas')))return;
  S.bridges=S.bridges||[];const max=2+Math.floor(S.slimes.length/12)+roleN('explora');if(S.bridges.length>=max||!canAfford({madeira:120,pedra:60}))return;
  const hub=S.buildings.find(b=>b.type==='praca')||S.buildings[0];if(!hub)return;
  const near=(x,y)=>pathSet.has(x+','+y)||S.buildings.some(b=>Math.abs(b.x-x)+Math.abs(b.y-y)<=3);
  const far=(x,y)=>S.bridges.every(br=>Math.abs(br.x-x)+Math.abs(br.y-y)>7);
  const b=S.bounds;const cands=[];
  for(let i=0;i<120;i++){const x=b.x0+2+Math.floor(Math.random()*(b.x1-b.x0-4)),y=b.y0+2+Math.floor(Math.random()*(b.y1-b.y0-4));if(T(x,y).t!=='W')continue;
   for(const [dx,dy] of [[1,0],[0,1]]){let a=0,c=0;while(T(x-dx*(a+1),y-dy*(a+1)).t==='W'&&a<6)a++;while(T(x+dx*(c+1),y+dy*(c+1)).t==='W'&&c<6)c++;const len=a+c+1;if(len>5)continue;
    const sx0=x-dx*(a+1),sy0=y-dy*(a+1),ex=x+dx*(c+1),ey=y+dy*(c+1);if(T(sx0,sy0).t!=='G'||T(ex,ey).t!=='G'||!inB(sx0,sy0)||!inB(ex,ey))continue;
    if(!(near(sx0,sy0)||near(ex,ey))||!far(x,y))continue;cands.push({x0:x-dx*a,y0:y-dy*a,dx,dy,len,s:[sx0,sy0],e:[ex,ey],dist:Math.hypot(x-hub.x,y-hub.y)})}}
  if(!cands.length)return;cands.sort((p,q)=>p.dist-q.dist);const c=cands[0];
  S.res.madeira-=120;S.res.pedra-=60;S.bridges.push({x:c.x0,y:c.y0,dx:c.dx,dy:c.dy,len:c.len,stone:known('engenharia')?1:0});
  for(const [px,py] of [c.s,c.e]){const k=px+','+py;if(!pathSet.has(k)&&!bAt.has(k)){pathSet.add(k);S.paths.push([px,py])}}
  const s=S.slimes.slice().sort((a,b)=>(b.k.construcao||0)-(a.k.construcao||0))[0];
  log(`🌉 ${s?s.name:'A vila'} construiu uma ponte ${known('engenharia')?'de pedra':'de madeira'} sobre o rio! Agora dá para atravessar sem nadar.`);if(S.bridges.length===1)hist('A vila construiu a primeira ponte sobre o rio.');
 }

 // ===================== VILAS NOVAS QUE EVOLUEM + MAPA QUE CRESCE =====================
 const VZW=16,VZH=24;
 function placeZone(v){
  const side=v.side||1,b=S.bounds,same=S.villages.filter(x=>x!==v&&x.zone&&(x.side||1)===side);
  const rows=Math.max(1,Math.floor((b.y1-b.y0-2)/VZH));const idx=same.length,col=Math.floor(idx/rows),row=idx%rows;
  const edge=side>0?(S.vedgeR??b.x1):(S.vedgeL??b.x0);if(side>0&&S.vedgeR===undefined)S.vedgeR=b.x1;if(side<0&&S.vedgeL===undefined)S.vedgeL=b.x0;
  const x0=side>0?S.vedgeR+1+col*VZW:S.vedgeL-VZW-col*VZW,y0=b.y0+1+row*VZH;
  v.zone={x0,x1:x0+VZW-1,y0,y1:y0+VZH-1};
  if(side>0&&b.x1<v.zone.x1+2)b.x1=v.zone.x1+2;if(side<0&&b.x0>v.zone.x0-2)b.x0=v.zone.x0-2;
  tcache.clear();
 }
 function inZone(x,y){for(const v of S.villages){const z=v.zone;if(z&&x>=z.x0&&x<=z.x1&&y>=z.y0&&y<=z.y1)return v}return null}
 function villageStep(){
  for(const v of S.villages){
   if(!v.zone){placeZone(v);countTrees()}
   if(v.era===undefined)v.era=Math.max(0,(S.era||0)-2);
   if(v.era<(S.era||0)&&Math.random()<.25){v.era++;log(`🏘️ ${v.name} cresceu e entrou na ${eraName(v.era)}!`);if(v.era%3===0)hist(`${v.name} chegou à ${eraName(v.era)}.`)}
   const cap=30+8*v.era;if(v.pop<cap&&Math.random()<.5)v.pop+=1+Math.floor(v.era/3);
   if(!v.marcos)v.marcos=[];const M2={artistas:['estatua','atelie','coreto'],inventores:['oficina','antena','observatorio'],agricultores:['moinho','horta','celeiro'],navegantes:['farol','estaleiro','ponte'],construtores:['torre','predio','edificio'],curandeiros:['enfermaria','fonte','jardim'],cozinheiros:['cozinha','mercado','chafariz']}[v.cult]||['praca'];
   if(v.marcos.length<Math.min(M2.length,1+Math.floor(v.era/2))){const m=M2[v.marcos.length];v.marcos.push(m);if(Math.random()<.5)log(`🏘️ ${v.name} construiu ${({estatua:'uma estátua',atelie:'um ateliê',coreto:'um coreto',oficina:'uma oficina',antena:'uma antena',observatorio:'um observatório',moinho:'um moinho',horta:'uma horta grande',celeiro:'um celeiro',farol:'um farol',estaleiro:'um estaleiro',ponte:'uma ponte',torre:'uma torre',predio:'um prédio',edificio:'um edifício',enfermaria:'uma enfermaria',fonte:'uma fonte',jardim:'um jardim',cozinha:'uma cozinha',mercado:'um mercado',chafariz:'um chafariz'})[m]||m}.`)}
   if(S.arch&&S.arch.length&&Math.random()<.2)v.st=bestArch().id;
  }
 }
 // ===================== BICHOS DA FLORESTA, LOBOS E O DRAGÃO =====================
 // raposas moram na floresta e roubam comida; lobos andam em matilha e tentam pegar slimes sozinhos; um dragão dorme na montanha e às vezes ataca
 const WNAMES={raposa:['Ruiva','Pimenta','Fagulha','Canela Brava','Rabo de Fogo','Espertinha'],lobo:['Cinzento','Uivo','Sombra','Presa','Lua Cheia','Trovoada','Garra']};
 function wildDen(far){const hub=S.buildings.find(b=>b.type==='praca')||{x:0,y:1},b=S.bounds;
  for(let i=0;i<80;i++){const x=b.x0+2+Math.floor(Math.random()*(b.x1-b.x0-4)),y=Math.max(-8,b.y0+2)+Math.floor(Math.random()*(b.y1-Math.max(-8,b.y0+2)-2));const t=T(x,y);if(t.t!=='T'||inZone(x,y))continue;const d=Math.hypot(x-hub.x,y-hub.y);if(d>=far&&d<=far+14)return{x,y}}
  return null}
 function wildStep(last){
  S.wild=S.wild||[];const n=S.slimes.length,hub=S.buildings.find(b=>b.type==='praca')||{x:0,y:1};
  if(S.steps%DAYSTEPS===30||!S.wildInit){S.wildInit=1;
   const want={raposa:Math.min(3,1+Math.floor(n/25)),lobo:n>=10?Math.min(5,2+Math.floor(n/30)):0};
   for(const k of ['raposa','lobo']){let have=S.wild.filter(a=>a.k===k).length;
    const den=k==='lobo'?(S.wild.find(a=>a.k==='lobo')||wildDen(12)):null;
    while(have<want[k]){const d=den||wildDen(9);if(!d)break;const used=S.wild.map(a=>a.nome);const nome=WNAMES[k].find(x=>!used.includes(x))||pick(WNAMES[k]);
     S.wild.push({id:S.nextId++,k,nome,x:d.x,y:d.y,hx:d.hx??d.x,hy:d.hy??d.y,mode:'casa'});have++;
     if(S.wildInit>1||Math.random()<.5)log(k==='lobo'?`🐺 Um lobo novo, ${nome}, entrou para a matilha da floresta.`:`🦊 Uma raposa espertinha chamada ${nome} fez a toca perto da vila.`)}}
   S.wildInit=2}
  const guards=S.slimes.filter(x=>x.prof==='guardiao'&&!(x.scared>0)&&!(x.hurt>0)),gk=guards.reduce((a,x)=>a+(x.k.defesa||0),0),torre=has('torre'),fog=has('fogueira'),night=clock(S.steps).night;
  const defend=(str)=>Math.min(.92,.1+guards.length*.12+gk/(gk+3000)*.3+(torre?.1:0)+(fog&&night?.1:0)+Math.min(3,cnt('cerca'))*.03-str*.01);
  for(const a of S.wild){
   if(a.mode==='casa'){if(Math.random()<.35){a.x=Math.round((a.hx+(Math.random()*6-3))*10)/10;a.y=Math.round((a.hy+(Math.random()*4-2))*10)/10}
    if(a.k==='raposa'&&Math.random()<(night?.0022:.0007)){const tg=S.buildings.find(b=>b.type==='celeiro')||S.buildings.find(b=>b.type==='cozinha')||pick(S.buildings);if(tg){a.mode='vai';a.tx=tg.x;a.ty=tg.y+1;a.alvo=tg.type}}
    continue}
   const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy);
   if(d>1.2){const m=Math.min(d,a.k==='lobo'?2.2:1.6);a.x=Math.round((a.x+dx/d*m)*10)/10;a.y=Math.round((a.y+dy/d*m)*10)/10;continue}
   if(a.mode==='vai'&&a.k==='raposa'){
    if(Math.random()<defend(6)){const g=guards.length?pick(guards):null;if(g){gain(g,'defesa',.8);g.ok++;if(last){g.x=a.x;g.y=a.y;g.say='Peguei você no flagra, '+a.nome+'!'}}
     if(Math.random()<.4)log(`🛡️ ${g?g.name:'Os slimes'} pegou a raposa ${a.nome} no flagra perto do ${B[a.alvo]?B[a.alvo].n.toLowerCase():'celeiro'} e ela fugiu sem levar nada!`)}
    else{const r=pick(['frutas','insetos','refeicoes'].filter(x=>(S.res[x]||0)>5))||'frutas',v=Math.round(Math.min((S.res[r]||0)*.06,15+n*.6));if(v>0){S.res[r]-=v;S.stolen=(S.stolen||0)+v}
     log(`🦊 A raposa ${a.nome} entrou de mansinho no ${B[a.alvo]?B[a.alvo].n.toLowerCase():'celeiro'} e roubou ${v} de ${RES[r].toLowerCase()}! ${guards.length?'Os guardiões chegaram tarde.':'A vila precisa de guardiões.'}`)}
    a.mode='volta';a.tx=a.hx;a.ty=a.hy;continue}
   if(a.mode==='vai'&&a.k==='lobo'){a.mode='volta';a.tx=a.hx;a.ty=a.hy;continue}
   if(a.mode==='volta'){a.mode='casa'}
  }
  // a matilha caça de noite: escolhe um slime que está trabalhando longe da praça
  const pack=S.wild.filter(a=>a.k==='lobo'&&a.mode==='casa');
  if(pack.length>=2&&night&&!S.hunt&&Math.random()<.004){
   const far=S.slimes.filter(x=>!(x.hurt>0)&&x.prof!=='guardiao'&&Math.hypot(x.x-hub.x,x.y-hub.y)>5);
   if(far.length){const v=pick(far);S.hunt={v:v.id,t:0};for(const a of pack){a.mode='vai';a.tx=v.x+(Math.random()*2-1);a.ty=v.y+(Math.random()*2-1)}log(`🐺 Auuu! A matilha de ${pack[0].nome} saiu da floresta e está rondando ${v.name}…`)}}
  if(S.hunt){S.hunt.t++;const v=S.slimes.find(x=>x.id===S.hunt.v);
   if(!v){S.hunt=null}
   else if(S.hunt.t>=3){const ws=S.wild.filter(a=>a.k==='lobo');
    if(Math.random()<defend(10+ws.length*3)){const gs=guards.slice().sort(()=>Math.random()-.5).slice(0,3);for(const g of gs){gain(g,'defesa',1.2);g.ok++;if(last){g.x=v.x+(Math.random()*2-1);g.y=v.y;g.say=fog?'Pra trás, lobos! Olha a tocha!':'Ninguém mexe com os nossos!'}}
     log(`🛡️ ${gs.length?gs.map(x=>x.name).join(', '):'Os slimes'} ${gs.length>1?'protegeram':'protegeu'} ${v.name}${fog?' com tochas acesas':''} e a matilha voltou correndo para a floresta!`);
     if(!(S.hist_lobo))hist('Os guardiões espantaram a matilha de lobos pela primeira vez.');S.hist_lobo=1}
    else{v.hurt=40;v.scared=20;if(last)v.say='Ai, ai… os lobos me pegaram de surpresa!';for(const x of S.slimes)addFact(x,'defesa','Lição: Lobos caçam quem está sozinho e longe da vila; andar em grupo protege.');
     log(`🐺 Os lobos cercaram ${v.name} e ${v.name} ficou machucado! Foi levado para ${has('enfermaria')?'a enfermaria':'casa'} para se recuperar. ${guards.length<2?'A vila precisa de mais guardiões!':''}`)}
    for(const a of ws){a.mode='volta';a.tx=a.hx;a.ty=a.hy}S.hunt=null}}
 }
 function dragonStep(last){
  const n=S.slimes.length;S.drag=S.drag||{nome:'Brasa',next:day()+4+Math.floor(Math.random()*4),vezes:0};const D=S.drag,b=S.bounds;
  if(D.lx===undefined){D.lx=Math.round(b.x0*.45);D.ly=Math.max(b.y0+2,-13)}
  if(D.fly){D.fly.t++;const F=D.fly;
   F.x=Math.round((F.x+(F.tx-F.x)*.25)*10)/10;F.y=Math.round((F.y+(F.ty-F.y)*.25)*10)/10;
   if(F.t===6){
    const guards=S.slimes.filter(x=>x.prof==='guardiao'&&!(x.hurt>0));
    const k=Math.max(1,Math.min(6,2+Math.floor(n/35)-Math.floor(guards.length/3)-(has('torre')?1:0)));
    const cands=S.buildings.filter(x=>!x.burn&&B[x.type]&&!['obra','praca','design','fogueira','cerca','fonte','ponte'].includes(x.type)&&Math.hypot(x.x-F.tx,x.y-F.ty)<9);
    const hit=[];for(let i=0;i<k&&cands.length;i++){const x=cands.splice(Math.floor(Math.random()*cands.length),1)[0];const lv=(B[x.type].lv||2)+(x.nv||1);x.burn={c:{madeira:80*lv,pedra:50*lv},got:{},d:day()};hit.push(x)}
    for(const g of guards.slice(0,5)){gain(g,'defesa',2);if(last){g.x=F.tx+(Math.random()*4-2);g.y=F.ty+(Math.random()*2-1);g.say='Joguem água! Protejam os filhotes!'}}
    for(const x of S.slimes.filter(()=>Math.random()<.4))x.scared=15;
    D.vezes++;D.last=day();
    log(`🐉 O dragão ${D.nome} acordou e voou sobre a vila soltando fogo! Queimou ${hit.length?hit.map(x=>B[x.type].n.toLowerCase()).join(', '):'só um pedaço do mato'}. ${guards.length?guards.slice(0,3).map(x=>x.name).join(', ')+' lutaram com baldes de água e ele voltou para a montanha.':'Sem guardiões, ninguém conseguiu espantá-lo.'} Agora é hora de reconstruir!`);
    hist(D.vezes===1?`O dragão ${D.nome} atacou a vila pela primeira vez.`:`O dragão ${D.nome} atacou a vila de novo (${D.vezes}ª vez).`);if(D.vezes===1)legend(`o dragão ${D.nome}, que dorme na montanha`);
    F.tx=D.lx;F.ty=D.ly}
   if(F.t>=14){D.fly=null;D.next=day()+6+Math.floor(Math.random()*7)}
   return}
  if(n>=12&&day()>=D.next&&clock(S.steps).hour>9&&Math.random()<.02){const hub=S.buildings.find(x=>x.type==='praca')||{x:0,y:1};D.fly={t:0,x:D.lx,y:D.ly,tx:hub.x+(Math.random()*10-5),ty:hub.y+(Math.random()*6-3)};
   log(has('torre')?`🔔 A torre de vigia viu o dragão ${D.nome} saindo da montanha! Todos para dentro!`:`🐉 Um rugido enorme veio da montanha… o dragão ${D.nome} acordou!`)}
  // reconstrução: os construtores consertam as casas queimadas aos pouquinhos
  if(S.steps%5===0){const burnt=S.buildings.filter(x=>x.burn);if(burnt.length){const x=burnt[0],bl=S.slimes.filter(s=>s.profD==='construcao'||s.task==='construcao').length+1;let done=true;
   for(const [r,need] of Object.entries(x.burn.c)){const got=x.burn.got[r]||0;if(got>=need)continue;done=false;const v=Math.min(Math.max(0,(S.res[r]||0)-5),need-got,bl*.3);if(v>0){S.res[r]-=v;x.burn.got[r]=Math.round((got+v)*10)/10}}
   if(done){delete x.burn;const s=S.slimes.filter(q=>q.profD==='construcao').sort((p,q)=>(q.k.construcao||0)-(p.k.construcao||0))[0];log(`🔨 ${s?s.name+' e os construtores':'Os construtores'} reconstruíram ${B[x.type].n.toLowerCase()} que o dragão tinha queimado!`)}}}
 }
 // ===================== EVOLUÇÃO SEM FIM =====================
 // depois da árvore de descobertas, a vila continua descobrindo coisas novas para sempre (geradas), gastando os pontos guardados
 // substantivos com gênero (m/f) e adjetivos [masculino, feminino]
 const FUTN={natureza:[['Pomar:m','Floresta:f','Semente:f','Jardim:m','Colmeia:f'],[['das nuvens'],['que canta'],['de cristal'],['gigante'],['lunar'],['que brilha'],['de estrelas'],['arco-íris']]],
  construcao:[['Tijolo:m','Ponte:f','Torre:f','Muro:m','Telhado:m'],[['flutuante'],['de luz'],['que cresce'],['de vidro vivo'],['de nuvem'],['que se conserta sozinho','que se conserta sozinha']]],
  carpintaria:[['Madeira:f','Engrenagem:f','Roda:f','Martelo:m'],[['que dobra'],['de mel'],['eterno','eterna'],['dançante'],['sem peso']]],
  pedra:[['Pedra:f','Cristal:m','Mina:f','Metal:m'],[['que flutua'],['do fundo da Terra'],['que guarda luz'],['estelar'],['líquido','líquida']]],
  culinaria:[['Sopa:f','Geleia:f','Forno:m','Pão:m'],[['que dá energia'],['de estrela'],['das cores'],['infinito','infinita'],['que nunca estraga']]],
  ciencia:[['Teoria:f','Máquina:f','Mapa:m','Lente:f','Computador:m'],[['do tempo'],['das estrelas'],['dos sonhos'],['quântico','quântica'],['das gotas'],['do universo']]],
  arte:[['Música:f','Pintura:f','Dança:f','Teatro:m'],[['das galáxias'],['de luz'],['que conta histórias'],['que flutua'],['das cores novas']]],
  saude:[['Remédio:m','Abraço:m','Chá:m','Curativo:m'],[['de luz'],['que cura tristeza'],['das estrelas'],['gelatinoso'],['que faz viver mais']]],
  defesa:[['Escudo:m','Muralha:f','Sino:m','Farol:m'],[['de luz'],['invisível'],['que espanta dragões'],['de som'],['encantado','encantada']]],
  agua:[['Fonte:f','Barco:m','Chuva:f','Rio:m'],[['que voa'],['de cristal'],['inteligente'],['das nuvens'],['que nunca seca']]]};
 const futCost=()=>Math.round(450000*(1+(S.futN||0)*.15));
 const invCost2=()=>Math.round(400000*(1+(S.invN||0)*.04));
 const futBonus=d=>(S.fut||[]).filter(f=>f.d===d).length*.03;
 function futStep(){
  // escolhe o domínio que a vila mais precisa ou mais gosta
  const nd=needs();const ds=DK.slice().sort((a,b)=>(nd[b]||0)+Math.random()*1.5-(nd[a]||0)-Math.random()*1.5);const d=ds[0];
  const [A,Bn]=FUTN[d]||FUTN.ciencia;let nome=null;
  const mk=()=>{const [n,g]=pick(A).split(':'),ad=pick(Bn);return n+' '+(g==='f'&&ad[1]?ad[1]:ad[0])};
  for(let i=0;i<40;i++){const t=mk();if(!(S.fut||[]).some(f=>f.n===t)){nome=t;break}}
  if(!nome)nome=mk()+' '+((S.futN||0)+1);
  return{d,nome};
 }
 function tradeStep(){
  // caravanas levam o excesso de recursos para as vilas vizinhas, que mandam de volta ideias e ajudam a crescer
  if(S.steps%DAYSTEPS!==150||!S.villages.length)return;
  const out=[];for(const r of ['madeira','pedra','tijolos','arte','ferramentas','ervas','agua','remedios','mudas']){const c=capOf(r);if((S.res[r]||0)>c*.85){const v=Math.round((S.res[r]-c*.6));S.res[r]-=v;out.push([r,v])}}
  if(!out.length)return;const tot=out.reduce((a,x)=>a+x[1],0);const vs=S.villages.slice().sort((a,b)=>(a.era||0)-(b.era||0)||a.pop-b.pop);const v=vs[0];
  v.pop+=Math.max(1,Math.round(tot/4000));v.trade=(v.trade||0)+tot;if((v.era||0)<(S.era||0)+2&&Math.random()<.3)v.era=(v.era||0)+1;
  const rp=Math.round(tot*.4);S.rp=(S.rp||0)+rp;S.traded=(S.traded||0)+tot;
  const s=S.slimes.filter(x=>x.prof==='comerciante')[0]||pick(S.slimes);gain(s,'arte',2);
  log(`🐪 ${s.name} levou uma caravana para ${v.name} com ${out.slice(0,3).map(([r,x])=>fmt(x)+' de '+RES[r].toLowerCase()).join(', ')}${out.length>3?' e mais':''}. Em troca, ${v.name} mandou ideias novas para os sábios!`);
 }
 function civStep(){
  research();evoStep();spoil();obraStep();archStep();bridgeStep();if(S.steps%10===0)profStep();tradeStep();if(S.steps%DAYSTEPS===50)villageStep();for(let i=0,n=3+roleN('lingua')*2;i<n;i++)nameGame(false);if(S.steps%DAYSTEPS===150)langDay();
  if(S.steps%10===0){generations();colonies();pollution()}
  events();
  if(has('fabrica'))add('ferramentas',.1*cnt('fabrica'));
 }
 function step(last){
  const n=S.slimes.length,tools=1+Math.min(.5,(S.res.ferramentas||0)*.02);
  const hungry=S.res.frutas+S.res.refeicoes+S.res.insetos<=0.01;
  spawnBugs();
  S.alerta*=.97;S.threat=Math.max(0,S.threat-.004);
  let busy=[];if(S.pred)busy=predStep(last)||[];else predSpawn();wildStep(last);dragonStep(last);
  const low=S.res.frutas+S.res.insetos+S.res.refeicoes*2<n*4;
  const ck=clock(S.steps);
  if(ck.si!==S.seasonIdx){S.seasonIdx=ck.si;festival(['Festa das Flores','Festa do Verão','Festa da Colheita','Festa das Lanternas'][ck.si]);log(['A primavera chegou! Flores por toda parte e muitos insetos voando.','Chegou o verão: as árvores estão carregadas de frutas.','O outono chegou: as folhas caem e os slimes começam a guardar comida para o inverno.','O inverno chegou: as árvores quase não dão frutas. Hora de usar a comida guardada!'][ck.si])}
  const M=(ck.night?.6:1)*(1+vbonus())*techAll()*eventMult('geral')*tools*(hungry?.5:1+Math.min(.3,(S.res.arte||0)/200+(has('praca')?.1:0)+(S.res.remedios>1?.05:0)));
  add('frutas',.12*Math.min(n,fruitTrees/2+1)*(has('horta')?1.3:1)*(ck.night?.6:1)*ck.season.fr);// a floresta só deixa cair um pouco: o resto precisa ser colhido fresquinho
  S.res.frutas*=has('celeiro')?(cnt('celeiro')>1?.99995:.9999):ck.si===1?.9993:.9996;
  add('madeira',.15*n*M);
  const nd=needs(),hasCac=S.slimes.some(x=>x.prof==='cacador');
  for(const s of S.slimes.slice()){if(busy.includes(s))continue;if(s.hurt>0){s.hurt-=1+(has('enfermaria')?1:0)+Math.min(2,S.slimes.filter(q=>q.profD==='saude').length*.3);if(last){const en=S.buildings.find(b=>b.type==='enfermaria');if(en){s.x=en.x+Math.random()*1.6-.8;s.y=en.y+1.2}s.task=null;s.say='Estou me recuperando, já já volto a trabalhar.'}continue}if(s.scared>0){s.scared--;if(last){s.task=null;if(!s.say||!/medo/.test(s.say))s.say='Ainda estou com um pouquinho de medo…'}continue}if(S.bugs.length&&Math.random()<(low?.35:.1)*Math.min(1,S.bugs.length/(S.slimes.length*.25))*(s.prof==='cacador'?4:hasCac?.3:1)&&hunt(s,last))continue;doTask(s,nd,last)}
  let need=.35*n*(ck.si===3?1.15:1);const meals=Math.min(S.res.refeicoes,need/2);S.res.refeicoes-=meals;need-=meals*2;const bi=Math.min(S.res.insetos,need*.5);S.res.insetos-=bi;need-=bi;S.res.frutas=Math.max(0,S.res.frutas-need);
  if(n>1&&Math.random()<.3){const a=pick(S.slimes),b=pick(S.slimes);if(a!==b){const[t,l]=level(a)>=level(b)?[a,b]:[b,a],d=profOf(t);if(d)gain(l,d,.3*(has('biblioteca')?1.25:1))}}
  if(hungry&&ck.si===3&&Math.random()<.05){const x=pick(S.slimes);if(addFact(x,'culinaria','Lição: Guardar comida no outono ajuda a passar o inverno.'))log(`${x.name} sentiu fome no inverno e aprendeu: guardar comida no outono ajuda a passar o inverno.`)}
  if(has('viveiro')&&S.res.mudas>=1&&Math.random()<.3&&plantTree()){S.res.mudas-=1;log('Uma muda nova foi plantada na floresta.')}
  S.steps=(S.steps||0)+1;
  civStep();if(last)for(let i=0;i<4;i++)nameGame(true);
  if(S.steps%3===0){autoBuild();checkExpand()}
  if(S.steps%4===0)replant();
  if(S.steps%15===0)upgrade();
  if(S.steps%5===0&&S.ideas.length)workIdeas();
  if(has('estaleiro')&&S.steps%4===0)add('refeicoes',.4*(S.buildings.find(b=>b.type==='estaleiro').nv||1));
  if(has('hangar')&&S.steps%60===0){const x=pick(S.slimes);gain(x,pick(DK),.6);if(Math.random()<.15)log(`Um aviãozinho voltou de longe e ${x.name} aprendeu uma novidade.`)}
  if(S.steps%(hasRole('comercio')?4:10)===0&&has('mercado'))market();
 }
 function capOf(k){const n=S.slimes.length,cel=1+.5*cnt('celeiro');if(k==='frutas'||k==='refeicoes'||k==='insetos')return Math.round((300+60*n)*cel);if(k==='madeira'||k==='pedra'||k==='tijolos')return 400+80*n;if(k==='ferramentas'||k==='remedios')return 100+15*n;return 300+50*n}
 function run(steps){for(let i=0;i<steps;i++){step(i===steps-1);if(i%20===0)for(const k in S.res)if(S.res[k]>capOf(k))S.res[k]=capOf(k)}for(const k in S.res)S.res[k]=Math.round(Math.max(0,Math.min(S.res[k],capOf(k)))*100)/100}
 function news(){const l=S.log.slice(0,25).map(x=>x.t).filter(t=>/(nasceu|construiu|apareceu|espantaram|melhorou|chegou|cresceu|primavera|verão|outono|inverno|caçou)/i.test(t)&&!/(ideia de|ensinou|pedido de|conversou)/.test(t));return l.length?pick(l.slice(0,6)):null}
 // entende o tipo de pergunta e o assunto: "o que é X", "quem foi X", "como funciona X", "por que X"...
 const ANS={};
 function qInfo(text){
  const t=String(text||'').trim().replace(/[?!.]+$/,'').replace(/\s+/g,' ');const n=norm(t);
  const P=[[/^(?:voce sabe |vc sabe |sabe |me (?:diz|fala|conta|explica) )?(?:o )?(?:que|oque) (?:e|eh|sao|significa|quer dizer|seria) (?:um |uma |o |a |os |as )?(.+)/,'oque'],
   [/^(?:voce sabe |sabe )?quem (?:foi|e|eh|era|sao|inventou|descobriu|criou) (?:o |a |os |as )?(.+)/,'quem'],
   [/^(?:voce sabe |sabe )?como (?:funciona|funcionam|e feito|e feita|sao feitos|se faz|faz|nasce|nascem|vive|vivem|surgiu|surgem|e) (?:o |a |os |as |um |uma )?(.+)/,'como'],
   [/^(?:voce sabe |sabe )?(?:por que|porque|pq|por qual motivo) (?:o |a |os |as )?(.+)/,'porque'],
   [/^(?:voce sabe |sabe )?onde (?:fica|ficam|vive|vivem|mora|moram|esta|estao|e) (?:o |a |os |as )?(.+)/,'onde'],
   [/^(?:voce sabe |sabe )?quando (?:foi|e|surgiu|nasceu|aconteceu|comecou|inventaram) (?:o |a |os |as )?(.+)/,'quando'],
   [/^(?:voce sabe |sabe )?(?:quanto|quantos|quantas) (.+)/,'quanto'],
   [/^(?:me )?(?:fala|conta|explica|ensina)(?: mais)? (?:sobre|de|do|da|dos|das) (.+)/,'oque']];
  for(const [re,k] of P){const m=n.match(re);if(m){let tp=m[1].replace(/\b(voce|vc|pra mim|por favor|ai|hein|mesmo)\b/g,'').replace(/\s+/g,' ').trim();
   // devolve o assunto com os acentos originais quando possível
   const ws=tp.split(' ').filter(Boolean),orig=t.split(' ');const out=ws.map(w=>orig.find(o=>norm(o).replace(/[^a-z0-9-]/g,'')===w)||w).join(' ');
   if(tp.length>=2)return{k,topic:out.slice(0,60)}}}
  return null;
 }
 function aboutSlime(x){const pi=x.prof&&profInfo(x.prof);return `${x.name} é ${pi?pi.n.toLowerCase():profName(x).toLowerCase()} de nível ${level(x)}${x.apr?`, aprendiz de ${(S.slimes.find(m=>m.id===x.apr)||{}).name||'um mestre'}`:''}${x.suc&&S.slimes.find(m=>m.id===x.suc)?`, e está ensinando ${(S.slimes.find(m=>m.id===x.suc)).name}`:''}. Agora está ${x.task&&TASK[x.task]?TASK[x.task].v:'descansando'}.`}
 function answer(s,text,author,fr){
  author=author||'amigo';fr=fr||{n:1};
  const t=norm(text).trim(),n=S.slimes.length,ck=clock(S.steps),r=S.res;
  const isQ=/\?\s*$/.test(text.trim())||/^(o que|oque|como|por que|porque|pq|quem|onde|quando|qual|quais|quanto|sera|voce sabe|me (diz|fala|conta))\b/.test(t);
  if(isQ&&/(email|e-mail|telefone|celular|whats|endereco|onde (ele|ela|fulano|voce)? ?mora|senha|cpf|\bip\b|\buid\b|quem (te )?(falou|disse|mandou|escreveu|conversou)|quem esteve|outras pessoas|outros visitantes|nome (dele|dela|de quem)|dados)/.test(t))
   return 'Isso eu não conto! O que os visitantes falam comigo e os dados de cada um ficam bem guardadinhos. Mas posso contar coisas da floresta!';
  if(/(obrigad|valeu|brigad)/.test(t)&&t.length<40)return pick([`De nada, ${author}! Amigos se ajudam!`,`Imagina! Eu que agradeço por conversar comigo.`,`Por nada! Volta sempre, tá?`]);
  if(/^(tchau|ate logo|ate mais|ate amanha|fui|xau|bye)/.test(t))return pick([`Tchau, ${author}! Vou ficar aqui cuidando da vila. Volta logo!`,`Até mais! Quando você voltar vou ter coisas novas para contar.`,`Tchauzinho! Vou guardar nossa conversa na minha gelatina.`]);
  if(/(gosto de voce|te amo|amo voce|voce e fofo|fofinho|fofinha|voce e lindo|voce e linda|meu amigo|minha amiga)/.test(t))return pick([`Ownn, ${author}! Fiquei até mais azulzinho de vergonha. Também gosto muito de você!`,'Que fofo! Você é meu amigo humano favorito.','Hihi, assim eu derreto! Mas não muito, senão viro poça.']);
  if(/(piada|algo engracado|me faz rir)/.test(t))return pick(JOKES);
  if(/(vamos brincar|brincadeira|adivinha|charada)/.test(t))return pick(['Adivinha: o que é, o que é, cai em pé e corre deitado? É a chuva!','O que é, o que é: tem dentes mas não morde? O pente! Agora é sua vez de me perguntar uma!','O que é, o que é: quanto mais se tira, maior fica? Um buraco! Hihi.']);
  if(/(como foi (o )?seu dia|novidade|o que aconteceu|o que ha de novo|me conta (uma )?novidade)/.test(t)){const n0=news();return n0?`Olha só o que aconteceu por aqui: ${n0} E o seu dia, como foi?`:`Hoje foi tranquilo: passei o tempo ${s.task&&TASK[s.task]?TASK[s.task].v:'descansando'}. E você, fez o quê?`}
  if(/(comida favorita|gosta de comer|o que voce come)/.test(t))return `Eu adoro ${profOf(s)==='culinaria'?'geleia de frutas vermelhas que eu mesmo faço':profOf(s)==='natureza'?'frutas fresquinhas, direto do pé':'grilinhos crocantes e frutinhas'}! E você, qual é a sua comida favorita?`;
  if(/(do que voce gosta|o que voce gosta|seu hobby|o que te deixa feliz)/.test(t))return `Eu gosto muito de ${profOf(s)?TASK[profOf(s)].v:'explorar a floresta'} e de conversar com amigos como você. E você, do que gosta de fazer?`;
  if(/^(oi+|ola|ole|eai|e ai|bom dia|boa tarde|boa noite|hey|salve)\b/.test(t)&&t.length<25){
   if(fr.n>1){const n0=news();return `Oi de novo, ${author}! Que bom que você voltou${fr.last?`. Da última vez você me ensinou sobre ${fr.last}`:''}! ${n0?'Olha a novidade: '+n0:'Quer ver o que eu aprendi?'}`}
   return `Oi, ${author}! Eu sou ${s.name}, ${profName(s).toLowerCase()} de nível ${level(s)}. ${ck.night?'Está de noite aqui, mas ainda estou acordadinho.':'Que bom te conhecer!'} Pode me perguntar coisas ou me ensinar o que você sabe!`}
  if(false)
   return `Oi! Eu sou ${s.name}, ${profName(s).toLowerCase()} de nível ${level(s)}. ${ck.night?'Está de noite aqui, mas ainda estou acordadinho.':'Que bom te ver por aqui!'} Quer saber o que estou fazendo ou o que já aprendi?`;
  if(/(tudo bem|como (voce )?(esta|vai)|ta bem|como se sente)/.test(t)){
   const food=r.frutas+r.insetos+r.refeicoes*2,hung=food<n*2;
   return s.scared>0?'Ainda estou um pouquinho assustado com o último bicho que apareceu… mas já vai passar!':S.pred?`Estou atento! ${PRED[S.pred.k].art[0].toUpperCase()+PRED[S.pred.k].art.slice(1)} ${PRED[S.pred.k].n} está rondando a vila.`:hung?'Estou com um pouco de fome. A vila precisa de mais comida!':'Estou ótimo! A barriga está cheia e a vila está tranquila.';
  }
  if(/(seu nome|quem (e|eh) voce|quem voce e|voce e quem)/.test(t))return `Eu sou ${s.name}! Sou ${profName(s).toLowerCase()}, estou no nível ${level(s)} e já juntei ${fmt(total(s))} de conhecimento.`;
  {const other=S.slimes.find(x=>x!==s&&x.name.length>2&&new RegExp('\\b'+norm(x.name).replace(/[^a-z0-9 ]/g,'')+'\\b').test(t));if(other&&/(quem|como (esta|vai)|onde|conhece|amig)/.test(t)&&!/(o que|oque) (e|eh|sao)/.test(t))return `Conheço sim! ${aboutSlime(other)}`}
  if(/(sua profissao|seu oficio|seu trabalho|qual (e )?(a )?sua (profissao|funcao)|o que voce faz)/.test(t)){const pi=s.prof&&profInfo(s.prof),ap=s.suc&&S.slimes.find(x=>x.id===s.suc);return pi?`Eu sou ${pi.n.toLowerCase()}! ${ap?`Estou ensinando ${ap.name} para continuar meu ofício um dia.`:'Ainda estou escolhendo um aprendiz para ensinar tudo o que sei.'}${s.tradicao&&s.tradicao.length?` Aprendi com ${s.tradicao.slice(-1)[0]}.`:''}`:s.apr?`Sou aprendiz! Estou aprendendo o ofício de ${(s.aprN||'').toLowerCase()} com ${(S.slimes.find(x=>x.id===s.apr)||{}).name||'meu mestre'}.`:'Ainda estou escolhendo meu ofício!'}
  if(/dragao|brasa/.test(t)){const D=S.drag;return D?(D.fly?`Socorro! O dragão ${D.nome} está voando sobre a vila agora!`:`O dragão ${D.nome} dorme lá na montanha, do lado ${D.lx<0?'esquerdo':'direito'} do mapa.${D.vezes?` Ele já atacou ${D.vezes} ${D.vezes>1?'vezes':'vez'}, e a gente sempre reconstrói tudo.`:' Ainda não atacou… tomara que continue dormindo!'} Os guardiões ficam de olho.`):'Dragão? Ainda não vi nenhum por aqui… ainda bem!'}
  if(/(guardi|quem protege|quem defende)/.test(t)){const gs=S.slimes.filter(x=>x.prof==='guardiao');return gs.length?`Nossos guardiões são ${gs.map(x=>x.name).join(', ')}. Eles espantam raposas, lobos e até o dragão!`:'Ainda não temos guardiões… precisamos de alguém corajoso!'}
  if(/(lobo|matilha)/.test(t)){const ws=(S.wild||[]).filter(a=>a.k==='lobo');return ws.length?`A matilha da floresta tem ${ws.length} lobos: ${ws.map(a=>a.nome).join(', ')}. De noite eles tentam pegar quem trabalha longe da praça, por isso andamos juntinhos.`:'Por enquanto não tem lobos perto da vila.'}
  if(/raposa/.test(t)){const ws=(S.wild||[]).filter(a=>a.k==='raposa');return ws.length?`As raposas espertinhas ${ws.map(a=>a.nome).join(', ')} vivem tentando roubar comida do celeiro!${S.stolen?` Já levaram ${fmt(S.stolen)} porções.`:''}`:'Não vi raposas hoje.'}
  if(/(grande obra|obra|construindo agora|monumento)/.test(t)&&isQ){const o=S.obra;return o?`Estamos construindo a ${o.n}! ${o.d}`:(S.obras||[]).length?`Já terminamos ${S.obras.map(x=>x.n).join(', ')}. Logo vamos votar a próxima obra!`:'Ainda vamos votar a primeira grande obra da vila!'}
  if(/(arvore|floresta|desmat|cort)/.test(t)&&/(cort|replant|derrub)/.test(t))return `Às vezes cortamos uma árvore perto das casas para construir, mas sempre plantamos outra bem mais longe. ${S.cutTotal?`Já cortamos ${S.cutTotal} e replantamos ${S.replanted||0}!`:'Ainda não precisamos cortar nenhuma.'}`;
  if(/(estraga|apodrec|comida)/.test(t)&&isQ)return `Nossa comida estraga com o tempo, então todo dia alguém sai para colher frutas e caçar insetos fresquinhos. Agora temos ${fmt(r.frutas)} frutas, ${fmt(r.insetos)} insetos e ${fmt(r.refeicoes)} refeições.`;
  if(/(fazendo|trabalhando|ocupad)/.test(t))return s.task&&TASK[s.task]?`Agora estou ${TASK[s.task].v}. Já tive ${s.ok} acertos e ${s.err} erros, e aprendi com todos!`:'Estou descansando um pouquinho.';
  if(/(quantos slimes|quantos voces|quantos sao|quantos tem)/.test(t))return `Somos ${n} slimes na vila: ${S.slimes.slice(0,6).map(x=>x.name).join(', ')}${n>6?' e mais alguns':''}.`;
  if(/(estacao|que dia|que horas|hora|noite|frio|calor|inverno|verao|outono|primavera)/.test(t)&&!/(como|por que|porque)/.test(t))
   return `Aqui é ${ck.season.n.toLowerCase()}, dia ${ck.day} do mundo, por volta das ${Math.floor(ck.hour)}h. ${['Tem flores e insetos por toda parte!','As árvores estão carregadas de frutas!','Estamos guardando comida para o inverno.','Faz frio e quase não tem frutas, então usamos a comida guardada.'][ck.si]}`;
  if(/(perigo|lobo|raposa|javali|bicho|ataque|defesa|proteg)/.test(t)&&/\?|como|tem|esta|vai/.test(t)){
   const pro=['cerca','fogueira','torre'].filter(has).map(x=>B[x].n.toLowerCase());
   return (S.pred?`Cuidado, ${PRED[S.pred.k].art} ${PRED[S.pred.k].n} está perto da vila agora! `:'Agora está tudo calmo. ')+(pro.length?`Nós já temos ${pro.join(', ')} para nos proteger.`:'Ainda não temos proteções, mas os guardiões estão aprendendo.');
  }
  if(/(que era|qual era|em que era|qual a era|era de voces|era voces)/.test(t))return `Estamos na ${eraIcon(S.era||0)} ${eraName(S.era||0)}! Já fizemos ${Object.keys(S.disc).length} descobertas${S.invN?` e ${S.invN} invenções`:''}. ${S.cur&&S.cur!=='inv'?`Agora os sábios estudam ${DISC[S.cur][0].toLowerCase()}.`:S.cur==='inv'?'Agora estamos inventando coisas que ninguém nunca viu!':''}`;
  if(/(descobri|invent|pesquisando|estudando|tecnologia)/.test(t)){const last=Object.entries(S.disc).sort((a,b)=>b[1]-a[1])[0];return `${S.inv[0]?`A última invenção foi: ${S.inv[0]}! `:last?`A última descoberta foi ${DISC[last[0]][0].toLowerCase()}. `:''}${S.cur==='inv'?'Agora estamos inventando algo novinho.':S.cur?`Agora estamos estudando ${DISC[S.cur][0].toLowerCase()}: ${DISC[S.cur][5].toLowerCase()}`:''} Quer me ensinar alguma coisa que ajude?`}
  if(/(lenda|historia da vila|conta uma historia|era uma vez)/.test(t)){const L=S.culture.legends;if(L.length)return `${pick(L).t}. Os mais velhos contam essa história nas festas!`;const h=S.history[S.history.length-1];return h?`No começo de tudo, ${h.t.charAt(0).toLowerCase()+h.t.slice(1)} Desde então muita coisa aconteceu!`:'Nossa história está só começando!'}
  if(/(cancao|musica|canta|cantar)/.test(t)){const so=S.culture.songs;return so.length?`Uma das nossas músicas favoritas é “${pick(so).n}”! Lá-lá-lá… 🎵 Você sabe alguma canção?`:'Ainda estamos aprendendo a fazer músicas. Me ensina uma?'}
  if(/(outras vilas|outra vila|vizinh|colonia)/.test(t))return S.villages.length?`Temos ${S.villages.length} vilas amigas: ${S.villages.map(v=>`${v.name} (vila de ${v.cult})`).join(', ')}. Elas mandam caravanas com presentes!`:'Ainda somos só uma vila. Quando ficarmos bem cheios, um grupo vai partir para fundar uma vila nova!';
  if(/(problema|seca|enchente|praga|poluicao|gripe|tempestade|apagao)/.test(t)&&/\?|como|tem|esta/.test(t)){const ev=S.event&&EVENTS[S.event.k];return ev?`Estamos enfrentando: ${ev.n}. ${ev.d} ${S.event.soft?'Mas já sabemos lidar com isso!':`Os sábios estão estudando ${DISC[ev.sol][0].toLowerCase()} para resolver.`}`:'Agora está tudo em paz, sem problemas na vila!'}
  if(/(idade|quantos anos|quantos dias|velho|velhinho)/.test(t))return s.gen===1?`Eu sou o ancião fundador! Estou aqui desde o primeiro dia, há ${day()} dias.`:`Tenho ${ageDays(s)} dias de vida. Quando eu ficar bem velhinho, vou virar uma gotinha de memória e meu saber fica nos livros da biblioteca.`;
  if(/(precisa|falta|necessita)/.test(t)){const nd=needs(),top=DK.slice().sort((a,b)=>nd[b]-nd[a])[0];return nd[top]>0?`A vila está precisando de mais ${DOMS[top].n.toLowerCase()}. Se você souber algo sobre isso, me ensina!`:'A vila está bem servida agora. Mas sempre dá para aprender mais!'}
  if(/(o que (voce )?(sabe|aprendeu)|me (conta|ensina) (algo|alguma)|curiosidade)/.test(t)){const f=pick(s.facts.filter(x=>x.src||/^Lição/.test(x.f))||[]);return f?`Uma coisa que eu aprendi: ${f.f.replace(/^Lição: /,'')}`:`Sei que ${pick(ENC[profOf(s)||'natureza'])[0].toLowerCase()+pick(ENC[profOf(s)||'natureza']).slice(1)}`}
  if(!isQ)return null;
  // procura no que a vila sabe (só fatos pesquisados, lições e saberes da floresta; nunca o que outros visitantes escreveram)
  const qi=qInfo(text);ANS.qi=qi;const q=words(qi?qi.topic:text);if(!q.length)return null;
  let best=null,bs=0;
  const consider=(f,who)=>{const w=new Set(words(f));let sc=0;for(const x of q)if(w.has(x)||(!qi&&[...w].some(y=>y.length>4&&(y.startsWith(x.slice(0,5))||x.startsWith(y.slice(0,5))))))sc++;if(qi&&sc===q.length&&norm(f).startsWith(norm(qi.topic).slice(0,12)))sc+=.5;if(sc>bs){bs=sc;best={f,who}}};
  for(const x of S.slimes)for(const f of x.facts)if((f.src||/^Lição/.test(f.f))&&safeText(f.f))consider(f.f.replace(/^Lição: /,''),x===s?null:x.name);
  for(const d of DK)for(const f of ENC[d])consider(f,null);
  if(qi&&best&&(bs<q.length||(qi.k!=='oque'&&bs<2)))best=null;
  if(best&&bs>=Math.min(2,q.length))return best.who?`Hmm, ${best.who} me contou uma coisa sobre isso: ${best.f}`:`Eu sei! ${best.f}`;
  const tema=clean(text).replace(/[?!.]+$/,'').slice(0,80);
  if(S.queue.length<6&&safeText(tema)&&!S.queue.some(x=>x.tema===tema))S.queue.push({slime:s.id,tema});
  ANS.unknown=1;
  return safeText(tema)?`Ainda não sei responder isso… Vou pesquisar e te conto aqui no chat quando descobrir!`:'Hmm, esse assunto não é para slimes. Vamos falar da floresta, da vila ou de como construir coisas?';
 }
 // ---- fala que evolui: nível de fala + personalidade, memória, pedidos de ajuda e humor ----
 const falaTier=s=>{const f=s.fala||0;return f<8?0:f<25?1:f<55?2:3};
 const FALA_N=['filhote','simples','fluente','eloquente'];
 function voice(s,reply,author,fr,ctx){
  const g=genes(s),t=falaTier(s),ck=clock(S.steps),n=S.slimes.length,r=S.res;
  if(ctx.rude||ctx.unsafe)return reply;
  if(t===0){const f=(reply.match(/^[^.!?]*[.!?]/)||[reply])[0].trim();return (f.length>90?f.slice(0,88)+'…':f)+' '+pick(['Hihi!','Eu gosto de aprender!','Ainda sou pequenininho…','Fala mais devagar? Hihi.'])}
  let pre='',extras=[];
  if(s.scared>0)pre='(ainda tremendo) ';else if(S.culture&&S.culture.fest&&S.culture.fest.until>(S.steps||0))pre='🎉 Hoje é festa na vila! ';else if(r.frutas+(r.insetos||0)+r.refeicoes*2<n*2)pre='Minha barriga está roncando, mas tudo bem… ';else if(ck.night&&Math.random()<.4)pre='*bocejo* ';
  if(t>=2){
   if(fr.t&&fr.n>1&&fr.t.sid===s.id&&Math.random()<.5){const dok=(s.ok||0)-fr.t.ok;if(dok>0)extras.push(`Lembra que você me ensinou sobre ${DOMS[fr.t.d].n.toLowerCase()}? Desde então acertei ${dok} ${dok>1?'vezes':'vez'} no trabalho!`)}
   const nd=needs(),top=DK.slice().sort((a,b)=>nd[b]-nd[a])[0];
   if(nd[top]>0&&!/\?\s*$/.test(reply)&&Math.random()<.35*(g.soc))extras.push(`Ah, a vila está precisando de ${DOMS[top].n.toLowerCase()}. Você sabe alguma coisa disso para me ensinar?`);
   if(g.cri>1.04&&S.designs.length&&Math.random()<.3){const d=S.designs.slice().sort((a,b)=>b.d-a.d)[0];extras.push(`Sabia que estamos desenhando máquinas novas? A mais recente é o ${d.nome}!`)}
   if(g.cur>1.04&&!/\?\s*$/.test(reply)&&Math.random()<.35)extras.push(pick(['E você, o que anda aprendendo?','Posso te fazer uma pergunta? Qual é a coisa mais legal que você já viu na natureza?','Tem algum lugar perto de você com árvores e riachos?']));
  }
  if(t>=3&&Math.random()<.3){const f0=s.facts.filter(x=>x.src&&safeText(x.f)),f1=f0.filter(x=>x.d===ctx.d),f=(f1.length?f1:f0).slice(-5);if(f.length){const x=pick(f).f;extras.push(`Aliás, outro dia eu li que ${x.charAt(0).toLowerCase()+x.slice(1)}`)}}
  if(t>=1&&Math.random()<.3){const c=ctx.d&&TCONC[ctx.d]?TCONC[ctx.d][0]:/^(oi|ola|bom dia|boa)/i.test(ctx.text||'')?'oi':'amigo',w=slimeWord(c);if(w)extras.unshift(`Na nossa língua slime, ${cn(c)} é “${w}”!`)}
  return pre+reply+(extras.length?' '+extras.slice(0,2).join(' '):'');
 }
 function talk(s,author,text){
  BAD.lastIndex=0;const rude=BAD.test(text);BAD.lastIndex=0;const raw=String(text||'');
  text=clean(text).slice(0,400);const scrubbed=text.includes('[removido]')&&!raw.includes('[removido]');author=clean(author).slice(0,24)||'Visitante';
  const q0=S.queue.length;lastIdea=null;
  const g0=total(s),mult=has('biblioteca')?1.25:1;
  const fk=norm(author).slice(0,24),fr=S.friends[fk]||(S.friends[fk]={n:0});fr.n++;{const ks=Object.keys(S.friends);if(ks.length>300)delete S.friends[ks[0]]}
  ANS.qi=null;ANS.unknown=0;
  let reply=rude?'Opa, vamos conversar com gentileza? Slimes ficam tristinhos com palavras feias.':safeText(text)?(teachIdea(s,author,text)||answer(s,text,author,fr)):'Hmm, esse assunto não é para slimes. Vamos falar da floresta, da vila ou de como construir coisas?';
  const hits=detect(text),ds=Object.keys(hits).sort((a,b)=>hits[b]-hits[a]);
  if(reply){if(ds.length)gain(s,ds[0],.5*mult);else gain(s,profOf(s)||pick(DK),.3)}
  else if(!ds.length){reply=pick([`Hihi, que legal conversar com você, ${author}! Me conta: o que você mais gosta na natureza?`,`Hmm… não entendi tudo, mas adorei! Você sabe como as árvores dão frutas? Eu tô aprendendo isso.`,`Eu adoro ouvir você! Sabia que dá para me ensinar a construir coisas novas? Tenta: “construam um jardim”.`,`Que interessante! Pode me perguntar coisas também, tipo o que estou fazendo, se tem perigo ou me pedir uma piada.`]);gain(s,profOf(s)||pick(DK),.5)}
  else{
   const f=text.trim().replace(/\s+/g,' ');
   const q=f.length>90?f.slice(0,90)+'…':f,dn=DOMS[ds[0]].n.toLowerCase();fr.last=dn;
   reply=pick([`Que legal, ${author}! Eu não sabia disso: “${q}”. Vou contar para os outros slimes!`,`Hmm… “${q}”. Faz sentido! Vou testar isso no meu trabalho.`,`Anotado na minha gelatina! “${q}”. Você entende muito de ${dn}!`,`Uau, que dica boa! Vou praticar isso hoje mesmo.`]);
   const kf=s.facts.filter(x=>x.d===ds[0]&&(x.src||/^Lição/.test(x.f))&&safeText(x.f));const tw=new Set(words(f));const ov=x=>words(x).filter(w=>tw.has(w)).length;const pool=kf.map(x=>x.f.replace(/^Lição: /,'')).concat(ENC[ds[0]]).filter(x=>ov(x)>0&&norm(x)!==norm(f));const share=pool.length?pool.sort((a,b)=>ov(b)-ov(a))[0]:pick(ENC[ds[0]]);
   if(Math.random()<.6)reply+=` E sabe o que eu aprendi sobre isso? ${share}`;
   reply+=' '+pick(['O que mais você sabe?','Você já viu isso de perto?','Como você aprendeu isso?','Me ensina mais uma?','Que mais posso aprender com você?']);
   gain(s,ds[0],Math.min(5,1+ds.reduce((a,d)=>a+hits[d],0)+(f.length>60?1:0))*mult);
   s.focus={d:ds[0],n:12};s.w[ds[0]]=(s.w[ds[0]]||1)+1.5;
  }
  reply=voice(s,reply,author,fr,{rude,unsafe:!safeText(text),d:ds[0],text});s.fala=Math.round(((s.fala||0)+genes(s).soc*(.8+.2*Math.random()))*10)/10;if(ds.length&&!rude&&safeText(text))fr.t={d:ds[0],ok:s.ok||0,sid:s.id};
  if(scrubbed)reply+=' (Tirei da conversa os contatos e dados pessoais que você escreveu, para te proteger.)';
  const g=total(s)-g0;
  const dn=ds.length?DOMS[ds[0]].n.toLowerCase():'';
  const resumo=rude||!safeText(text)?`conversou com ${s.name}`:lastIdea?`ensinou ${s.name} a construir: ${lastIdea.toLowerCase()}`:S.queue.length>q0?`fez uma pergunta que ${s.name} vai pesquisar`:ds.length?(/\?\s*$/.test(text.trim())?`perguntou sobre ${dn}`:`ensinou sobre ${dn}`):`bateu um papo com ${s.name}`;
  pushChat(s,{r:'u',pub:1,a:author,t:resumo,g:g>0?`+${fmt(g)} de conhecimento`:''});
  log(`${author} conversou com ${s.name}.`);
  const qi=ANS.qi||qInfo(text);
  return{reply,gain:g,resumo,unknown:!!ANS.unknown,topic:qi&&safeText(qi.topic)?qi.topic:null,qk:qi?qi.k:null};
 }
 // aprendizados vindos das conversas com a IA (Claude): só fatos gerais e ideias de construção, nunca dados do visitante
 function learnAI(s,ap){
  if(!s||!ap)return 0;const mult=has('biblioteca')?1.25:1;let n=0;
  const d=DOMS[ap.dominio]?ap.dominio:(profOf(s)||pick(DK));
  const fato=String(ap.fato||'').replace(/[<>{}]/g,'').trim().slice(0,240);
  if(fato.length>=12&&safeText(fato)&&!/https?:|www\.|@/.test(fato)&&addFact(s,d,fato)){gain(s,d,2*mult);n++;log(`💬 ${s.name} aprendeu numa conversa: ${fato}`)}
  const obra=String(ap.construir||'').replace(/[^\p{L}\p{N} -]/gu,'').trim().slice(0,40);
  if(obra.length>=3&&safeText(obra)){const r=teachIdea(s,'um visitante','construam '+obra);if(r){n++;gain(s,'construcao',1*mult)}}
  return n;
 }
 function learnResearch(s,tema,out,why,priv){
  if(priv||out.title)tema=out.title||'o que perguntaram';
  const g0=total(s),mult=has('biblioteca')?1.25:1;let n=0;
  for(const a of out.learn){if(addFact(s,a.dominio,a.fato,a.fonte)){gain(s,a.dominio,2*mult);n++}}s.fala=Math.round(((s.fala||0)+n*.4)*10)/10;
  const g=total(s)-g0;
  pushChat(s,{r:'sys',t:`${s.name} pesquisou${out.web?' na internet':''} sobre “${tema}”${why?', '+why:''}.`});
  pushChat(s,{r:'s',t:out.reply+(out.learn.length?'\n'+out.learn.map(a=>'• '+a.fato+(a.fonte?' (fonte: Wikipédia)':'')).join('\n'):''),g:g>0?`+${fmt(g)} de conhecimento`:''});
  log(`${s.name} pesquisou${out.web?' na internet':''} sobre “${tema}”${why?' ('+why+')':''} e aprendeu ${n} coisas.`);
  s.lastFail=null;
  return{gain:g,n};
 }
 function localResearch(s,tema){
  const h=detect(tema);const d=Object.keys(h).sort((a,b)=>h[b]-h[a])[0]||profOf(s)||pick(DK);
  const known=new Set(s.facts.map(f=>f.f));const pool=ENC[d].filter(f=>!known.has(f)).sort(()=>Math.random()-.5).slice(0,3);
  return{title:DOMS[d].n.toLowerCase(),reply:pool.length?`Fui olhar pela floresta e descobri coisas sobre ${DOMS[d].n.toLowerCase()}!`:`Já sei tudo o que encontrei sobre ${DOMS[d].n.toLowerCase()} por aqui!`,learn:pool.map(f=>({dominio:d,fato:f}))};
 }
 function researchPlan(){
  const c=S.slimes;const nd=needs(),top=DK.slice().sort((a,b)=>nd[b]-nd[a])[0];
  const fails=c.filter(x=>x.lastFail);const s=fails.length&&Math.random()<.5?pick(fails):pick(c);
  let d,why;
  if(nd[top]>0&&Math.random()<.6){d=top;why='porque a vila precisa'}else if(s.lastFail){d=s.lastFail;why='porque errou nisso'}else{d=profOf(s)||top;why='por curiosidade'}
  return{s,d,why,tema:TASK[d].topic,wiki:pick(WIKI[d])};
 }
 if(!S.civInit){S.civInit=1;
  const BT={fogueira:'fogo',cozinha:'fogo',horta:'agricultura',casa:'tijolo',sobrado:'tijolo',biblioteca:'escrita',enfermaria:'ervas_med',atelie:'musica',oficina:'ferramentas',fonte:'irrigacao',ponte:'engenharia',celeiro:'ceramica'};
  for(const b of S.buildings){const t=B[b.type]&&B[b.type].tech;if(t)grant(t);if(BT[b.type])grant(BT[b.type])}
  if(S.slimes.length>3){grant('coleta');grant('cordas')}
  for(const s of S.slimes){if(s.bornStep===undefined)s.bornStep=s.gen===1?0:Math.round((S.steps||0)-Math.random()*DAYSTEPS*70);if(!s.life)s.life=Math.round(DAYSTEPS*(96+Math.random()*48))}
  S.era=calcEra();
  if(!S.history.length){hist(`${S.slimes[0]?S.slimes[0].name:'Azulim'} acordou na clareira da floresta e a história da vila começou.`);for(const id of Object.keys(S.disc))hist(`A vila já sabia: ${DISC[id][0]}.`);hist(`A vila está na ${eraName(S.era)}.`)}
 }
 if(!S.ideasScanned){S.ideasScanned=1;for(const x of S.slimes)for(const m of x.chat)if(m.r==='u'&&m.t&&safeText(m.t))teachIdea(x,m.a||'Visitante',m.t)}
 if(S._needProf){delete S._needProf;S.buildings=S.buildings.filter(b=>b.type!=='ponte');indexB();const ord=S.slimes.slice().sort((a,b)=>total(b)-total(a));for(const x of ord){if(x.prof)continue;const k=chooseProf(x);if(k)setProf(x,k)}log('🧑‍🔧 Os slimes organizaram os ofícios da vila: cada ofício tem vagas, e os mestres vão escolher aprendizes.');hist('A vila organizou os ofícios, com mestres e aprendizes.')}
 return{learnAI,futCost,invCost2,S,T,inB,isWet,home,has,needs,run,talk,capOf,known,available,dcost,invCost,eraName,eraIcon,calcEra,rpGain,ageDays,lifeOf,yearOf,clock:()=>clock(S.steps),learnResearch,localResearch,researchPlan,log,profInfo,allProfs,profCap,profCount,bestArch,ROOFS,WINS,DECO,SPOIL,spoilMult,OBRAS,inZone,slimeWord,CONC,cn,brain,falaTier,FALA_N,brainProbs,genes,fitness,dBonus,PARTS,PURP,get fruitTrees(){return fruitTrees},get treeCount(){return treeCount}};
}

const Mundo={ERAS,ERAI,DISC,EVENTS,CULT,DOMS,DK,RES,B,TASK,BUGS,PRED,ENC,WIKI,NAMES,FRUITC,MAXS,Engine,newState,wikiSearch,total,level,profOf,profName,detect,clean,safeText,clock,SEASONS,DAYSTEPS,words,h2,vn,fbm,fmt};
if(typeof module!=='undefined'&&module.exports)module.exports=Mundo;else root.Mundo=Mundo;
})(typeof window!=='undefined'?window:globalThis);
