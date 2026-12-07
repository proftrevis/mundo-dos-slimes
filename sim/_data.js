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
