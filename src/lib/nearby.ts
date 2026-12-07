import { routing } from '@/i18n/routing';

export type NearbyLocale = (typeof routing.locales)[number];

type Visit = [name: string, intro: string, location: string, access: string, highlight: string, photoTip: string];

export type NearbyRoute = 'historic' | 'grecia-sarchi' | 'poas';

type Attraction = {
  slug: string;
  route?: NearbyRoute;
  mapName: string;
  photo: string;
  source: string;
  operator?: string;
  managementSource?: string;
  locality?: string;
  booking?: string;
  visits: Record<NearbyLocale, Visit>;
};

const museum = 'https://museojuansantamaria.go.cr/faq/';
const tourism = 'https://es.visitcostarica.com/things-to-do/culture/historical-walks/alajuela';

export const nearbyPath = '/que-hacer-cerca';

export const attractions: Attraction[] = [
  {
    slug: 'museo-juan-santamaria',
    mapName: 'Museo Histórico Cultural Juan Santamaría, Alajuela, Costa Rica',
    photo: 'Museo Historico Juan Santamaria -02 cr.jpg',
    source: museum,
    operator: 'Museo Histórico Cultural Juan Santamaría',
    visits: {
      es: ['Museo Histórico Cultural Juan Santamaría', 'Recorre el antiguo cuartel de Alajuela y sigue la historia de la Campaña Nacional de 1856–1857.', 'Costado norte del Parque Central de Alajuela', 'Martes a domingo, 9:00 a 17:00. Entrada gratuita.', 'Empieza por la exposición permanente y deja tiempo para la muestra temporal. Los grupos pueden solicitar una visita guiada.', 'Desde el borde norte del parque se encuadra la fachada. Dentro del museo, fotografía sin flash.'],
      en: ['Juan Santamaría Historical and Cultural Museum', 'Explore Alajuela’s former barracks and trace the story of Costa Rica’s National Campaign of 1856–1857.', 'North side of Central Park, Alajuela', 'Tuesday to Sunday, 9 am to 5 pm. Free admission.', 'Start in the permanent exhibition and leave time for the temporary show. Groups can request a guided visit.', 'Frame the façade from the north edge of the park. Inside the museum, turn off your flash.'],
      zh: ['胡安·圣玛丽亚历史文化博物馆', '走进阿拉胡埃拉旧军营，沿常设展了解哥斯达黎加 1856 至 1857 年的国家战役。', '阿拉胡埃拉中央公园北侧', '周二至周日 09:00–17:00，免费入场。', '先看国家战役常设展，再留时间参观临展。团体可向馆方申请导览。', '从公园北缘拍摄博物馆正面。展厅内拍照请关闭闪光灯。'],
      fr: ['Musée historique et culturel Juan Santamaría', 'Entrez dans l’ancienne caserne d’Alajuela et découvrez la Campagne nationale de 1856–1857.', 'Côté nord du parc central d’Alajuela', 'Du mardi au dimanche, de 9 h à 17 h. Entrée gratuite.', 'Commencez par l’exposition permanente et gardez du temps pour l’exposition temporaire. Les groupes peuvent demander une visite guidée.', 'Cadrez la façade depuis le bord nord du parc. Dans le musée, photographiez sans flash.'],
    },
  },
  {
    slug: 'catedral',
    mapName: 'Catedral Nuestra Señora del Pilar, Alajuela, Costa Rica',
    photo: 'Catedral, Alajuela.JPG',
    source: tourism,
    operator: 'Parroquia Nuestra Señora del Pilar · Diócesis de Alajuela',
    managementSource: 'https://www.diocesisdealajuela.org/parroquias/parroquia-nuestra-senora-del-pilar/',
    visits: {
      es: ['Catedral de Nuestra Señora del Pilar', 'La catedral ocupa el lado este del Parque Central. El atrio permite observar la fachada antes de entrar a la nave.', 'Costado este del Parque Central de Alajuela', 'Visita la nave cuando esté abierta y fuera de las celebraciones.', 'Una vez dentro, recorre el eje de la nave y observa las obras de arte del interior. Si hay una misa, deja la visita turística para después.', 'Desde el sendero oriental del parque puedes encuadrar ambas torres y parte del arbolado.'],
      en: ['Cathedral of Our Lady of the Pillar', 'The cathedral stands on the east side of Central Park. Pause on the forecourt to look at the façade before stepping into the nave.', 'East side of Central Park, Alajuela', 'Visit the nave during opening hours and outside services.', 'Follow the central aisle to see the artwork. If Mass is underway, return afterward for sightseeing.', 'Use the park’s eastern path to frame both towers with the trees in the foreground.'],
      zh: ['圣柱圣母主教座堂', '主教座堂坐落在中央公园东侧。先在入口前的空地看正立面，再走进中殿。', '阿拉胡埃拉中央公园东侧', '请选择中殿开放且没有礼拜的时段参观。', '沿中殿通道欣赏内部艺术品。遇到弥撒，可等仪式结束后再入内游览。', '从公园东侧小径可将双塔和前景树木一起拍入画面。'],
      fr: ['Cathédrale Notre-Dame-du-Pilier', 'La cathédrale borde le côté est du parc central. Prenez le temps d’observer sa façade depuis le parvis avant d’entrer dans la nef.', 'Côté est du parc central d’Alajuela', 'Visitez la nef pendant les heures d’ouverture, en dehors des offices.', 'Suivez l’allée centrale pour regarder les œuvres. Si une messe est en cours, revenez après la célébration.', 'Depuis l’allée est du parc, cadrez les deux tours avec les arbres au premier plan.'],
    },
  },
  {
    slug: 'mercado-municipal',
    mapName: 'Mercado Municipal de Alajuela, Avenida Central, Costa Rica',
    photo: 'Mercado Municipal de Alajuela En el Interior.jpg',
    source: 'https://munialajuela.go.cr/servicios/servicios-municipales/mercado-municipal',
    operator: 'Municipalidad de Alajuela',
    visits: {
      es: ['Mercado Municipal de Alajuela', 'Entre puestos de frutas y comedores, el mercado es una parada práctica para desayunar o almorzar durante el paseo por el centro.', 'Avenida Central, centro de Alajuela', 'Los horarios dependen del puesto. La mañana permite combinar compras y desayuno.', 'Recorre primero los pasillos de productos frescos y después elige una soda para sentarte. Lleva colones para compras pequeñas.', 'Pide permiso antes de fotografiar un puesto. Desde el lateral de un pasillo puedes mostrar la profundidad sin bloquear el tránsito.'],
      en: ['Alajuela Municipal Market', 'With fruit stalls and small eateries, the market makes a practical breakfast or lunch stop on a walk through downtown.', 'Avenida Central, downtown Alajuela', 'Hours vary by stall. Come in the morning to shop and have breakfast on the same visit.', 'Walk through the fresh-produce aisles first, then pick a local lunch counter. Carry Costa Rican colones for small purchases.', 'Ask before photographing a stall. Shoot from the side of an aisle to show its depth while leaving room for shoppers.'],
      zh: ['阿拉胡埃拉市立市场', '市立市场里的水果摊和小餐馆适合安排在市中心步行途中，可以来吃早餐或午餐。', '阿拉胡埃拉市中心中央大道', '各摊营业时间不同，上午可把采购和早餐排在一起。', '先逛生鲜通道，再选一家本地小餐馆坐下。小额消费可备一些哥斯达黎加科朗。', '拍摊位前先征得同意。从通道边缘取景既能拍出纵深，也方便其他人通行。'],
      fr: ['Marché municipal d’Alajuela', 'Entre les étals de fruits et les petits restaurants, le marché est une étape pratique pour le petit-déjeuner ou le déjeuner.', 'Avenida Central, centre-ville d’Alajuela', 'Les horaires varient selon les étals. Venez le matin pour faire vos achats et prendre le petit-déjeuner.', 'Parcourez d’abord les allées de produits frais, puis choisissez un petit restaurant. Prévoyez des colones pour les petits achats.', 'Demandez avant de photographier un étal. Depuis le bord d’une allée, montrez sa profondeur tout en laissant passer les clients.'],
    },
  },
  {
    slug: 'teatro-municipal',
    mapName: 'Teatro Municipal de Alajuela, Costa Rica',
    photo: 'Teatro de Alajuela.jpg',
    source: 'https://si.cultura.cr/es/infraestructura/teatro-municipal-de-alajuela',
    operator: 'Municipalidad de Alajuela',
    visits: {
      es: ['Teatro Municipal de Alajuela', 'El antiguo salón de actos del Instituto de Alajuela alberga un teatro municipal desde 2007.', 'Costado noroeste del Parque Juan Santamaría, Alajuela', 'Consulta la cartelera y las condiciones de ingreso de la función elegida.', 'Combina primero el monumento de Juan Santamaría con la fachada del teatro. Si vas a una función, reserva tiempo para ingresar antes de que empiece.', 'Desde el lado del parque puedes fotografiar la fachada completa. En la sala, sigue las indicaciones del personal.'],
      en: ['Alajuela Municipal Theatre', 'The former assembly hall of the Alajuela Institute has housed the municipal theatre since 2007.', 'Northwest side of Juan Santamaría Park, Alajuela', 'Check the programme and admission details for your chosen performance.', 'Pair the Juan Santamaría monument with a look at the theatre façade. If you are attending a show, leave time to enter before it starts.', 'Frame the full façade from the park side. In the auditorium, follow staff instructions.'],
      zh: ['阿拉胡埃拉市立剧院', '剧院由阿拉胡埃拉学院旧礼堂改建，2007 年启用。', '阿拉胡埃拉胡安·圣玛丽亚公园西北侧', '出发前查看目标场次的演出安排和入场方式。', '先在胡安·圣玛丽亚公园看纪念碑，再到剧院门口看立面。观演时给入场留出时间。', '从公园一侧可拍到完整立面。进入观众席后请遵循现场拍摄规定。'],
      fr: ['Théâtre municipal d’Alajuela', 'L’ancienne salle des actes de l’Institut d’Alajuela accueille le théâtre municipal depuis 2007.', 'Côté nord-ouest du parc Juan Santamaría, Alajuela', 'Consultez le programme et les conditions d’accès de la représentation choisie.', 'Associez le monument Juan Santamaría à une halte devant le théâtre. Pour un spectacle, prévoyez d’arriver avant le début.', 'Cadrez toute la façade depuis le côté du parc. Dans la salle, suivez les consignes du personnel.'],
    },
  },
  {
    slug: 'parque-juan-santamaria',
    mapName: 'Parque Juan Santamaría, Alajuela, Costa Rica',
    photo: 'Parque Juan Santamaria.jpg',
    source: 'https://www.munialajuela.go.cr/Documentos/OtherFiles/Plan_Cantonal__de_Desarrollo_Humano_Local_de_la_Municipalidad_de__29-11-2023_16_19_00.pdf#page=41',
    operator: 'Municipalidad de Alajuela',
    managementSource: 'https://munialajuela.go.cr/servicios/servicios-ambientales/mantenimiento-de-parques',
    visits: {
      es: ['Parque Juan Santamaría', 'La estatua de Juan Santamaría marca esta plaza cívica al sur del Parque Central.', 'Centro de Alajuela, junto al Teatro Municipal', 'Plaza pública al aire libre. La visita diurna facilita ver los detalles del monumento.', 'Rodea el pedestal para ver la figura desde varios ángulos y continúa hacia el teatro. El museo, al norte del Parque Central, explica la historia de la campaña.', 'Fotografía la estatua desde una esquina de la plaza para incluir el pedestal y situar el monumento en su entorno.'],
      en: ['Juan Santamaría Park', 'A statue of Juan Santamaría marks this civic square south of Central Park.', 'Downtown Alajuela, next to the Municipal Theatre', 'Open-air public square. Visit in daylight to see the monument’s details.', 'Walk around the pedestal for different views, then continue to the theatre. The museum north of Central Park explains the campaign’s history.', 'Photograph the statue from a corner of the square to include the pedestal and surrounding space.'],
      zh: ['胡安·圣玛丽亚公园', '这座市民广场位于中央公园以南，胡安·圣玛丽亚雕像是辨认地点的标志。', '阿拉胡埃拉市中心，市立剧院旁', '露天公共广场，白天更方便观察纪念碑细节。', '绕雕像基座一圈，从不同角度看人物造型，再走向市立剧院。想了解战役背景，可到中央公园北侧的博物馆。', '在广场一角拍摄，可将雕像、基座和周围空间同框。'],
      fr: ['Parc Juan Santamaría', 'La statue de Juan Santamaría marque cette place civique au sud du parc central.', 'Centre-ville d’Alajuela, à côté du théâtre municipal', 'Place publique en plein air. Venez en journée pour observer les détails du monument.', 'Faites le tour du socle avant de rejoindre le théâtre. Le musée au nord du parc central explique l’histoire de la campagne.', 'Depuis un angle de la place, photographiez la statue avec son socle et l’espace qui l’entoure.'],
    },
  },
  {
    slug: 'centro-cultural',
    mapName: 'Centro Alajuelense de la Cultura, Alajuela, Costa Rica',
    photo: 'Centro Cultural Alajuela -MN 1914 f01.jpg',
    source: 'https://www.visitarcostarica.com/centro-alajuelense-de-la-cultura-alajuela',
    managementSource: 'https://www.dircultura.go.cr/casa-cultura/centro-alajuelense-cultura',
    visits: {
      es: ['Centro Alajuelense de la Cultura', 'El centro cultural ocupa un edificio histórico al oeste del Parque Central. Su programa incluye talleres, exposiciones y actividades artísticas.', 'Costado oeste del Parque Central de Alajuela', 'Consulta la programación para entrar a una exposición o taller.', 'Mira la composición de la fachada antes de cruzar hacia el museo, situado en diagonal. Para una actividad, confirma el acceso con el organizador.', 'Retrocede hasta el sendero del parque para encuadrar el edificio desde el frente.'],
      en: ['Alajuela Cultural Centre', 'A historic building on the west side of Central Park houses exhibitions, workshops and arts events.', 'West side of Central Park, Alajuela', 'Check the programme for exhibition and workshop access.', 'Look at the façade before crossing diagonally toward the museum. For a specific event, confirm access with its organiser.', 'Step back to the park path for a straight-on photo of the building.'],
      zh: ['阿拉胡埃拉文化中心', '中央公园西侧的历史建筑内设有文化中心，举办展览、工作坊和艺术活动。', '阿拉胡埃拉中央公园西侧', '参观展览或参加工作坊前，先查看当期活动安排。', '先观察建筑立面，再从对角方向走向博物馆。参加指定活动时，向主办方确认入场方式。', '退到公园步道上，可从正面拍摄整栋建筑。'],
      fr: ['Centre culturel d’Alajuela', 'Un bâtiment historique à l’ouest du parc central accueille des expositions, des ateliers et des activités artistiques.', 'Côté ouest du parc central d’Alajuela', 'Consultez le programme pour accéder à une exposition ou à un atelier.', 'Observez la façade avant de traverser en diagonale vers le musée. Pour un événement précis, confirmez l’accès auprès de l’organisateur.', 'Reculez jusqu’à l’allée du parc pour cadrer le bâtiment de face.'],
    },
  },
  {
    slug: 'iglesia-la-agonia',
    mapName: 'Santuario Diocesano Cristo de la Agonía, Alajuela, Costa Rica',
    photo: 'Iglesia de la Agonía.jpg',
    source: 'https://www.munialajuela.go.cr/Documentos/OtherFiles/Plan_Cantonal__de_Desarrollo_Humano_Local_de_la_Municipalidad_de__29-11-2023_16_19_00.pdf#page=41',
    operator: 'Parroquia San Gerardo María Mayela · Diócesis de Alajuela',
    managementSource: 'https://www.diocesisdealajuela.org/parroquias/parroquia-san-gerardo-maria-mayela/',
    visits: {
      es: ['Santuario Diocesano Cristo de la Agonía', 'La iglesia de la Agonía amplía el paseo por el patrimonio religioso del centro de Alajuela.', 'Centro de Alajuela, Santuario Cristo de la Agonía', 'Entra cuando el santuario esté abierto y deja paso a las celebraciones.', 'Dedica la primera parada a la fachada y al entorno inmediato. Combina después la visita con la catedral para comparar dos templos del mismo centro urbano.', 'Busca un ángulo desde la acera que permita incluir el acceso y la parte superior de la fachada sin bajar a la calzada.'],
      en: ['Christ of the Agony Diocesan Sanctuary', 'Known locally as La Agonía, this church adds a second stop to a walk through Alajuela’s religious heritage.', 'Downtown Alajuela, Santuario Cristo de la Agonía', 'Enter when the sanctuary is open and give priority to worshippers during services.', 'Start with the façade and its immediate surroundings. Then pair the visit with the cathedral to see two churches in the same downtown area.', 'Find a pavement angle that includes the entrance and upper façade without stepping into the street.'],
      zh: ['基督苦难教区圣所', '当地人称这座教堂为 La Agonía。游览阿拉胡埃拉市中心的宗教建筑时，可将它与主教座堂排在同一段步行路线里。', '阿拉胡埃拉市中心，基督苦难圣所', '圣所开放时可入内，遇礼拜请为参加仪式的人留出通道。', '先看立面和周围街景，再到主教座堂，比较市中心两座教堂的建筑。', '在人行道上找角度，把入口和立面上部一起拍入画面。'],
      fr: ['Sanctuaire diocésain du Christ de l’Agonie', 'Connue sous le nom de La Agonía, cette église prolonge la promenade consacrée au patrimoine religieux d’Alajuela.', 'Centre-ville d’Alajuela, sanctuaire du Christ de l’Agonie', 'Entrez quand le sanctuaire est ouvert et laissez la priorité aux fidèles pendant les offices.', 'Commencez par la façade et les abords immédiats. Poursuivez vers la cathédrale pour comparer deux églises du centre.', 'Depuis le trottoir, cherchez un angle qui réunit l’entrée et le haut de la façade.'],
    },
  },
  {
    slug: 'ermita-el-llano',
    mapName: 'Ermita de El Llano, Alajuela, Costa Rica',
    photo: 'Ermita de El Llano de José Manuel Morera Cabezas.jpg',
    source: 'https://www.munialajuela.go.cr/servicios/desarrollo-social/sitios-arquitectonicos/',
    visits: {
      es: ['Ermita de El Llano', 'La ermita de 1889 conserva una escala de barrio que contrasta con la catedral del centro.', 'Barrio El Llano, Alajuela', 'Planea una visita exterior desde la calle.', 'Empieza en la iglesia de la Agonía y continúa hasta El Llano. Compara el tamaño de ambos templos y la manera en que cada fachada se relaciona con la calle.', 'Desde la acera, encuadra el frente y deja espacio para mostrar su tamaño en relación con las casas.'],
      en: ['El Llano Chapel', 'This chapel dates to 1889. Its small neighbourhood scale offers a contrast with the cathedral downtown.', 'El Llano neighbourhood, Alajuela', 'Plan to see the exterior from the street.', 'Start at La Agonía church and continue to El Llano. Compare the size of the two churches and how their façades meet the street.', 'Frame the front from the pavement and leave enough room to show its scale beside the houses.'],
      zh: ['埃尔利亚诺小教堂', '小教堂建于 1889 年。它与市中心的主教座堂形成鲜明对照，保留了街区教堂的尺度。', '阿拉胡埃拉埃尔利亚诺街区', '可从街道观赏建筑外观。', '从基督苦难圣所走到埃尔利亚诺，沿途比较两座教堂的尺度，以及各自的立面与街道如何衔接。', '在人行道上拍正面，保留两侧民居作为尺度参照。'],
      fr: ['Chapelle d’El Llano', 'Datant de 1889, cette chapelle de quartier contraste par sa petite taille avec la cathédrale du centre.', 'Quartier El Llano, Alajuela', 'Prévoyez une visite extérieure depuis la rue.', 'Partez de l’église de l’Agonie et poursuivez jusqu’à El Llano. Comparez les dimensions des deux édifices et la façon dont leurs façades s’ouvrent sur la rue.', 'Cadrez la façade depuis le trottoir en laissant apparaître les maisons voisines pour donner l’échelle.'],
    },
  },
  {
    slug: 'estadio-morera-soto',
    mapName: 'Estadio Alejandro Morera Soto, Alajuela, Costa Rica',
    photo: 'Estadio Morera Soto.jpg',
    source: 'https://lda.cr/',
    operator: 'Liga Deportiva Alajuelense',
    visits: {
      es: ['Estadio Alejandro Morera Soto', 'El estadio de Liga Deportiva Alajuelense ofrece una parada dedicada al fútbol local en el paseo por Alajuela.', 'Estadio Alejandro Morera Soto, Alajuela', 'Para ver un partido, consulta el calendario y compra la entrada a través del club.', 'Antes de salir, revisa la localidad de tu entrada y el acceso correspondiente. De día puedes recorrer el perímetro por las aceras públicas.', 'En día de partido fotografía el movimiento del público desde un punto lateral sin obstruir las filas.'],
      en: ['Alejandro Morera Soto Stadium', 'Liga Deportiva Alajuelense’s home ground adds a local football stop to a walk through Alajuela.', 'Alejandro Morera Soto Stadium, Alajuela', 'Check the club’s fixture list and buy a ticket through the club if you plan to attend a match.', 'Check the section and gate on your ticket before leaving. During daylight you can follow the public pavements around the ground.', 'On match day, photograph the crowd from the side and leave the queues clear.'],
      zh: ['亚历杭德罗·莫雷拉·索托球场', '阿拉胡埃拉人体育联盟的主场，可作为市区步行线路中的本地足球一站。', '阿拉胡埃拉亚历杭德罗·莫雷拉·索托球场', '观赛前查看俱乐部赛程，并通过俱乐部购票。', '出发前看清球票上的看台分区和指定入口。白天从公共人行道可以绕球场外侧一圈。', '比赛日可从队伍侧面拍摄进场人群，给排队通道留出空间。'],
      fr: ['Stade Alejandro Morera Soto', 'Le stade de la Liga Deportiva Alajuelense ajoute une halte consacrée au football local à la promenade en ville.', 'Stade Alejandro Morera Soto, Alajuela', 'Pour assister à un match, consultez le calendrier et achetez votre billet auprès du club.', 'Vérifiez la tribune et la porte indiquées sur votre billet. En journée, faites le tour du stade en suivant les trottoirs publics.', 'Les jours de match, photographiez le public depuis le côté pour laisser les files dégagées.'],
    },
  },
  {
    slug: 'iglesia-metalica-grecia',
    locality: 'Grecia',
    route: 'grecia-sarchi',
    mapName: 'Iglesia Nuestra Señora de las Mercedes, Grecia, Alajuela, Costa Rica',
    photo: 'Metalchurchingreciacostarica.jpg',
    source: 'https://www.grecia.go.cr/files/folder/466fa351-1839-4bb4-a544-fe91d8b83b8e.pdf#page=12',
    operator: 'Parroquia Nuestra Señora de Las Mercedes · Diócesis de Alajuela',
    managementSource: 'https://www.diocesisdealajuela.org/parroquias/parroquia-nuestra-senora-de-las-mercedes-grecia/',
    visits: {
      es: ['Iglesia metálica de Grecia', 'Las placas metálicas y las torres rojas distinguen el templo de Nuestra Señora de las Mercedes, frente al parque de Grecia.', 'Frente al Parque Central de Grecia, Alajuela', 'Disfruta la fachada desde el parque. Para entrar, elige un momento fuera del culto.', 'Empieza por el parque y acércate después para mirar las uniones de las placas. Continúa a Sarchí para ver la carreta pintada en su propia plaza.', 'Desde el parque, deja espacio sobre ambas torres y usa un ángulo lateral para destacar los paneles de metal.'],
      en: ['Grecia’s Metal Church', 'Metal panels and red towers distinguish Our Lady of Mercy Church across from Grecia’s central park.', 'Across from Grecia Central Park, Alajuela', 'View the façade from the park. For an interior visit, choose a time outside services.', 'Start in the park, then approach the church to look at the panel seams. Continue to Sarchí to see the painted oxcart in its town square.', 'Leave room above both towers when shooting from the park. A side angle brings out the metal panels.'],
      zh: ['格雷西亚金属教堂', '格雷西亚中央公园对面的慈悲圣母教堂，以金属板外墙和红色双塔为标志。', '阿拉胡埃拉省格雷西亚中央公园对面', '可从公园观赏正立面。想参观内部，选礼拜以外的开放时段。', '先在公园看整体，再走近观察金属板接缝。之后可前往萨尔奇广场看彩绘牛车。', '从公园拍双塔时在塔尖上方留出空间，侧角则更容易拍出金属面板层次。'],
      fr: ['Église métallique de Grecia', 'Des panneaux métalliques et des tours rouges distinguent l’église Notre-Dame-de-la-Merci, face au parc central de Grecia.', 'Face au parc central de Grecia, Alajuela', 'Observez la façade depuis le parc. Pour visiter l’intérieur, choisissez un moment en dehors des offices.', 'Commencez dans le parc, puis approchez-vous pour observer les joints des panneaux. Poursuivez vers Sarchí pour voir la charrette peinte sur sa place.', 'Depuis le parc, laissez de l’espace au-dessus des deux tours. Un angle de côté met les panneaux en valeur.'],
    },
  },
  {
    slug: 'carreta-gigante-sarchi',
    locality: 'Sarchí Norte',
    route: 'grecia-sarchi',
    mapName: 'Carreta Gigante de Sarchí, Parque Central de Sarchí Norte, Costa Rica',
    photo: 'Costa Rica Sarchi ox drawn cart.jpg',
    source: 'https://www.munisarchi.go.cr/articulo/17/carreta',
    operator: 'Municipalidad de Sarchí',
    visits: {
      es: ['Carreta gigante de Sarchí', 'La carreta monumental pintada se encuentra bajo un refugio en el Parque Central de Sarchí Norte.', 'Parque Central de Sarchí Norte, frente a la iglesia', 'Contempla la carreta desde el parque público.', 'Mira de cerca la decoración radial de la rueda y luego retrocede para ver el tamaño del conjunto. Reserva tiempo para recorrer las tiendas de artesanía del pueblo.', 'Para mostrar la escala, encuadra la carreta y la estructura que la protege. Para el detalle, acércate al diseño de la rueda.'],
      en: ['Sarchí’s Giant Oxcart', 'The monumental painted oxcart stands under a shelter in the central park of Sarchí Norte.', 'Sarchí Norte Central Park, opposite the church', 'View the oxcart from the public park.', 'Look at the wheel’s radial decoration before stepping back to take in the full cart. Leave time to browse the town’s craft shops.', 'Frame the cart with its shelter to show its size. For a detail shot, move closer to the wheel pattern.'],
      zh: ['萨尔奇巨型彩绘牛车', '这辆巨型彩绘牛车安置在萨尔奇北区中央公园的棚架下。', '萨尔奇北区中央公园，教堂对面', '从公共公园即可观赏牛车。', '先近看车轮的放射状纹饰，再退后观察整辆车的大小。还可以留时间逛镇上的手工艺品店。', '想表现比例时，把牛车与棚架同框。拍细节时靠近车轮取景。'],
      fr: ['Charrette à bœufs géante de Sarchí', 'La charrette monumentale peinte est abritée dans le parc central de Sarchí Norte.', 'Parc central de Sarchí Norte, face à l’église', 'Observez la charrette depuis le parc public.', 'Regardez le décor rayonnant de la roue, puis reculez pour saisir les dimensions de la charrette. Gardez du temps pour les boutiques d’artisanat.', 'Cadrez la charrette avec son abri pour donner l’échelle. Pour un détail, rapprochez-vous du motif de la roue.'],
    },
  },
  {
    slug: 'fabrica-carretas-eloy-alfaro',
    locality: 'Sarchí Norte',
    route: 'grecia-sarchi',
    mapName: 'Fábrica de Carretas Eloy Alfaro, Sarchí Norte, Costa Rica',
    photo: 'https://www.munisarchi.go.cr/img/stores/detail/40_logo_i0000vl5z6y4rpb4.jpg',
    source: 'https://www.munisarchi.go.cr/Store/store/40/fabrica-de-carretas-eloy-alfaro',
    operator: 'Fábrica de Carretas Eloy Alfaro',
    visits: {
      es: ['Fábrica de Carretas Eloy Alfaro', 'En este taller de Sarchí se fabrican y pintan carretas tradicionales. La visita permite apreciar el oficio detrás de la decoración.', '150 m al norte de Mutual Alajuela, Sarchí Norte', 'Consulta con el taller el horario vigente y el acceso al área de trabajo.', 'Después de ver la carreta gigante, compara sus motivos con las ruedas del taller. Pregunta por el proceso que va del trabajo de la madera al acabado pintado.', 'Fotografía una rueda de frente para conservar la simetría del diseño. Pide permiso antes de fotografiar a los artesanos.'],
      en: ['Eloy Alfaro Oxcart Factory', 'This Sarchí workshop makes and paints traditional oxcarts. Visit to see the craft behind their decoration.', '150 m north of Mutual Alajuela, Sarchí Norte', 'Ask the workshop about current hours and access to the working area.', 'After seeing the giant oxcart, compare its patterns with the wheels at the workshop. Ask how the process moves from shaping the wood to applying the painted finish.', 'Photograph a wheel straight on to preserve the pattern’s symmetry. Ask before photographing the craftspeople.'],
      zh: ['埃洛伊·阿尔法罗牛车工坊', '萨尔奇这间工坊制作并彩绘传统牛车，可以了解纹样背后的手工技艺。', '萨尔奇北区，Mutual Alajuela 以北约 150 米', '向工坊查询当前营业时间及工作区参观方式。', '看完巨型牛车后，再比较工坊车轮上的纹样。可询问从木料成形到最后彩绘的制作过程。', '从正面拍车轮能保留对称纹样。拍摄工匠前先征得同意。'],
      fr: ['Atelier de charrettes Eloy Alfaro', 'Cet atelier de Sarchí fabrique et peint des charrettes traditionnelles. La visite permet de découvrir le savoir-faire derrière les décors.', 'À 150 m au nord de Mutual Alajuela, Sarchí Norte', 'Renseignez-vous auprès de l’atelier sur les horaires et l’accès à l’espace de travail.', 'Après la charrette géante, comparez ses motifs à ceux des roues de l’atelier. Demandez comment le bois est façonné puis peint.', 'Photographiez une roue de face pour respecter la symétrie du motif. Demandez l’autorisation avant de photographier les artisans.'],
    },
  },
  {
    slug: 'volcan-poas',
    locality: 'Poás',
    route: 'poas',
    mapName: 'Entrada Parque Nacional Volcán Poás, Alajuela, Costa Rica',
    photo: 'Poas crater.jpg',
    source: 'https://sinac.go.cr/ES/ac/accvc/pnvp/Paginas/default.aspx',
    operator: 'Sistema Nacional de Áreas de Conservación (SINAC)',
    booking: 'https://serviciosenlinea.sinac.go.cr/',
    visits: {
      es: ['Parque Nacional Volcán Poás', 'El mirador autorizado del cráter principal es el punto central de esta visita a la montaña.', 'Entrada de visitantes, Parque Nacional Volcán Poás', 'La entrada requiere reserva en línea. Consulta los avisos del SINAC antes de salir, ya que la actividad volcánica modifica el acceso.', 'Organiza el día alrededor de la hora reservada. Ve primero al centro de visitantes y sigue las instrucciones del personal en el recorrido al mirador. Lleva una capa de abrigo y protección para la lluvia.', 'Desde el mirador habilitado, incluye el borde del cráter para mostrar su profundidad. La foto histórica ilustra el cráter, cuya apariencia cambia con el tiempo.'],
      en: ['Poás Volcano National Park', 'The authorised viewpoint over the main crater is the focus of this mountain visit.', 'Visitor entrance, Poás Volcano National Park', 'Book admission online. Check SINAC advisories before leaving because volcanic activity can affect access.', 'Build the day around your timed booking. Start at the visitor centre and follow staff instructions on the way to the viewpoint. Bring a warm layer and rain protection.', 'From the open viewpoint, include the crater rim to convey depth. The historical photo shows a crater whose appearance changes over time.'],
      zh: ['波阿斯火山国家公园', '主火山口的开放观景台是这趟山区游览的重点。', '波阿斯火山国家公园游客入口', '入园须在线预约。火山活动会影响通行，出发前查看 SINAC 公告。', '按预约时段安排全天行程。先到游客中心，再按工作人员指引走向观景台。带一件保暖层和雨具。', '在开放的观景台取景时，把火山口边缘拍进去以表现深度。配图为历史实景，火山口外观会随时间变化。'],
      fr: ['Parc national du volcan Poás', 'Le belvédère autorisé sur le cratère principal est le point fort de cette visite en montagne.', 'Entrée visiteurs du parc national du volcan Poás', 'Réservez l’entrée en ligne. Consultez les avis du SINAC avant le départ, car l’activité volcanique peut modifier l’accès.', 'Organisez la journée autour de l’heure réservée. Passez d’abord au centre d’accueil et suivez les consignes du personnel jusqu’au belvédère. Emportez une couche chaude et de quoi vous protéger de la pluie.', 'Depuis le belvédère ouvert, incluez le bord du cratère pour montrer sa profondeur. La photo historique montre un cratère dont l’aspect change avec le temps.'],
    },
  },
];

export const attractionPath = (slug: string) => `${nearbyPath}/${slug}`;
export const attractionMap = (place: Attraction) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapName)}`;
export const photoSource = (place: Attraction) =>
  place.photo.startsWith('https://') ? place.photo : `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(place.photo.replaceAll(' ', '_'))}`;

export const getNearbyRoute = (place: Attraction): NearbyRoute => place.route ?? 'historic';
