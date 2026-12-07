import type { NearbyLocale, NearbyRoute } from './nearby';

type RouteCopy = [name: string, itinerary: string, transport: string];

export const nearbyRoutes: { id: NearbyRoute; visits: Record<NearbyLocale, RouteCopy> }[] = [
  {
    id: 'historic',
    visits: {
      es: ['Casco histórico · A pie', 'Rodea el Parque Central para ver la catedral, el museo y el centro cultural. Continúa hacia el mercado y la plaza Juan Santamaría, o alarga el paseo hacia la Agonía y El Llano.', 'Desde el Parque Central, sigue la ruta peatonal hasta este lugar. Si llegas en autobús, baja en el centro y continúa a pie.'],
      en: ['Historic centre · Walking route', 'Circle Central Park for the cathedral, museum and cultural centre. Continue to the market and Juan Santamaría Square, or extend the walk to La Agonía and El Llano.', 'From Central Park, follow the walking route to this site. If you arrive by bus, get off downtown and continue on foot.'],
      zh: ['老城遗产 · 步行', '沿中央公园走一圈，串联主教座堂、博物馆和文化中心。接着可去市场与胡安·圣玛丽亚广场，或把步行延长至基督苦难圣所和埃尔利亚诺。', '从中央公园沿市中心街道步行前往。乘公交抵达时，在市中心下车后继续步行。'],
      fr: ['Centre historique · À pied', 'Faites le tour du parc central pour voir la cathédrale, le musée et le centre culturel. Continuez vers le marché et la place Juan Santamaría, ou prolongez la promenade vers La Agonía et El Llano.', 'Depuis le parc central, suivez l’itinéraire à pied jusqu’au site. En bus, descendez au centre-ville et continuez à pied.'],
    },
  },
  {
    id: 'grecia-sarchi',
    visits: {
      es: ['Grecia y Sarchí · Medio día', 'Sal de Alajuela hacia Grecia y visita la iglesia metálica. Continúa a Sarchí Norte para ver la carreta gigante y el taller Eloy Alfaro. Si quieres dedicar más tiempo a las tiendas de artesanía y al almuerzo, convierte la salida en un día completo.', 'Desde Alajuela, organiza el traslado por carretera entre Grecia y Sarchí. En transporte público, elige primero el servicio a Grecia y consulta allí la conexión y el último regreso.'],
      en: ['Grecia and Sarchí · Half day', 'Leave Alajuela for the metal church in Grecia, then continue to Sarchí Norte for the giant oxcart and the Eloy Alfaro workshop. Make it a full day if you want time for lunch and the craft shops.', 'Plan the road transfer from Alajuela via Grecia to Sarchí. With public transport, start with the service to Grecia and check the onward connection and final return there.'],
      zh: ['格雷西亚与萨尔奇 · 半日游', '从阿拉胡埃拉出发，先到格雷西亚看金属教堂，再到萨尔奇北区看巨型牛车和埃洛伊·阿尔法罗工坊。想慢慢逛工艺品店并在镇上吃午餐，可留一整天。', '从阿拉胡埃拉经公路前往格雷西亚和萨尔奇。乘公共交通可先到格雷西亚，再查看接驳班次和末班回程。'],
      fr: ['Grecia et Sarchí · Une demi-journée', 'Partez d’Alajuela pour voir l’église métallique de Grecia, puis continuez vers la charrette géante et l’atelier Eloy Alfaro à Sarchí Norte. Prévoyez la journée entière pour déjeuner et parcourir les boutiques d’artisanat.', 'Prévoyez un trajet routier depuis Alajuela en passant par Grecia. En transports publics, rejoignez d’abord Grecia, puis vérifiez la correspondance et le dernier retour.'],
    },
  },
  {
    id: 'poas',
    visits: {
      es: ['Volcán Poás · Un día', 'Elige primero el turno de entrada al parque y organiza el traslado en función de la reserva. Deja margen para un almuerzo en el camino de vuelta a Alajuela.', 'Desde Alajuela, selecciona la entrada de visitantes como destino. Si planeas usar el autobús, consulta el itinerario del SINAC antes de escoger el turno de entrada.'],
      en: ['Poás Volcano · Full day', 'Choose a park admission slot first and arrange the journey around it. Leave time to stop for lunch on the return to Alajuela.', 'From Alajuela, set the visitor entrance as your destination. If taking the bus, check SINAC’s transport information before choosing an admission slot.'],
      zh: ['波阿斯火山 · 一日游', '先选国家公园的预约入场时段，再据此安排去程。回阿拉胡埃拉的路上可预留午餐时间。', '从阿拉胡埃拉出发，将国家公园游客入口设为目的地。乘公交时，先查看 SINAC 的到达说明，再选入园时段。'],
      fr: ['Volcan Poás · Une journée', 'Choisissez d’abord un créneau d’entrée et organisez le trajet en fonction de la réservation. Gardez du temps pour déjeuner sur le chemin du retour à Alajuela.', 'Depuis Alajuela, indiquez l’entrée des visiteurs comme destination. Si vous prenez le bus, consultez les indications du SINAC avant de choisir un créneau.'],
    },
  },
];
