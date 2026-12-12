(function () {
    const body = document.body;
    const root = document.documentElement;
    const navToggle = document.querySelector(".nav-toggle");
    const siteMenu = document.getElementById("site-menu");
    const year = document.getElementById("year");
    const bookingForm = document.querySelector(".booking-form");
    const formStatus = document.querySelector(".form-status");
    const langButtons = document.querySelectorAll(".lang-btn");
    const NAV_BREAKPOINT = 1024;
    const STORAGE_KEY = "casa-zitouna-lang";

    /* ------------------------------------------------------------------
     * Translations
     * English is read from index.html on load, so only ES / FR / AR live here.
     * Keys match data-i18n / data-i18n-placeholder attributes in the HTML.
     * Missing keys fall back to English.
     * ------------------------------------------------------------------ */
    const translations = {
        es: {
            "meta.title": "Casa Zitouna - Casa rural cerca de Chefchaouen",
            "brand.subtitle": "Gîte rural · Casa de huéspedes",
            "nav.activities": "Actividades",
            "nav.house": "La casa",
            "nav.reviews": "Opiniones",
            "nav.location": "Ubicación",
            "nav.book": "Reservar",
            "hero.badge": "Cerca de Chefchaouen · Montañas del Rif",
            "hero.title": "Estancias tranquilas en la montaña junto a la ciudad azul de Marruecos",
            "hero.text": "Casa Zitouna es una tranquila casa rural para días en la medina azul, las cascadas de Akchour, los senderos de Talassemtane y generosas comidas caseras con Soufian.",
            "hero.book": "Reserva tu estancia",
            "hero.activities": "Ver actividades",
            "act.eyebrow": "Explora",
            "act.title": "Las mejores actividades cerca de Chefchaouen",
            "act.subtitle": "Naturaleza, gastronomía y la cultura de la ciudad azul, a poca distancia de Casa Zitouna.",
            "akchour.tag1": "Senderismo",
            "akchour.tag2": "Zonas de baño",
            "akchour.tag3": "Naturaleza",
            "akchour.title": "Cascadas de Akchour y Puente de Dios",
            "akchour.text": "Pozas turquesa, senderos entre bosques y un arco natural de roca. Una excursión imprescindible para senderistas y amantes de la naturaleza.",
            "akchour.link": "Pregúntanos por el transporte",
            "tala.tag1": "Parque nacional",
            "tala.tag2": "Cedros y abetos",
            "tala.tag3": "Paisajes salvajes",
            "tala.title": "Parque Nacional de Talassemtane",
            "tala.text": "Recorre a pie paisajes del Rif, gargantas y aldeas, con rutas para todos los niveles.",
            "tala.link": "Consejos y guías de rutas",
            "mosque.tag1": "Atardecer",
            "mosque.tag2": "Paseo corto",
            "mosque.tag3": "Vistas de la ciudad",
            "mosque.title": "Mezquita Española y Ras El-Maa",
            "mosque.text": "Pasea junto al manantial de Ras El-Maa y sube para ver la clásica puesta de sol sobre la ciudad azul.",
            "mosque.link": "Mejores horas para ir",
            "medina.tag1": "Cultura",
            "medina.tag2": "Arquitectura",
            "medina.tag3": "Fotografía",
            "medina.title": "Museo de la Kasbah y medina azul",
            "medina.text": "Recorre callejuelas azules, tiendas de artesanos y los tranquilos jardines y la torre de la Kasbah.",
            "medina.link": "Visitas guiadas por la medina",
            "kelaa.tag1": "Ruta de un día",
            "kelaa.tag2": "Vistas panorámicas",
            "kelaa.tag3": "Aventura",
            "kelaa.title": "Subida al Jebel El-Kelaa",
            "kelaa.text": "Una gratificante ruta de montaña con amplias vistas sobre Chefchaouen y el Rif, para caminantes con experiencia.",
            "kelaa.link": "Consejos sobre la ruta",
            "food.tag1": "Ruta gastronómica",
            "food.tag2": "Queso de cabra",
            "food.tag3": "Cocina",
            "food.title": "Sabores locales y talleres",
            "food.text": "Prueba el famoso queso de cabra de Chauen, apúntate a una clase de cocina o visita cooperativas rurales cercanas.",
            "food.link": "Pide recomendaciones",
            "meta.duration": "Duración",
            "meta.difficulty": "Dificultad",
            "meta.guide": "Guía",
            "dur.4to6": "4–6 horas",
            "dur.halfFull": "Medio día o día completo",
            "dur.1to2": "1,5–2 horas",
            "dur.2to4": "2–4 horas",
            "dur.5to7": "5–7 horas",
            "dur.2to3": "2–3 horas",
            "diff.moderate": "Moderada",
            "diff.easyStrenuous": "De fácil a exigente",
            "diff.easy": "Fácil",
            "diff.strenuous": "Exigente",
            "guide.optional": "Opcional",
            "guide.advised": "Recomendado",
            "guide.notNeeded": "No necesario",
            "info.goodTitle": "Bueno saber:",
            "info.goodText": "En verano, empieza las rutas temprano y lleva agua y protección solar. Algunos senderos cruzan arroyos, así que conviene llevar calzado ligero o sandalias que se puedan mojar.",
            "info.helpTitle": "Te ayudamos:",
            "info.helpText": "Casa Zitouna puede organizar guías locales, taxis, excursiones en grupo e itinerarios a medida.",
            "house.eyebrow": "La casa",
            "house.title": "Un refugio tranquilo entre olivos y el Rif",
            "house.subtitle": "Sencilla, acogedora y cerca de las rutas que los viajeros vienen a descubrir al norte.",
            "house.hostTitle": "Tu anfitrión, Soufian",
            "house.hostP1": "Soufian recibe a sus huéspedes con el ritmo sencillo de una casa familiar: buenos consejos locales, planes flexibles, comidas de montaña y noches tranquilas después de un día al aire libre.",
            "house.hostP2": "Pregúntale por guías locales, taxis, grands taxis, mercados, paseos por la medina y la mejor hora para salir hacia Akchour o Talassemtane.",
            "amen.wifi": "Wi-Fi",
            "amen.wifiText": "Planifica tu viaje con facilidad",
            "amen.breakfast": "Desayuno incluido",
            "amen.breakfastText": "Mañanas con productos locales",
            "amen.parking": "Aparcamiento privado",
            "amen.parkingText": "Plaza para tu coche en la casa",
            "amen.shower": "Agua caliente",
            "amen.showerText": "Después de un largo día de ruta",
            "amen.view": "Vistas a la montaña",
            "amen.viewText": "Colinas de olivos y el Rif",
            "amen.guide": "Guía bajo petición",
            "amen.guideText": "Guías locales para cada ritmo",
            "reviews.eyebrow": "Opiniones",
            "reviews.title": "Los viajeros recuerdan la acogida",
            "reviews.subtitle": "La naturaleza tranquila, las comidas generosas y la atención de Soufian se repiten una y otra vez.",
            "reviews.score": "★ 5.0 según los huéspedes destacados",
            "reviews.more": "Más opiniones en Google Maps →",
            "loc.eyebrow": "Ubicación y cómo llegar",
            "loc.title": "Cerca de Chefchaouen, abierta a las montañas",
            "loc.subtitle": "Llega a Chefchaouen en autobús, grand taxi o traslado privado y te ayudamos con el último tramo.",
            "loc.panelTitle": "Cómo llegar",
            "loc.t1a": "Desde la medina y la estación de autobuses de Chefchaouen:",
            "loc.t1b": "un corto trayecto en taxi local o grand taxi. Soufian puede organizar la recogida.",
            "loc.t2a": "Desde Tánger (aeropuerto o ciudad):",
            "loc.t2b": "unas 2,5–3,5 horas en autobús CTM, grand taxi o traslado privado.",
            "loc.t3a": "Desde Tetuán:",
            "loc.t3b": "aproximadamente 1,5 horas en grand taxi o autobús, la conexión más fácil desde el norte de Marruecos.",
            "loc.t4a": "Desde Fez (aeropuerto o ciudad):",
            "loc.t4b": "unas 4 horas en autobús o traslado privado.",
            "loc.t5a": "Para las rutas:",
            "loc.t5b": "sal temprano hacia Akchour y Talassemtane, sobre todo en los meses de calor.",
            "loc.directions": "Cómo llegar",
            "contact.eyebrow": "Contacto y reservas",
            "contact.title": "Dinos tus fechas",
            "contact.subtitle": "Respondemos en English, Español, Français y العربية.",
            "contact.address": "Cerca de Chefchaouen, Marruecos · Montañas del Rif",
            "contact.rateStrong": "Desayuno incluido.",
            "contact.rateText": "Las tarifas varían según la temporada, el número de huéspedes y las comidas: indícanos tus fechas y el tamaño del grupo para recibir un presupuesto rápido.",
            "contact.whatsapp": "Reservar por WhatsApp",
            "contact.email": "Escríbenos",
            "form.title": "Solicita tu estancia",
            "form.name": "Nombre",
            "form.namePh": "Tu nombre",
            "form.email": "Correo electrónico",
            "form.emailPh": "tu@ejemplo.com",
            "form.message": "Mensaje",
            "form.messagePh": "Fechas, número de huéspedes, preguntas...",
            "form.submit": "Enviar solicitud",
            "status.sending": "Enviando tu solicitud...",
            "status.success": "Gracias. Te responderemos muy pronto.",
            "status.error": "Lo sentimos, no se pudo enviar la solicitud. Prueba por WhatsApp o correo electrónico.",
            "status.unavailable": "Las solicitudes en línea aún no están disponibles. Contáctanos por WhatsApp o correo electrónico.",
            "footer.rights": "Casa Zitouna. Todos los derechos reservados.",
            "ui.openMenu": "Abrir menú",
            "ui.closeMenu": "Cerrar menú"
        },
        fr: {
            "meta.title": "Casa Zitouna - Gîte rural près de Chefchaouen",
            "brand.subtitle": "Gîte rural · Maison d'hôtes",
            "nav.activities": "Activités",
            "nav.house": "La maison",
            "nav.reviews": "Avis",
            "nav.location": "Accès",
            "nav.book": "Réserver",
            "hero.badge": "Près de Chefchaouen · Montagnes du Rif",
            "hero.title": "Séjours paisibles en montagne, près de la ville bleue du Maroc",
            "hero.text": "Casa Zitouna est une maison d'hôtes rurale et paisible pour vos journées dans la médina bleue, aux cascades d'Akchour et sur les sentiers de Talassemtane, avec de généreux repas faits maison par Soufian.",
            "hero.book": "Réserver votre séjour",
            "hero.activities": "Voir les activités",
            "act.eyebrow": "Explorer",
            "act.title": "Les meilleures activités autour de Chefchaouen",
            "act.subtitle": "Nature, gastronomie et culture de la ville bleue, à deux pas de Casa Zitouna.",
            "akchour.tag1": "Randonnée",
            "akchour.tag2": "Baignade",
            "akchour.tag3": "Nature",
            "akchour.title": "Cascades d'Akchour et Pont de Dieu",
            "akchour.text": "Bassins turquoise, sentiers forestiers et arche de pierre naturelle. Une excursion incontournable pour les randonneurs et les amoureux de la nature.",
            "akchour.link": "Renseignez-vous sur le transport",
            "tala.tag1": "Parc national",
            "tala.tag2": "Cèdres et sapins",
            "tala.tag3": "Paysages sauvages",
            "tala.title": "Parc national de Talassemtane",
            "tala.text": "Parcourez à pied les paysages du Rif, ses gorges et ses villages, avec des itinéraires pour tous les niveaux.",
            "tala.link": "Conseils et guides de randonnée",
            "mosque.tag1": "Coucher de soleil",
            "mosque.tag2": "Courte balade",
            "mosque.tag3": "Vue sur la ville",
            "mosque.title": "Mosquée espagnole et Ras El-Maa",
            "mosque.text": "Flânez près de la source de Ras El-Maa, puis montez admirer le célèbre coucher de soleil sur la ville bleue.",
            "mosque.link": "Meilleurs moments pour y aller",
            "medina.tag1": "Culture",
            "medina.tag2": "Architecture",
            "medina.tag3": "Photographie",
            "medina.title": "Musée de la Kasbah et médina bleue",
            "medina.text": "Promenez-vous dans les ruelles bleues, les boutiques d'artisans et les jardins paisibles de la Kasbah.",
            "medina.link": "Visites guidées de la médina",
            "kelaa.tag1": "Randonnée d'une journée",
            "kelaa.tag2": "Vues panoramiques",
            "kelaa.tag3": "Aventure",
            "kelaa.title": "Randonnée au Jebel El-Kelaa",
            "kelaa.text": "Un itinéraire de montagne gratifiant, avec de larges vues sur Chefchaouen et le Rif, pour marcheurs confirmés.",
            "kelaa.link": "Conseils d'itinéraire",
            "food.tag1": "Balade gourmande",
            "food.tag2": "Fromage de chèvre",
            "food.tag3": "Cuisine",
            "food.title": "Saveurs locales et ateliers",
            "food.text": "Goûtez le célèbre fromage de chèvre de Chaouen, participez à un cours de cuisine ou visitez des coopératives rurales voisines.",
            "food.link": "Demandez nos recommandations",
            "meta.duration": "Durée",
            "meta.difficulty": "Difficulté",
            "meta.guide": "Guide",
            "dur.4to6": "4 à 6 heures",
            "dur.halfFull": "Demi-journée ou journée",
            "dur.1to2": "1 h 30 à 2 h",
            "dur.2to4": "2 à 4 heures",
            "dur.5to7": "5 à 7 heures",
            "dur.2to3": "2 à 3 heures",
            "diff.moderate": "Modérée",
            "diff.easyStrenuous": "Facile à difficile",
            "diff.easy": "Facile",
            "diff.strenuous": "Difficile",
            "guide.optional": "Facultatif",
            "guide.advised": "Conseillé",
            "guide.notNeeded": "Inutile",
            "info.goodTitle": "Bon à savoir :",
            "info.goodText": "En été, partez tôt pour les randonnées et emportez de l'eau et une protection solaire. Certains sentiers traversent des ruisseaux : prévoyez des chaussures légères ou des sandales qui peuvent être mouillées.",
            "info.helpTitle": "Nous pouvons vous aider :",
            "info.helpText": "Casa Zitouna peut organiser des guides locaux, des taxis, des excursions de groupe et des itinéraires sur mesure.",
            "house.eyebrow": "La maison",
            "house.title": "Un havre de calme entre oliviers et montagnes du Rif",
            "house.subtitle": "Simple, chaleureuse et proche des itinéraires que les voyageurs viennent découvrir dans le Nord.",
            "house.hostTitle": "Votre hôte, Soufian",
            "house.hostP1": "Soufian accueille ses hôtes au rythme tranquille d'une maison de famille : bons conseils locaux, programme flexible, repas de montagne et soirées paisibles après une journée dehors.",
            "house.hostP2": "Demandez-lui conseil pour les guides, taxis, grands taxis, marchés, balades dans la médina et la meilleure heure de départ pour Akchour ou Talassemtane.",
            "amen.wifi": "Wi-Fi",
            "amen.wifiText": "Pour organiser la suite du voyage",
            "amen.breakfast": "Petit-déjeuner inclus",
            "amen.breakfastText": "Produits locaux et frais",
            "amen.parking": "Parking privé",
            "amen.parkingText": "Une place pour votre voiture sur place",
            "amen.shower": "Douche chaude",
            "amen.showerText": "Après une longue journée de marche",
            "amen.view": "Vue sur la montagne",
            "amen.viewText": "Collines d'oliviers et le Rif",
            "amen.guide": "Guide sur demande",
            "amen.guideText": "Des guides locaux pour tous les rythmes",
            "reviews.eyebrow": "Avis des voyageurs",
            "reviews.title": "Les voyageurs se souviennent de l'accueil",
            "reviews.subtitle": "Nature paisible, repas généreux et attention de Soufian reviennent sans cesse.",
            "reviews.score": "★ 5,0 selon nos voyageurs",
            "reviews.more": "Plus d'avis sur Google Maps →",
            "loc.eyebrow": "Accès",
            "loc.title": "Près de Chefchaouen, ouvert sur les montagnes",
            "loc.subtitle": "Arrivez à Chefchaouen en bus, en grand taxi ou en transfert privé : nous vous aidons pour le dernier trajet.",
            "loc.panelTitle": "Venir chez nous",
            "loc.t1a": "Depuis la médina et la gare routière de Chefchaouen :",
            "loc.t1b": "un court trajet en petit ou grand taxi. Soufian peut organiser votre prise en charge.",
            "loc.t2a": "Depuis Tanger (aéroport ou ville) :",
            "loc.t2b": "environ 2 h 30 à 3 h 30 en bus CTM, grand taxi ou transfert privé.",
            "loc.t3a": "Depuis Tétouan :",
            "loc.t3b": "environ 1 h 30 en grand taxi ou en bus, la liaison la plus simple depuis le nord du Maroc.",
            "loc.t4a": "Depuis Fès (aéroport ou ville) :",
            "loc.t4b": "environ 4 h en bus ou en transfert privé.",
            "loc.t5a": "Pour les randonnées :",
            "loc.t5b": "partez tôt pour Akchour et Talassemtane, surtout pendant les mois chauds.",
            "loc.directions": "Itinéraire",
            "contact.eyebrow": "Contact et réservation",
            "contact.title": "Indiquez-nous vos dates",
            "contact.subtitle": "Nous répondons en English, Español, Français et العربية.",
            "contact.address": "Près de Chefchaouen, Maroc · Montagnes du Rif",
            "contact.rateStrong": "Petit-déjeuner inclus.",
            "contact.rateText": "Les tarifs varient selon la saison, le nombre de personnes et les repas : indiquez vos dates et la taille de votre groupe pour un devis rapide.",
            "contact.whatsapp": "Réserver sur WhatsApp",
            "contact.email": "Nous écrire",
            "form.title": "Demande de séjour",
            "form.name": "Nom",
            "form.namePh": "Votre nom",
            "form.email": "E-mail",
            "form.emailPh": "vous@exemple.com",
            "form.message": "Message",
            "form.messagePh": "Dates, nombre de personnes, questions...",
            "form.submit": "Envoyer la demande",
            "status.sending": "Envoi de votre demande...",
            "status.success": "Merci ! Nous vous répondrons très vite.",
            "status.error": "Désolé, la demande n'a pas pu être envoyée. Essayez WhatsApp ou l'e-mail.",
            "status.unavailable": "Les demandes en ligne ne sont pas encore disponibles. Contactez-nous sur WhatsApp ou par e-mail.",
            "footer.rights": "Casa Zitouna. Tous droits réservés.",
            "ui.openMenu": "Ouvrir le menu",
            "ui.closeMenu": "Fermer le menu"
        },
        ar: {
            "meta.title": "كاسا زيتونة - دار ضيافة ريفية قرب شفشاون",
            "brand.subtitle": "منزل ريفي · دار ضيافة",
            "nav.activities": "الأنشطة",
            "nav.house": "المنزل",
            "nav.reviews": "آراء الضيوف",
            "nav.location": "الموقع",
            "nav.book": "احجز",
            "hero.badge": "قرب شفشاون · جبال الريف",
            "hero.title": "إقامة هادئة في الجبال بجوار المدينة الزرقاء",
            "hero.text": "كاسا زيتونة دار ضيافة ريفية هادئة، قاعدة مثالية لأيام المدينة الزرقاء وشلالات أقشور ومسارات تلاسمطان، مع وجبات منزلية سخية يعدّها سفيان.",
            "hero.book": "احجز إقامتك",
            "hero.activities": "اكتشف الأنشطة",
            "act.eyebrow": "استكشف",
            "act.title": "أفضل الأنشطة حول شفشاون",
            "act.subtitle": "طبيعة ومأكولات وثقافة المدينة الزرقاء، على مقربة من كاسا زيتونة.",
            "akchour.tag1": "مشي جبلي",
            "akchour.tag2": "أماكن للسباحة",
            "akchour.tag3": "طبيعة",
            "akchour.title": "شلالات أقشور وقنطرة الرب",
            "akchour.text": "برك فيروزية ومسارات غابوية وقوس صخري طبيعي. رحلة لا تُفوَّت لعشاق المشي والطبيعة.",
            "akchour.link": "اسألنا عن التنقل",
            "tala.tag1": "منتزه وطني",
            "tala.tag2": "أرز وتنوب",
            "tala.tag3": "مناظر برية",
            "tala.title": "المنتزه الوطني تلاسمطان",
            "tala.text": "استكشف سيراً على الأقدام مناظر الريف ووديانه وقراه، بمسارات تناسب جميع المستويات.",
            "tala.link": "نصائح ومرشدون للمسارات",
            "mosque.tag1": "غروب الشمس",
            "mosque.tag2": "نزهة قصيرة",
            "mosque.tag3": "إطلالة على المدينة",
            "mosque.title": "المسجد الإسباني ورأس الماء",
            "mosque.text": "تجوّل قرب نبع رأس الماء، ثم اصعد لمشاهدة الغروب الشهير فوق المدينة الزرقاء.",
            "mosque.link": "أفضل أوقات الزيارة",
            "medina.tag1": "ثقافة",
            "medina.tag2": "عمارة",
            "medina.tag3": "تصوير",
            "medina.title": "متحف القصبة والمدينة الزرقاء",
            "medina.text": "تجوّل في الأزقة الزرقاء ومحلات الحرفيين وحدائق القصبة الهادئة وبرجها.",
            "medina.link": "جولات مرشدة في المدينة العتيقة",
            "kelaa.tag1": "مسار ليوم كامل",
            "kelaa.tag2": "إطلالات بانورامية",
            "kelaa.tag3": "مغامرة",
            "kelaa.title": "تسلق جبل القلعة",
            "kelaa.text": "مسار جبلي مجزٍ بإطلالات واسعة على شفشاون والريف، مناسب للمشاة ذوي الخبرة.",
            "kelaa.link": "نصائح حول المسار",
            "food.tag1": "جولة تذوق",
            "food.tag2": "جبن الماعز",
            "food.tag3": "طبخ",
            "food.title": "نكهات محلية وورشات",
            "food.text": "تذوّق جبن الماعز الشهير في شفشاون، أو شارك في درس طبخ، أو زر التعاونيات الريفية القريبة.",
            "food.link": "اطلب توصياتنا",
            "meta.duration": "المدة",
            "meta.difficulty": "الصعوبة",
            "meta.guide": "المرشد",
            "dur.4to6": "4–6 ساعات",
            "dur.halfFull": "نصف يوم أو يوم كامل",
            "dur.1to2": "1.5–2 ساعة",
            "dur.2to4": "2–4 ساعات",
            "dur.5to7": "5–7 ساعات",
            "dur.2to3": "2–3 ساعات",
            "diff.moderate": "متوسطة",
            "diff.easyStrenuous": "من سهلة إلى شاقة",
            "diff.easy": "سهلة",
            "diff.strenuous": "شاقة",
            "guide.optional": "اختياري",
            "guide.advised": "يُنصح به",
            "guide.notNeeded": "غير ضروري",
            "info.goodTitle": "من المفيد معرفة:",
            "info.goodText": "في الصيف، ابدأ المشي باكراً واحمل الماء وواقي الشمس. بعض المسارات تعبر جداول، لذا يُفضَّل حذاء خفيف أو صندل يتحمل الماء.",
            "info.helpTitle": "يمكننا المساعدة:",
            "info.helpText": "يمكن لكاسا زيتونة ترتيب مرشدين محليين وسيارات أجرة وجولات جماعية وبرامج مخصّصة عند الطلب.",
            "house.eyebrow": "المنزل",
            "house.title": "ملاذ هادئ بين أشجار الزيتون وجبال الريف",
            "house.subtitle": "بسيط ودافئ وقريب من المسارات التي يأتي المسافرون لاكتشافها في الشمال.",
            "house.hostTitle": "مضيفك، سفيان",
            "house.hostP1": "يستقبل سفيان ضيوفه بإيقاع البيت العائلي البسيط: نصائح محلية مفيدة، وبرامج مرنة، ووجبات جبلية، وأمسيات هادئة بعد يوم في الطبيعة.",
            "house.hostP2": "اسأله عن المرشدين المحليين وسيارات الأجرة والأسواق وجولات المدينة العتيقة وأفضل وقت للانطلاق نحو أقشور أو تلاسمطان.",
            "amen.wifi": "واي فاي",
            "amen.wifiText": "لتخطيط بقية رحلتك بسهولة",
            "amen.breakfast": "الفطور مشمول",
            "amen.breakfastText": "صباحات بمنتجات محلية طازجة",
            "amen.parking": "موقف خاص",
            "amen.parkingText": "مكان لسيارتك داخل المنزل",
            "amen.shower": "ماء ساخن",
            "amen.showerText": "بعد يوم طويل من المشي",
            "amen.view": "إطلالة جبلية",
            "amen.viewText": "تلال الزيتون وجبال الريف",
            "amen.guide": "مرشد عند الطلب",
            "amen.guideText": "مرشدون محليون لكل المستويات",
            "reviews.eyebrow": "آراء الضيوف",
            "reviews.title": "يتذكر المسافرون حفاوة الاستقبال",
            "reviews.subtitle": "الطبيعة الهادئة والوجبات السخية وكرم ضيافة سفيان تتكرر في كل تقييم.",
            "reviews.score": "★ 5.0 من ضيوفنا",
            "reviews.more": "المزيد من التقييمات على خرائط Google ←",
            "loc.eyebrow": "الموقع وكيفية الوصول",
            "loc.title": "قريب من شفشاون، منفتح على الجبال",
            "loc.subtitle": "اصل إلى شفشاون بالحافلة أو سيارة الأجرة الكبيرة أو نقل خاص، وسنساعدك في المسافة المتبقية.",
            "loc.panelTitle": "كيف تصل إلينا",
            "loc.t1a": "من المدينة العتيقة ومحطة الحافلات بشفشاون:",
            "loc.t1b": "رحلة قصيرة بسيارة أجرة صغيرة أو كبيرة. يمكن لسفيان ترتيب استقبالك.",
            "loc.t2a": "من طنجة (المطار أو المدينة):",
            "loc.t2b": "حوالي 2.5 إلى 3.5 ساعات بحافلة CTM أو سيارة أجرة كبيرة أو نقل خاص.",
            "loc.t3a": "من تطوان:",
            "loc.t3b": "حوالي ساعة ونصف بسيارة أجرة كبيرة أو بالحافلة، وهي أسهل وسيلة من شمال المغرب.",
            "loc.t4a": "من فاس (المطار أو المدينة):",
            "loc.t4b": "حوالي 4 ساعات بالحافلة أو بنقل خاص.",
            "loc.t5a": "للمشي الجبلي:",
            "loc.t5b": "انطلق باكراً نحو أقشور وتلاسمطان، خاصة في الأشهر الحارة.",
            "loc.directions": "احصل على الاتجاهات",
            "contact.eyebrow": "التواصل والحجز",
            "contact.title": "أخبرنا بتواريخ إقامتك",
            "contact.subtitle": "نرد بالإنجليزية والإسبانية والفرنسية والعربية.",
            "contact.address": "قرب شفشاون، المغرب · جبال الريف",
            "contact.rateStrong": "الفطور مشمول.",
            "contact.rateText": "تختلف الأسعار حسب الموسم وعدد الضيوف والوجبات. أرسل لنا تواريخك وعدد أفراد مجموعتك لنرسل لك عرضاً سريعاً.",
            "contact.whatsapp": "احجز عبر واتساب",
            "contact.email": "راسلنا بالبريد",
            "form.title": "اطلب إقامتك",
            "form.name": "الاسم",
            "form.namePh": "اسمك",
            "form.email": "البريد الإلكتروني",
            "form.emailPh": "you@example.com",
            "form.message": "الرسالة",
            "form.messagePh": "التواريخ، عدد الضيوف، أسئلتك...",
            "form.submit": "أرسل الطلب",
            "status.sending": "جارٍ إرسال طلبك...",
            "status.success": "شكراً لك! سنرد عليك قريباً.",
            "status.error": "عذراً، تعذّر إرسال الطلب. جرّب واتساب أو البريد الإلكتروني.",
            "status.unavailable": "الطلبات عبر الإنترنت غير متاحة بعد. تواصل معنا عبر واتساب أو البريد الإلكتروني.",
            "footer.rights": "كاسا زيتونة. جميع الحقوق محفوظة.",
            "ui.openMenu": "فتح القائمة",
            "ui.closeMenu": "إغلاق القائمة"
        }
    };

    const supported = ["en", "es", "fr", "ar"];
    const rtl = ["ar"];

    // English strings come from the HTML itself; strings only used in JS are defined here.
    const english = {
        "status.sending": "Sending your request...",
        "status.success": "Thank you. We will get back to you shortly.",
        "status.error": "Sorry, the request could not be sent. Please try WhatsApp or email.",
        "status.unavailable": "Online requests are not available yet. Please contact us on WhatsApp or by email.",
        "ui.openMenu": "Open menu",
        "ui.closeMenu": "Close menu"
    };

    const textNodes = document.querySelectorAll("[data-i18n]");
    const placeholderNodes = document.querySelectorAll("[data-i18n-placeholder]");

    textNodes.forEach((el) => {
        const key = el.dataset.i18n;
        if (!(key in english)) {
            english[key] = el.textContent.replace(/\s+/g, " ").trim();
        }
    });

    placeholderNodes.forEach((el) => {
        english[el.dataset.i18nPlaceholder] = el.getAttribute("placeholder");
    });

    let currentLang = "en";

    const t = (key) => (translations[currentLang] && translations[currentLang][key]) || english[key] || "";

    const storage = {
        get() {
            try {
                return localStorage.getItem(STORAGE_KEY);
            } catch (error) {
                return null;
            }
        },
        set(value) {
            try {
                localStorage.setItem(STORAGE_KEY, value);
            } catch (error) {
                /* storage unavailable: the choice just won't persist */
            }
        }
    };

    const applyLanguage = (lang) => {
        currentLang = supported.includes(lang) ? lang : "en";

        root.lang = currentLang;
        root.dir = rtl.includes(currentLang) ? "rtl" : "ltr";

        textNodes.forEach((el) => {
            el.textContent = t(el.dataset.i18n);
        });

        placeholderNodes.forEach((el) => {
            el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
        });

        langButtons.forEach((button) => {
            button.setAttribute("aria-pressed", String(button.dataset.lang === currentLang));
        });

        if (navToggle) {
            const isOpen = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-label", t(isOpen ? "ui.closeMenu" : "ui.openMenu"));
        }

        if (bookingForm && bookingForm.elements.language) {
            bookingForm.elements.language.value = currentLang;
        }

        if (formStatus) {
            formStatus.textContent = "";
        }
    };

    const detectLanguage = () => {
        const fromUrl = new URLSearchParams(window.location.search).get("lang");
        if (fromUrl && supported.includes(fromUrl)) {
            return fromUrl;
        }

        const saved = storage.get();
        if (saved && supported.includes(saved)) {
            return saved;
        }

        const browser = (navigator.languages || [navigator.language || "en"])
            .map((code) => String(code).slice(0, 2).toLowerCase())
            .find((code) => supported.includes(code));

        return browser || "en";
    };

    langButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const lang = button.dataset.lang;
            storage.set(lang);
            applyLanguage(lang);
        });
    });

    applyLanguage(detectLanguage());

    /* ------------------------------------------------------------------
     * Footer year
     * ------------------------------------------------------------------ */
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    /* ------------------------------------------------------------------
     * Mobile navigation
     * ------------------------------------------------------------------ */
    if (navToggle && siteMenu) {
        const setMenuState = (isOpen) => {
            navToggle.setAttribute("aria-expanded", String(isOpen));
            navToggle.setAttribute("aria-label", t(isOpen ? "ui.closeMenu" : "ui.openMenu"));
            siteMenu.classList.toggle("open", isOpen);
            body.classList.toggle("nav-open", isOpen);
        };

        navToggle.addEventListener("click", () => {
            const isOpen = navToggle.getAttribute("aria-expanded") === "true";
            setMenuState(!isOpen);
        });

        siteMenu.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                setMenuState(false);
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                setMenuState(false);
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > NAV_BREAKPOINT) {
                setMenuState(false);
            }
        });
    }

    /* ------------------------------------------------------------------
     * Booking form (Formspree)
     * ------------------------------------------------------------------ */
    if (bookingForm) {
        const setStatus = (key) => {
            if (formStatus) {
                formStatus.textContent = t(key);
            }
        };

        bookingForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const action = bookingForm.getAttribute("action") || "";

            if (!action.includes("formspree.io/f/") || action.endsWith("/your-form-id")) {
                setStatus("status.unavailable");
                return;
            }

            setStatus("status.sending");

            try {
                const response = await fetch(action, {
                    method: "POST",
                    body: new FormData(bookingForm),
                    headers: {
                        Accept: "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error("Formspree request failed");
                }

                bookingForm.reset();
                bookingForm.elements.language.value = currentLang;
                setStatus("status.success");
            } catch (error) {
                setStatus("status.error");
            }
        });
    }
})();
