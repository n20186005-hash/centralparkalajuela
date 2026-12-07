import type { NearbyLocale } from './nearby';

type Practical = [type: string, hours: string, fees: string, notice: string];
type Localized = Record<NearbyLocale, Practical>;

export const nearbyPractical: Record<string, Localized> = {
  'museo-juan-santamaria': {
    es: ['Museo histórico', 'Martes a domingo, 9:00–17:00', 'Entrada gratuita', 'Guarda las bebidas y apaga el flash antes de entrar. Si vas en grupo, contacta al servicio educativo para solicitar guía.'],
    en: ['History museum', 'Tuesday to Sunday, 9:00–17:00', 'Free admission', 'Put drinks away and turn off the flash before entering. Groups can contact the education team to request a guide.'],
    zh: ['历史博物馆', '周二至周日 09:00–17:00', '免费入场', '把饮料收好，进入展厅前关闭闪光灯。团体可联系馆方教育部门预约导览。'],
    fr: ['Musée d’histoire', 'Du mardi au dimanche, de 9 h à 17 h', 'Entrée gratuite', 'Rangez vos boissons et coupez le flash avant d’entrer. Les groupes peuvent contacter le service éducatif pour demander un guide.'],
  },
  catedral: {
    es: ['Catedral y parroquia', 'Visita fuera de los oficios', 'Fachada visible desde el espacio público', 'Deja libre el paso por la puerta central y reserva las fotos interiores para cuando termine el oficio.'],
    en: ['Cathedral and parish church', 'Visit outside services', 'View the façade from public space', 'Keep the central doorway clear and save interior photography for after the service.'],
    zh: ['主教座堂与堂区教堂', '避开礼拜时段参观', '可在公共空间免费观赏外观', '请给中央入口留出通道，室内拍摄安排在礼拜结束后。'],
    fr: ['Cathédrale et église paroissiale', 'Visite en dehors des offices', 'Façade visible depuis l’espace public', 'Laissez le portail central dégagé et attendez la fin de l’office pour photographier l’intérieur.'],
  },
  'mercado-municipal': {
    es: ['Mercado cubierto', 'La mañana es práctica para desayunar y comprar', 'Comida y compras se pagan en cada puesto', 'Si compras productos frescos antes de otra visita, lleva una bolsa y deja los productos delicados para el final.'],
    en: ['Covered market', 'Morning works well for breakfast and shopping', 'Pay for food and purchases at each stall', 'Bring a bag if stopping here early in your walk. Buy delicate produce at the end.'],
    zh: ['室内市集', '上午适合早餐和采购', '餐饮与商品按摊位收费', '若先逛市场再去别处，可带一个购物袋，把容易压坏的生鲜留到最后买。'],
    fr: ['Marché couvert', 'Le matin convient au petit-déjeuner et aux achats', 'Repas et achats se règlent à chaque étal', 'Prévoyez un sac si vous commencez par le marché. Achetez les produits fragiles en dernier.'],
  },
  'teatro-municipal': {
    es: ['Teatro municipal', 'Acceso según programación', 'Condiciones de entrada por función', 'Guarda el comprobante de la función y localiza el acceso antes de cenar si vas a volver por la noche.'],
    en: ['Municipal theatre', 'Access follows the event programme', 'Admission terms are listed per performance', 'Keep your booking confirmation and find the entrance before dinner if you are returning for an evening show.'],
    zh: ['市立剧院', '按节目表安排入场', '票务按演出场次公布', '晚上观演时，可在晚餐前先认清入口，并保存电子票或预约凭证。'],
    fr: ['Théâtre municipal', 'Accès selon la programmation', 'Conditions d’entrée propres à chaque spectacle', 'Gardez la confirmation et repérez l’entrée avant le dîner si vous revenez pour une représentation en soirée.'],
  },
  'parque-juan-santamaria': {
    es: ['Plaza cívica y monumento', 'Haz la visita exterior de día', 'Acceso gratuito a la plaza', 'Usa el teatro como punto de encuentro y deja libres las zonas de paso alrededor del pedestal.'],
    en: ['Civic square and monument', 'See the outdoor monument in daylight', 'Free access to the square', 'Use the theatre as a meeting point and keep the passage around the pedestal clear.'],
    zh: ['市民广场与纪念雕像', '建议白天到访', '广场免费开放', '同行者可约在剧院一侧会合。绕基座看雕像时给行人留出空间。'],
    fr: ['Place civique et monument', 'Visitez le monument en journée', 'Accès gratuit à la place', 'Prenez le théâtre comme point de rendez-vous et laissez libre le passage autour du socle.'],
  },
  'centro-cultural': {
    es: ['Centro cultural en un edificio histórico', 'Acceso a actividades según agenda', 'Inscripción y precio según actividad', 'Anota el nombre de la exposición o taller para preguntar por la sala correcta al llegar.'],
    en: ['Cultural centre in a historic building', 'Activity access follows the programme', 'Registration and fees depend on the event', 'Save the name of your exhibition or workshop so you can ask for the right room on arrival.'],
    zh: ['历史建筑内的文化中心', '按活动日程安排参观', '报名和费用按具体活动公布', '记下展览或工作坊名称，到馆后可直接询问对应的活动室。'],
    fr: ['Centre culturel dans un bâtiment historique', 'Accès aux activités selon le programme', 'Inscription et tarif selon l’activité', 'Notez le nom de l’exposition ou de l’atelier pour demander la bonne salle à votre arrivée.'],
  },
  'iglesia-la-agonia': {
    es: ['Santuario diocesano', 'Entra fuera de las celebraciones', 'Fachada visible desde la calle', 'Durante una celebración, deja libre la entrada y aprovecha para observar la torre desde la esquina.'],
    en: ['Diocesan sanctuary', 'Enter outside services', 'View the façade from the street', 'During a service, keep the entrance clear and use the time to look at the tower from the corner.'],
    zh: ['教区圣所', '在礼拜以外的开放时段入内', '可从街道免费观赏外观', '举行礼拜时给入口留出通道，可先退到街角看塔楼。'],
    fr: ['Sanctuaire diocésain', 'Entrez en dehors des offices', 'Façade visible depuis la rue', 'Pendant un office, laissez l’entrée libre et profitez-en pour observer la tour depuis le coin de la rue.'],
  },
  'ermita-el-llano': {
    es: ['Ermita histórica de barrio', 'Recorrido exterior de día', 'Vista exterior desde la vía pública', 'Haz la parada en la acera. La fotografía de archivo sirve para comparar la torre y el frente del edificio.'],
    en: ['Historic neighbourhood chapel', 'Exterior visit in daylight', 'View the exterior from the public street', 'Stop on the pavement. Use the archival photo to compare the tower and front of the building.'],
    zh: ['历史街区小教堂', '白天从街道看外观', '可在公共道路免费观看外观', '在人行道上停留，用历史照片对照塔楼及建筑正面。'],
    fr: ['Chapelle historique de quartier', 'Visite extérieure en journée', 'Extérieur visible depuis la voie publique', 'Arrêtez-vous sur le trottoir. La photo d’archives permet de comparer la tour et la façade.'],
  },
  'estadio-morera-soto': {
    es: ['Estadio de fútbol', 'Acceso a las gradas según el calendario del club', 'Entradas por partido y localidad', 'Identifica la puerta de tu localidad antes de hacer fila y guarda el billete para el control de acceso.'],
    en: ['Football stadium', 'Stand access follows the club calendar', 'Tickets are priced by fixture and section', 'Find the gate for your section before queueing and keep the ticket ready for inspection.'],
    zh: ['足球场', '看台按俱乐部赛程开放', '按比赛及看台分区售票', '排队前先看票面对应的入口，把门票提前调出来供检票。'],
    fr: ['Stade de football', 'Accès aux tribunes selon le calendrier du club', 'Billets par match et par tribune', 'Repérez la porte de votre tribune avant de faire la queue et gardez le billet prêt pour le contrôle.'],
  },
  'iglesia-metalica-grecia': {
    es: ['Iglesia de paneles metálicos', 'Visita interior fuera del culto', 'Fachada visible desde el parque', 'Empieza en el parque para ver las dos torres. Acércate al atrio después, dejando el paso libre a los fieles.'],
    en: ['Church clad in metal panels', 'Visit the interior between services', 'View the façade from the park', 'Start in the park to see both towers. Then approach the forecourt, keeping the entrance clear for worshippers.'],
    zh: ['金属板教堂', '内部参观避开礼拜时段', '公园可免费观赏正立面', '先从公园看双塔，再走到前庭看板缝，为礼拜人员留出入口通道。'],
    fr: ['Église à panneaux métalliques', 'Visite intérieure en dehors des offices', 'Façade visible depuis le parc', 'Commencez au parc pour voir les deux tours, puis avancez vers le parvis en laissant l’accès libre aux fidèles.'],
  },
  'carreta-gigante-sarchi': {
    es: ['Monumento de artesanía en plaza pública', 'Visita de día para distinguir los motivos', 'Vista gratuita desde el parque', 'Empieza por la rueda y retrocede hacia el borde de la plaza para ver el conjunto bajo la cubierta.'],
    en: ['Craft monument in a public square', 'Visit in daylight to see the painted patterns', 'Free to view from the park', 'Start by the wheel and step back toward the edge of the square for a view of the cart beneath its shelter.'],
    zh: ['公共广场的手工艺纪念物', '建议白天看彩绘纹样', '可在公园免费观赏', '先近看轮面，再退到广场边看棚架下的整辆牛车。'],
    fr: ['Monument artisanal sur une place publique', 'Venez de jour pour distinguer les motifs', 'Vue gratuite depuis le parc', 'Commencez par la roue, puis reculez vers le bord de la place pour voir la charrette sous son abri.'],
  },
  'fabrica-carretas-eloy-alfaro': {
    es: ['Taller artesanal de carretas', 'Coordina la visita con el taller', 'Consulta al taller las condiciones de la visita', 'Pregunta qué área se puede recorrer y deja espacio alrededor de las herramientas cuando haya trabajo en curso.'],
    en: ['Traditional oxcart workshop', 'Arrange the visit with the workshop', 'Ask the workshop about visit terms', 'Ask which area you can walk through and give the tools a wide berth while people are working.'],
    zh: ['传统牛车工坊', '到访前与工坊联系', '向工坊查询参观条件及费用', '先询问开放给游客的区域。工匠工作时，请给工具和操作区留出空间。'],
    fr: ['Atelier de charrettes traditionnelles', 'Convenez de la visite avec l’atelier', 'Demandez les conditions de visite à l’atelier', 'Demandez quels espaces sont accessibles et laissez de la place autour des outils pendant le travail.'],
  },
  'volcan-poas': {
    es: ['Parque nacional y mirador volcánico', '8:00–16:00, último ingreso a las 14:00 según SINAC', 'SINAC publica USD 16,95 para no residentes mayores de 13 años. Consulta las demás tarifas al reservar.', 'Reserva antes de salir y revisa los avisos del SINAC. Mantente en el recorrido habilitado y sigue las indicaciones del personal.'],
    en: ['National park and crater viewpoint', '8:00–16:00, last entry 14:00 according to SINAC', 'SINAC lists USD 16.95 for non-residents over 13. Check the other rates when booking.', 'Book before leaving and check SINAC advisories. Stay on the open route and follow staff instructions.'],
    zh: ['国家公园与火山口观景台', 'SINAC 公布 08:00–16:00，最晚 14:00 入园', 'SINAC 公布 13 岁以上非居民票价为 16.95 美元。其他票种请在预约时查看。', '先预约，再查看 SINAC 公告。入园后走开放路线，遵循现场工作人员的指引。'],
    fr: ['Parc national et belvédère volcanique', 'De 8 h à 16 h, dernière entrée à 14 h selon le SINAC', 'Le SINAC affiche 16,95 USD pour les non-résidents de plus de 13 ans. Consultez les autres tarifs à la réservation.', 'Réservez avant le départ et consultez les avis du SINAC. Restez sur le parcours ouvert et suivez les consignes du personnel.'],
  },
};

export const practicalLabels = {
  es: { explore: 'Explorar', type: 'Tipo de lugar', hours: 'Horario de visita', fees: 'Entrada y precios', notice: 'Antes de entrar', stay: 'Dónde alojarse', arrival: 'Dirección y mapa', charge: '¿Qué gastos debo prever?', prepare: '¿Qué preparo antes de salir?' },
  en: { explore: 'Explore', type: 'Attraction type', hours: 'Visiting hours', fees: 'Tickets and prices', notice: 'Before you go in', stay: 'Where to stay', arrival: 'Address and map', charge: 'What costs should I plan for?', prepare: 'What should I prepare before setting out?' },
  zh: { explore: '探索', type: '景点类型', hours: '开放时间', fees: '门票与费用', notice: '游览须知', stay: '住宿建议', arrival: '交通指南', charge: '需要预留哪些费用？', prepare: '出发前需要准备什么？' },
  fr: { explore: 'Découvrir', type: 'Type de lieu', hours: 'Horaires de visite', fees: 'Billets et tarifs', notice: 'Avant d’entrer', stay: 'Où dormir', arrival: 'Adresse et carte', charge: 'Quels frais prévoir ?', prepare: 'Que préparer avant de partir ?' },
};

export const nearbyStay = {
  historic: {
    es: 'Alójate cerca del Parque Central si quieres enlazar a pie las visitas del centro. Para un vuelo temprano, elige alojamiento según el traslado al aeropuerto.',
    en: 'Stay near Central Park to walk between downtown sights. For an early flight, choose accommodation based on the airport transfer.',
    zh: '以市中心步行为主，可住中央公园周边。若次日赶早班飞机，按机场接送方式选住宿。',
    fr: 'Logez près du parc central pour relier les visites à pied. Pour un vol matinal, choisissez votre hébergement selon le transfert vers l’aéroport.',
  },
  'grecia-sarchi': {
    es: 'Usa Alajuela como base para una excursión de medio día. Quédate en Grecia o Sarchí si prefieres repartir la iglesia y los talleres entre dos días.',
    en: 'Use Alajuela as a base for a half-day outing. Stay in Grecia or Sarchí if you want to split the church and workshops over two days.',
    zh: '半日往返可住阿拉胡埃拉。想把教堂和工坊分成两天逛，可以住格雷西亚或萨尔奇。',
    fr: 'Gardez Alajuela comme base pour une demi-journée. Dormez à Grecia ou Sarchí pour répartir l’église et les ateliers sur deux jours.',
  },
  poas: {
    es: 'Para un turno temprano, busca alojamiento en la zona de Poás. Si vas a depender del autobús, toma Alajuela como base y coordina el turno con el transporte.',
    en: 'For an early slot, look for a stay in the Poás area. If using the bus, base yourself in Alajuela and match your booking to transport.',
    zh: '订到早场可考虑住波阿斯一带。乘公交则可住阿拉胡埃拉，再按公交班次选择入园时段。',
    fr: 'Pour un créneau matinal, cherchez un hébergement dans la région du Poás. En bus, logez à Alajuela et coordonnez la réservation avec le trajet.',
  },
};

// A practical question specific to each stop, separate from the shared visit checklist.
export const nearbyExtraFAQ: Record<string, Record<NearbyLocale, [string, string]>> = {
  'museo-juan-santamaria': {
    es: ['¿Qué sala conviene ver primero?', 'Empieza por la exposición permanente de la Campaña Nacional y deja para el final las muestras temporales.'],
    en: ['Which gallery should I see first?', 'Start with the permanent National Campaign exhibition and leave the temporary displays for the end.'],
    zh: ['先看哪个展厅？', '先看国家战役常设展，了解事件顺序，再去看当期临时展览。'],
    fr: ['Quelle salle voir en premier ?', 'Commencez par l’exposition permanente sur la Campagne nationale et gardez les expositions temporaires pour la fin.'],
  },
  catedral: {
    es: ['¿Dónde espero si hay un oficio?', 'Cruza al Parque Central. Desde su borde este puedes ver las dos torres y volver al atrio al terminar el oficio.'],
    en: ['Where can I wait during a service?', 'Cross to Central Park. From its east edge you can see both towers and return to the forecourt after the service.'],
    zh: ['遇到礼拜时在哪里等？', '过街到中央公园，从公园东缘看双塔，礼拜结束后再回到前庭。'],
    fr: ['Où attendre pendant un office ?', 'Traversez vers le parc central. Depuis son bord est, regardez les deux tours, puis revenez au parvis après l’office.'],
  },
  'mercado-municipal': {
    es: ['¿Cómo encajo el mercado en la caminata?', 'Haz la parada al desayuno o al almuerzo. Si quieres comprar fruta para llevar, vuelve al final del recorrido.'],
    en: ['How should I fit the market into the walk?', 'Stop for breakfast or lunch. If buying fruit to take away, return at the end of your walk.'],
    zh: ['怎么把市场排进步行路线？', '在这里吃早餐或午餐。想买水果带走，可以在整段步行结束后再回来采购。'],
    fr: ['Comment intégrer le marché à la promenade ?', 'Arrêtez-vous pour le petit-déjeuner ou le déjeuner. Pour emporter des fruits, revenez à la fin de votre parcours.'],
  },
  'teatro-municipal': {
    es: ['¿Qué puedo ver si no hay función?', 'Desde la plaza Juan Santamaría se ve la fachada y su entrada. Añade el monumento como segunda parada.'],
    en: ['What can I see between performances?', 'See the façade and entrance from Juan Santamaría Square, then add the monument as a second stop.'],
    zh: ['没有演出时可以看什么？', '可从胡安·圣玛丽亚广场看剧院外观和入口，再步行到同一广场上的纪念雕像。'],
    fr: ['Que voir entre les représentations ?', 'Regardez la façade et l’entrée depuis la place Juan Santamaría, puis faites une halte devant le monument.'],
  },
  'parque-juan-santamaria': {
    es: ['¿La plaza y el museo se visitan juntos?', 'Sí. Ve al monumento junto al teatro y después vuelve hacia el lado norte del Parque Central para entrar al museo.'],
    en: ['Can I visit the square and museum together?', 'Yes. See the monument by the theatre, then return to the north side of Central Park for the museum.'],
    zh: ['广场和博物馆能一起逛吗？', '可以。先看剧院旁的纪念碑，再走回中央公园北侧参观博物馆。'],
    fr: ['Peut-on visiter la place et le musée ensemble ?', 'Oui. Voyez le monument près du théâtre, puis revenez au nord du parc central pour le musée.'],
  },
  'centro-cultural': {
    es: ['¿Qué hago entre dos actividades?', 'Cruza al Parque Central para observar el edificio completo o sigue en diagonal hacia el museo.'],
    en: ['What can I do between events?', 'Cross to Central Park for a view of the whole building or continue diagonally toward the museum.'],
    zh: ['两场活动之间可以去哪？', '过街到中央公园看文化中心的完整立面，或向对角方向走到博物馆。'],
    fr: ['Que faire entre deux activités ?', 'Traversez vers le parc central pour voir tout le bâtiment ou continuez en diagonale vers le musée.'],
  },
  'iglesia-la-agonia': {
    es: ['¿Cómo distingo el santuario de la catedral?', 'Busca el nombre Cristo de la Agonía en el mapa. La catedral está junto al Parque Central y es una parada distinta.'],
    en: ['How do I distinguish the sanctuary from the cathedral?', 'Look for Christ of the Agony on the map. The cathedral is a separate stop beside Central Park.'],
    zh: ['怎么区分圣所和主教座堂？', '地图上找基督苦难圣所。主教座堂位于中央公园旁，是另一站。'],
    fr: ['Comment distinguer le sanctuaire de la cathédrale ?', 'Cherchez le Christ de l’Agonie sur la carte. La cathédrale est une autre halte, près du parc central.'],
  },
  'ermita-el-llano': {
    es: ['¿Puedo planear una visita interior?', 'Incluye la ermita como parada exterior. Si quieres recorrer una nave, combina con la catedral en un horario de visita.'],
    en: ['Should I plan on seeing the interior?', 'Include the chapel as an exterior stop. For a nave visit, pair it with the cathedral during visiting hours.'],
    zh: ['行程要预留入内时间吗？', '把小教堂排作外观停留点。想参观教堂内部，可搭配主教座堂的开放时段。'],
    fr: ['Faut-il prévoir une visite intérieure ?', 'Prévoyez une halte extérieure à la chapelle. Pour voir une nef, ajoutez la cathédrale pendant ses heures de visite.'],
  },
  'estadio-morera-soto': {
    es: ['¿Qué hago si mi entrada marca otra puerta?', 'Rodea el estadio por las aceras públicas hasta encontrar la puerta de tu localidad antes de hacer fila.'],
    en: ['What if my ticket lists a different gate?', 'Follow the public pavement around the stadium to the gate for your seating section before joining a queue.'],
    zh: ['球票标了不同入口怎么办？', '沿球场外围的公共人行道找到票面入口，再到对应队伍排队。'],
    fr: ['Que faire si mon billet indique une autre porte ?', 'Suivez le trottoir autour du stade jusqu’à la porte de votre tribune avant de rejoindre une file.'],
  },
  'iglesia-metalica-grecia': {
    es: ['¿Qué conviene visitar primero en la ruta a Sarchí?', 'Empieza en el parque de Grecia para ver la iglesia de frente. Continúa a Sarchí después de mirar de cerca las placas.'],
    en: ['What should I see first on the way to Sarchí?', 'Start in Grecia’s park for a front view of the church. Continue to Sarchí after looking at the panels up close.'],
    zh: ['去萨尔奇之前先看哪里？', '先从格雷西亚中央公园看教堂正面，再走到前庭看金属板接缝，然后前往萨尔奇。'],
    fr: ['Que voir en premier sur la route de Sarchí ?', 'Commencez au parc de Grecia pour voir l’église de face, puis approchez-vous des panneaux avant de partir pour Sarchí.'],
  },
  'carreta-gigante-sarchi': {
    es: ['¿Qué detalle distingue la rueda de la caja?', 'En la rueda, los motivos se despliegan desde el centro. En la caja, sigue las bandas de color a lo largo de sus bordes.'],
    en: ['How does the wheel decoration differ from the cart body?', 'On the wheel the pattern radiates from the centre. On the cart body, follow the bands of colour along the edges.'],
    zh: ['轮面和车厢的彩绘有什么不同？', '轮面图案从中心放射出去，车厢则可以沿边框观察成条排列的颜色。'],
    fr: ['En quoi le décor de la roue diffère-t-il de celui de la caisse ?', 'Sur la roue, les motifs rayonnent depuis le centre. Sur la caisse, observez les bandes colorées le long des bords.'],
  },
  'fabrica-carretas-eloy-alfaro': {
    es: ['¿Cómo sé que llegué al taller y no a la plaza?', 'Usa la dirección al norte de Mutual Alajuela y busca el rótulo del taller Eloy Alfaro. La carreta gigante tiene su propia parada en el parque.'],
    en: ['How do I know I am at the workshop and not the square?', 'Use the address north of Mutual Alajuela and look for the Eloy Alfaro workshop sign. The giant oxcart has its own stop in the park.'],
    zh: ['怎么确认到的是工坊而不是广场？', '按地址走到 Mutual Alajuela 以北，找埃洛伊·阿尔法罗工坊的招牌。巨型牛车在公园里。'],
    fr: ['Comment distinguer l’atelier de la place ?', 'Suivez l’adresse au nord de Mutual Alajuela et cherchez l’enseigne Eloy Alfaro. La charrette géante se trouve au parc.'],
  },
  'volcan-poas': {
    es: ['¿Qué turno elijo si voy en autobús?', 'Cruza primero el horario de salida y regreso con las indicaciones del SINAC, y compra el turno de entrada después.'],
    en: ['Which admission slot should I book if I take the bus?', 'Check the outbound and return buses against SINAC’s travel guidance before reserving your entry slot.'],
    zh: ['坐公交该预约哪个时段？', '先把去程和回程班次与 SINAC 的到达说明对照，再预约匹配的入园时段。'],
    fr: ['Quel créneau réserver si je viens en bus ?', 'Vérifiez les trajets aller et retour à partir des indications du SINAC, puis réservez le créneau correspondant.'],
  },
};
