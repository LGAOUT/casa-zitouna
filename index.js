(function () {
    const body = document.body;
    const navToggle = document.querySelector(".nav-toggle");
    const siteMenu = document.getElementById("site-menu");
    const year = document.getElementById("year");
    const bookingForm = document.querySelector(".booking-form");
    const languageButtons = document.querySelectorAll(".lang-btn");
    const supportedLanguages = ["en", "es", "fr", "ar"];

    const translations = {
        en: {
            "brand.subtitle": "Gîte rural · Maison d'hôtes",
            "nav.activities": "Activities",
            "nav.reviews": "Reviews",
            "nav.contact": "Contact",
            "hero.badge": "Near Chefchaouen · Rif Mountains",
            "hero.title": "Explore Blue Alleys, Waterfalls & Mountain Trails",
            "hero.text": "From the iconic blue medina to Talassemtane National Park and the Akchour waterfalls, Casa Zitouna places you at the heart of Northern Morocco's nature and culture.",
            "hero.ctaActivities": "See Activities",
            "hero.ctaBooking": "Book Your Stay",
            "activities.title": "Top Activities Around Chefchaouen",
            "activities.subtitle": "All within easy reach from Casa Zitouna",
            "activity.akchour.tag1": "Hiking",
            "activity.akchour.tag2": "Swimming spots",
            "activity.akchour.tag3": "Nature",
            "activity.akchour.title": "Akchour Waterfalls & God's Bridge",
            "activity.akchour.text": "Legendary turquoise pools, forest trails and a natural rock arch. A must-do day trip for hikers and nature lovers.",
            "activity.akchour.link": "Ask us about transport",
            "activity.talassemtane.tag1": "National Park",
            "activity.talassemtane.tag2": "Cedars & firs",
            "activity.talassemtane.tag3": "Wild vistas",
            "activity.talassemtane.title": "Talassemtane National Park",
            "activity.talassemtane.text": "Explore Rif mountain landscapes, river gorges and villages by foot with routes for all levels.",
            "activity.talassemtane.link": "Trail tips & guides",
            "activity.mosque.tag1": "Sunset",
            "activity.mosque.tag2": "Short hike",
            "activity.mosque.tag3": "City view",
            "activity.mosque.title": "Spanish Mosque & Ras El-Maa",
            "activity.mosque.text": "Stroll by the Ras El-Maa spring, then hike up for the classic sunset panorama over the blue city.",
            "activity.mosque.link": "Best times to go",
            "activity.medina.tag1": "Culture",
            "activity.medina.tag2": "Architecture",
            "activity.medina.tag3": "Photography",
            "activity.medina.title": "Kasbah Museum & Blue Medina",
            "activity.medina.text": "Wander blue-washed alleys, artisan shops and the Kasbah's tranquil gardens and tower.",
            "activity.medina.link": "Guided medina tours",
            "activity.kelaa.tag1": "Full-day hike",
            "activity.kelaa.tag2": "Panoramic views",
            "activity.kelaa.tag3": "Adventure",
            "activity.kelaa.title": "Hike Jebel El-Kelaa",
            "activity.kelaa.text": "Challenge yourself on a rewarding mountain route with sweeping views over Chefchaouen and the Rif.",
            "activity.kelaa.link": "Route advice",
            "activity.food.tag1": "Food tour",
            "activity.food.tag2": "Goat cheese",
            "activity.food.tag3": "Cooking",
            "activity.food.title": "Local Tastes & Workshops",
            "activity.food.text": "Sample Chaouen's famed goat cheese (jben), join a cooking class or visit nearby rural cooperatives.",
            "activity.food.link": "Ask for recommendations",
            "info.goodTitle": "Good to know:",
            "info.goodText": "Start early in summer for hikes, bring water and sun protection. Some trails have streams, so light trekking shoes or sandals that can get wet are helpful.",
            "info.helpTitle": "We can help:",
            "info.helpText": "Casa Zitouna can arrange local guides, taxis/grand taxis, group tours and tailored itineraries on request.",
            "reviews.title": "Guest Reviews",
            "reviews.subtitle": "What travelers say about Casa Zitouna",
            "review.shirley.location": "Ellesmere Port, United Kingdom",
            "review.shirley.text": "Beautiful location and hospitality was amazing, felt totally relaxed and would recommend to anyone who wants a quiet experience, will definitely go again on my next trip to Morocco and recommend to friends, thank you.",
            "review.vincent.location": "Argenton-sur-Creuse, France",
            "review.vincent.text": "We were very warmly welcomed by Soufian, who is very attentive and concerned about your comfort. The meals are delicious and the place is comfortable. Recommended.",
            "review.faical.location": "Miami, Florida",
            "review.faical.text": "I can't say enough good things about this place. The photos don't do it justice. It's very comfy. Soufian's natural hospitality makes things all the way better. He is very kind, helpful and tactful as well. He loves cooking for people and makes delicious dishes. The breakfast was also a real treat. Don't hesitate to book this place. I will certainly come back often.",
            "reviews.tipTitle": "Tip:",
            "reviews.tipText": "Want your review featured? Send us a note with your booking name and travel dates.",
            "contact.title": "Contact & Booking",
            "contact.subtitle": "We reply in English, Español, Français & العربية",
            "contact.address": "Near Chefchaouen, Morocco · Rif Mountains",
            "contact.businessType": "Gîte rural · Maison d'hôtes",
            "form.title": "Request your stay",
            "form.name": "Name",
            "form.namePlaceholder": "Your name",
            "form.email": "Email",
            "form.emailPlaceholder": "you@example.com",
            "form.message": "Message",
            "form.messagePlaceholder": "Dates, number of guests, questions...",
            "form.submit": "Send request",
            "form.success": "Thank you! We will get back to you shortly.",
            "footer.prefix": "©",
            "footer.text": "Casa Zitouna. All rights reserved."
        },
        es: {
            "brand.subtitle": "Gîte rural · Casa de huéspedes",
            "nav.activities": "Actividades",
            "nav.reviews": "Reseñas",
            "nav.contact": "Contacto",
            "hero.badge": "Cerca de Chefchaouen · Montañas del Rif",
            "hero.title": "Explora callejones azules, cascadas y senderos de montaña",
            "hero.text": "Desde la icónica medina azul hasta el Parque Nacional Talassemtane y las cascadas de Akchour, Casa Zitouna te sitúa en el corazón de la naturaleza y la cultura del norte de Marruecos.",
            "hero.ctaActivities": "Ver actividades",
            "hero.ctaBooking": "Reservar estancia",
            "activities.title": "Mejores actividades cerca de Chefchaouen",
            "activities.subtitle": "Todo a poca distancia de Casa Zitouna",
            "activity.akchour.tag1": "Senderismo",
            "activity.akchour.tag2": "Zonas de baño",
            "activity.akchour.tag3": "Naturaleza",
            "activity.akchour.title": "Cascadas de Akchour y Puente de Dios",
            "activity.akchour.text": "Piscinas turquesas, senderos forestales y un arco natural de roca. Una excursión imprescindible para amantes del senderismo y la naturaleza.",
            "activity.akchour.link": "Pregúntanos por el transporte",
            "activity.talassemtane.tag1": "Parque nacional",
            "activity.talassemtane.tag2": "Cedros y abetos",
            "activity.talassemtane.tag3": "Vistas salvajes",
            "activity.talassemtane.title": "Parque Nacional Talassemtane",
            "activity.talassemtane.text": "Descubre paisajes del Rif, gargantas de río y aldeas a pie con rutas para todos los niveles.",
            "activity.talassemtane.link": "Consejos y guías de rutas",
            "activity.mosque.tag1": "Atardecer",
            "activity.mosque.tag2": "Caminata corta",
            "activity.mosque.tag3": "Vista de la ciudad",
            "activity.mosque.title": "Mezquita Española y Ras El-Maa",
            "activity.mosque.text": "Pasea por el manantial de Ras El-Maa y sube para disfrutar del clásico panorama al atardecer sobre la ciudad azul.",
            "activity.mosque.link": "Mejores horas para ir",
            "activity.medina.tag1": "Cultura",
            "activity.medina.tag2": "Arquitectura",
            "activity.medina.tag3": "Fotografía",
            "activity.medina.title": "Museo Kasbah y Medina Azul",
            "activity.medina.text": "Recorre callejones azules, tiendas de artesanía y los tranquilos jardines y la torre de la Kasbah.",
            "activity.medina.link": "Tours guiados por la medina",
            "activity.kelaa.tag1": "Ruta de día completo",
            "activity.kelaa.tag2": "Vistas panorámicas",
            "activity.kelaa.tag3": "Aventura",
            "activity.kelaa.title": "Subida al Jebel El-Kelaa",
            "activity.kelaa.text": "Atrévete con una ruta de montaña gratificante con amplias vistas de Chefchaouen y el Rif.",
            "activity.kelaa.link": "Consejos de ruta",
            "activity.food.tag1": "Ruta gastronómica",
            "activity.food.tag2": "Queso de cabra",
            "activity.food.tag3": "Cocina",
            "activity.food.title": "Sabores locales y talleres",
            "activity.food.text": "Prueba el famoso queso de cabra de Chaouen (jben), únete a una clase de cocina o visita cooperativas rurales cercanas.",
            "activity.food.link": "Pide recomendaciones",
            "info.goodTitle": "Conviene saber:",
            "info.goodText": "En verano, empieza las caminatas temprano, lleva agua y protección solar. Algunos senderos tienen arroyos, por lo que ayudan unas zapatillas o sandalias de trekking que puedan mojarse.",
            "info.helpTitle": "Podemos ayudar:",
            "info.helpText": "Casa Zitouna puede organizar guías locales, taxis/grand taxis, excursiones en grupo e itinerarios a medida bajo petición.",
            "reviews.title": "Reseñas de huéspedes",
            "reviews.subtitle": "Lo que dicen los viajeros sobre Casa Zitouna",
            "review.shirley.location": "Ellesmere Port, Reino Unido",
            "review.shirley.text": "Ubicación preciosa y hospitalidad increíble. Me sentí totalmente relajada y lo recomendaría a cualquiera que busque una experiencia tranquila. Sin duda volveré en mi próximo viaje a Marruecos y lo recomendaré a mis amigos. Gracias.",
            "review.vincent.location": "Argenton-sur-Creuse, Francia",
            "review.vincent.text": "Soufian nos recibió muy bien; es muy atento y se preocupa por tu comodidad. Las comidas son deliciosas y el lugar es cómodo. Recomendado.",
            "review.faical.location": "Miami, Florida",
            "review.faical.text": "No puedo decir suficientes cosas buenas de este lugar. Las fotos no le hacen justicia. Es muy cómodo. La hospitalidad natural de Soufian lo hace todo mejor. Es muy amable, servicial y atento. Le encanta cocinar para la gente y prepara platos deliciosos. El desayuno también fue un verdadero placer. No dudes en reservar este lugar. Sin duda volveré.",
            "reviews.tipTitle": "Consejo:",
            "reviews.tipText": "¿Quieres que publiquemos tu reseña? Envíanos una nota con tu nombre de reserva y fechas de viaje.",
            "contact.title": "Contacto y reservas",
            "contact.subtitle": "Respondemos en English, Español, Français y العربية",
            "contact.address": "Cerca de Chefchaouen, Marruecos · Montañas del Rif",
            "contact.businessType": "Gîte rural · Casa de huéspedes",
            "form.title": "Solicita tu estancia",
            "form.name": "Nombre",
            "form.namePlaceholder": "Tu nombre",
            "form.email": "Correo electrónico",
            "form.emailPlaceholder": "tu@ejemplo.com",
            "form.message": "Mensaje",
            "form.messagePlaceholder": "Fechas, número de huéspedes, preguntas...",
            "form.submit": "Enviar solicitud",
            "form.success": "¡Gracias! Te responderemos pronto.",
            "footer.prefix": "©",
            "footer.text": "Casa Zitouna. Todos los derechos reservados."
        },
        fr: {
            "brand.subtitle": "Gîte rural · Maison d'hôtes",
            "nav.activities": "Activités",
            "nav.reviews": "Avis",
            "nav.contact": "Contact",
            "hero.badge": "Près de Chefchaouen · Montagnes du Rif",
            "hero.title": "Explorez les ruelles bleues, les cascades et les sentiers de montagne",
            "hero.text": "De l'emblématique médina bleue au parc national de Talassemtane et aux cascades d'Akchour, Casa Zitouna vous place au cœur de la nature et de la culture du nord du Maroc.",
            "hero.ctaActivities": "Voir les activités",
            "hero.ctaBooking": "Réserver votre séjour",
            "activities.title": "Les meilleures activités autour de Chefchaouen",
            "activities.subtitle": "Tout est facilement accessible depuis Casa Zitouna",
            "activity.akchour.tag1": "Randonnée",
            "activity.akchour.tag2": "Coins baignade",
            "activity.akchour.tag3": "Nature",
            "activity.akchour.title": "Cascades d'Akchour et Pont de Dieu",
            "activity.akchour.text": "Bassins turquoise légendaires, sentiers forestiers et arche naturelle de roche. Une excursion incontournable pour les amateurs de randonnée et de nature.",
            "activity.akchour.link": "Demandez-nous le transport",
            "activity.talassemtane.tag1": "Parc national",
            "activity.talassemtane.tag2": "Cèdres et sapins",
            "activity.talassemtane.tag3": "Vues sauvages",
            "activity.talassemtane.title": "Parc national de Talassemtane",
            "activity.talassemtane.text": "Explorez les paysages du Rif, les gorges de rivière et les villages à pied, avec des itinéraires pour tous les niveaux.",
            "activity.talassemtane.link": "Conseils et guides de randonnée",
            "activity.mosque.tag1": "Coucher de soleil",
            "activity.mosque.tag2": "Petite marche",
            "activity.mosque.tag3": "Vue sur la ville",
            "activity.mosque.title": "Mosquée espagnole et Ras El-Maa",
            "activity.mosque.text": "Promenez-vous près de la source Ras El-Maa, puis montez pour admirer le panorama classique au coucher du soleil sur la ville bleue.",
            "activity.mosque.link": "Meilleurs moments pour y aller",
            "activity.medina.tag1": "Culture",
            "activity.medina.tag2": "Architecture",
            "activity.medina.tag3": "Photographie",
            "activity.medina.title": "Musée de la Kasbah et médina bleue",
            "activity.medina.text": "Flânez dans les ruelles bleues, les boutiques d'artisans et les jardins paisibles de la Kasbah et sa tour.",
            "activity.medina.link": "Visites guidées de la médina",
            "activity.kelaa.tag1": "Randonnée journée",
            "activity.kelaa.tag2": "Vues panoramiques",
            "activity.kelaa.tag3": "Aventure",
            "activity.kelaa.title": "Randonnée au Jebel El-Kelaa",
            "activity.kelaa.text": "Relevez le défi d'un itinéraire de montagne gratifiant avec de vastes vues sur Chefchaouen et le Rif.",
            "activity.kelaa.link": "Conseils d'itinéraire",
            "activity.food.tag1": "Tour gourmand",
            "activity.food.tag2": "Fromage de chèvre",
            "activity.food.tag3": "Cuisine",
            "activity.food.title": "Saveurs locales et ateliers",
            "activity.food.text": "Goûtez le célèbre fromage de chèvre de Chaouen (jben), participez à un cours de cuisine ou visitez des coopératives rurales voisines.",
            "activity.food.link": "Demandez des recommandations",
            "info.goodTitle": "Bon à savoir :",
            "info.goodText": "En été, commencez les randonnées tôt, emportez de l'eau et une protection solaire. Certains sentiers traversent des ruisseaux ; des chaussures ou sandales de marche pouvant être mouillées sont utiles.",
            "info.helpTitle": "Nous pouvons aider :",
            "info.helpText": "Casa Zitouna peut organiser des guides locaux, taxis/grands taxis, excursions en groupe et itinéraires personnalisés sur demande.",
            "reviews.title": "Avis des voyageurs",
            "reviews.subtitle": "Ce que les voyageurs disent de Casa Zitouna",
            "review.shirley.location": "Ellesmere Port, Royaume-Uni",
            "review.shirley.text": "Très bel emplacement et hospitalité incroyable. Je me suis sentie totalement détendue et je recommanderais à toute personne qui souhaite une expérience calme. Je reviendrai certainement lors de mon prochain voyage au Maroc et je recommanderai à mes amis, merci.",
            "review.vincent.location": "Argenton-sur-Creuse, France",
            "review.vincent.text": "Nous sommes très bien accueillis par Soufian, qui est très prévenant et soucieux de votre confort. Les repas sont délicieux et l'endroit confortable. À recommander.",
            "review.faical.location": "Miami, Floride",
            "review.faical.text": "Je ne peux pas dire assez de bien de cet endroit. Les photos ne lui rendent pas justice. C'est très confortable. L'hospitalité naturelle de Soufian rend tout encore meilleur. Il est très gentil, serviable et attentionné. Il aime cuisiner pour les gens et prépare des plats délicieux. Le petit-déjeuner était aussi un vrai plaisir. N'hésitez pas à réserver cet endroit. Je reviendrai certainement.",
            "reviews.tipTitle": "Astuce :",
            "reviews.tipText": "Vous souhaitez voir votre avis publié ? Envoyez-nous un message avec votre nom de réservation et vos dates de voyage.",
            "contact.title": "Contact et réservation",
            "contact.subtitle": "Nous répondons en English, Español, Français et العربية",
            "contact.address": "Près de Chefchaouen, Maroc · Montagnes du Rif",
            "contact.businessType": "Gîte rural · Maison d'hôtes",
            "form.title": "Demander votre séjour",
            "form.name": "Nom",
            "form.namePlaceholder": "Votre nom",
            "form.email": "E-mail",
            "form.emailPlaceholder": "vous@exemple.com",
            "form.message": "Message",
            "form.messagePlaceholder": "Dates, nombre de voyageurs, questions...",
            "form.submit": "Envoyer la demande",
            "form.success": "Merci ! Nous vous répondrons bientôt.",
            "footer.prefix": "©",
            "footer.text": "Casa Zitouna. Tous droits réservés."
        },
        ar: {
            "brand.subtitle": "نزل ريفي · دار ضيافة",
            "nav.activities": "الأنشطة",
            "nav.reviews": "آراء الضيوف",
            "nav.contact": "اتصل بنا",
            "hero.badge": "قرب شفشاون · جبال الريف",
            "hero.title": "اكتشف الأزقة الزرقاء والشلالات ومسارات الجبال",
            "hero.text": "من المدينة الزرقاء الشهيرة إلى منتزه تلاسمطان الوطني وشلالات أقشور، تضعك كازا زيتونة في قلب طبيعة وثقافة شمال المغرب.",
            "hero.ctaActivities": "شاهد الأنشطة",
            "hero.ctaBooking": "احجز إقامتك",
            "activities.title": "أفضل الأنشطة حول شفشاون",
            "activities.subtitle": "كلها قريبة وسهلة الوصول من كازا زيتونة",
            "activity.akchour.tag1": "المشي الجبلي",
            "activity.akchour.tag2": "أماكن للسباحة",
            "activity.akchour.tag3": "الطبيعة",
            "activity.akchour.title": "شلالات أقشور وقنطرة الله",
            "activity.akchour.text": "برك فيروزية شهيرة ومسارات وسط الغابة وقوس صخري طبيعي. رحلة يومية رائعة لعشاق المشي والطبيعة.",
            "activity.akchour.link": "اسألنا عن النقل",
            "activity.talassemtane.tag1": "منتزه وطني",
            "activity.talassemtane.tag2": "أرز وشوح",
            "activity.talassemtane.tag3": "مناظر برية",
            "activity.talassemtane.title": "منتزه تلاسمطان الوطني",
            "activity.talassemtane.text": "استكشف مناظر جبال الريف ووديان الأنهار والقرى سيرًا على الأقدام عبر مسارات تناسب جميع المستويات.",
            "activity.talassemtane.link": "نصائح ومرشدون للمسارات",
            "activity.mosque.tag1": "غروب الشمس",
            "activity.mosque.tag2": "مشي قصير",
            "activity.mosque.tag3": "إطلالة على المدينة",
            "activity.mosque.title": "المسجد الإسباني ورأس الماء",
            "activity.mosque.text": "تمشَّ قرب منبع رأس الماء، ثم اصعد لمشاهدة الإطلالة الكلاسيكية عند الغروب فوق المدينة الزرقاء.",
            "activity.mosque.link": "أفضل أوقات الزيارة",
            "activity.medina.tag1": "ثقافة",
            "activity.medina.tag2": "عمارة",
            "activity.medina.tag3": "تصوير",
            "activity.medina.title": "متحف القصبة والمدينة الزرقاء",
            "activity.medina.text": "تجوّل بين الأزقة الزرقاء ومحلات الحرفيين وحدائق القصبة الهادئة وبرجها.",
            "activity.medina.link": "جولات إرشادية في المدينة",
            "activity.kelaa.tag1": "مشي ليوم كامل",
            "activity.kelaa.tag2": "إطلالات بانورامية",
            "activity.kelaa.tag3": "مغامرة",
            "activity.kelaa.title": "تسلق جبل القلعة",
            "activity.kelaa.text": "خض تجربة مسار جبلي ممتع مع إطلالات واسعة على شفشاون وجبال الريف.",
            "activity.kelaa.link": "نصائح للمسار",
            "activity.food.tag1": "جولة طعام",
            "activity.food.tag2": "جبن الماعز",
            "activity.food.tag3": "طبخ",
            "activity.food.title": "نكهات محلية وورشات",
            "activity.food.text": "تذوق جبن شفشاون الشهير (جبن)، أو شارك في درس طبخ، أو زر تعاونيات ريفية قريبة.",
            "activity.food.link": "اطلب توصيات",
            "info.goodTitle": "معلومة مفيدة:",
            "info.goodText": "ابدأ رحلات المشي مبكرًا في الصيف، وخذ معك الماء وواقي الشمس. بعض المسارات فيها جداول ماء، لذلك تساعد أحذية أو صنادل مشي يمكن أن تبتل.",
            "info.helpTitle": "يمكننا المساعدة:",
            "info.helpText": "يمكن لكازا زيتونة ترتيب مرشدين محليين، وسيارات أجرة، وجولات جماعية، وبرامج مخصصة عند الطلب.",
            "reviews.title": "آراء الضيوف",
            "reviews.subtitle": "ماذا يقول المسافرون عن كازا زيتونة",
            "review.shirley.location": "إلزمير بورت، المملكة المتحدة",
            "review.shirley.text": "الموقع جميل والضيافة رائعة. شعرت براحة تامة وأنصح به لكل من يبحث عن تجربة هادئة. سأعود بالتأكيد في رحلتي القادمة إلى المغرب وسأوصي به لأصدقائي. شكرًا لكم.",
            "review.vincent.location": "أرجنتون سور كروز، فرنسا",
            "review.vincent.text": "استقبلنا سفيان بحرارة كبيرة، وكان منتبهًا جدًا وحرص على راحتنا. الوجبات لذيذة والمكان مريح. أنصح به.",
            "review.faical.location": "ميامي، فلوريدا",
            "review.faical.text": "لا أستطيع أن أقول ما يكفي من الأشياء الجميلة عن هذا المكان. الصور لا تنصفه. إنه مريح جدًا، وضيافة سفيان الطبيعية تجعل التجربة أفضل بكثير. هو لطيف ومتعاون ولبق، ويحب الطبخ للناس ويعد أطباقًا لذيذة. كان الإفطار أيضًا ممتعًا جدًا. لا تتردد في حجز هذا المكان. سأعود بالتأكيد.",
            "reviews.tipTitle": "نصيحة:",
            "reviews.tipText": "هل تريد أن نعرض رأيك؟ أرسل لنا رسالة باسم الحجز وتواريخ السفر.",
            "contact.title": "الاتصال والحجز",
            "contact.subtitle": "نرد بالإنجليزية والإسبانية والفرنسية والعربية",
            "contact.address": "قرب شفشاون، المغرب · جبال الريف",
            "contact.businessType": "نزل ريفي · دار ضيافة",
            "form.title": "اطلب إقامتك",
            "form.name": "الاسم",
            "form.namePlaceholder": "اسمك",
            "form.email": "البريد الإلكتروني",
            "form.emailPlaceholder": "you@example.com",
            "form.message": "الرسالة",
            "form.messagePlaceholder": "التواريخ، عدد الضيوف، الأسئلة...",
            "form.submit": "إرسال الطلب",
            "form.success": "شكرًا لك! سنرد عليك قريبًا.",
            "footer.prefix": "©",
            "footer.text": "كازا زيتونة. جميع الحقوق محفوظة."
        }
    };

    let currentLanguage = "en";

    const getTranslation = (lang, key) => {
        return translations[lang]?.[key] || translations.en[key] || "";
    };

    const setLanguage = (lang) => {
        const nextLanguage = supportedLanguages.includes(lang) ? lang : "en";
        currentLanguage = nextLanguage;

        document.querySelectorAll("[data-i18n]").forEach((element) => {
            const key = element.dataset.i18n;
            element.textContent = getTranslation(nextLanguage, key);
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
            const key = element.dataset.i18nPlaceholder;
            element.setAttribute("placeholder", getTranslation(nextLanguage, key));
        });

        document.documentElement.lang = nextLanguage;
        document.documentElement.dir = nextLanguage === "ar" ? "rtl" : "ltr";

        languageButtons.forEach((button) => {
            button.classList.toggle("active", button.dataset.lang === nextLanguage);
            button.setAttribute("aria-pressed", String(button.dataset.lang === nextLanguage));
        });

        try {
            localStorage.setItem("siteLanguage", nextLanguage);
        } catch (error) {
            // Language persistence is optional if storage is unavailable.
        }
    };

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    if (navToggle && siteMenu) {
        const setMenuState = (isOpen) => {
            navToggle.setAttribute("aria-expanded", String(isOpen));
            navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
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
            if (window.innerWidth > 760) {
                setMenuState(false);
            }
        });
    }

    languageButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.lang);
        });
    });

    if (bookingForm) {
        bookingForm.addEventListener("submit", (event) => {
            event.preventDefault();
            alert(getTranslation(currentLanguage, "form.success"));
        });
    }

    let savedLanguage = "en";

    try {
        savedLanguage = localStorage.getItem("siteLanguage") || "en";
    } catch (error) {
        savedLanguage = "en";
    }

    setLanguage(savedLanguage);
})();
