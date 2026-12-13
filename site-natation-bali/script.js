/* ==========================================================================
   CONFIGURATION
   ========================================================================== */

// WhatsApp number of the coach: international format, no "+", no spaces.
const WHATSAPP_NUMBER = "6281234567890";

// Prices are entered in IDR (base currency). RATES = IDR per 1 unit of currency.
// These are APPROXIMATE values: update them before going live.
const RATES = { IDR: 1, EUR: 18000, USD: 16500, GBP: 21000, AUD: 10800, SGD: 12300 };

const LANGS = { en: "English", fr: "Français", de: "Deutsch", es: "Español", id: "Bahasa Indonesia" };
const LOCALES = { en: "en-US", fr: "fr-FR", de: "de-DE", es: "es-ES", id: "id-ID" };
const CURRENCIES = {
  IDR: "Indonesian Rupiah (IDR)",
  EUR: "Euro (EUR)",
  USD: "US Dollar (USD)",
  GBP: "British Pound (GBP)",
  AUD: "Australian Dollar (AUD)",
  SGD: "Singapore Dollar (SGD)",
};

const STORE_KEY = "bali-site-prefs";

/* ==========================================================================
   TRANSLATIONS
   ========================================================================== */
const I18N = {
  en: {
    title: "Private Swimming & Stretching at Home in Bali",
    meta_desc: "Private swimming lessons and stretching sessions at your villa or hotel in Bali, with a former member of the Indonesian national water polo team.",
    gate_eyebrow: "Welcome", gate_title: "Choose your language and currency",
    gate_lead: "Browse in your language, with prices in your currency.",
    gate_lang: "Language", gate_cur: "Currency", gate_enter: "Continue",
    nav_swim: "Swimming", nav_stretch: "Stretching", nav_coach: "The coach", nav_prices: "Prices", nav_book: "Book",
    cta_book: "Book a session", cta_prices: "View prices",
    hero_eyebrow: "Private swimming & stretching · Bali",
    hero_title_a: "Learn to swim.", hero_title_b: "Move with ease.",
    hero_lead: "Private swimming lessons for children and adults, from first strokes to performance, plus stretching for athletes and for anyone who wants to move better. Your coach comes to your villa or hotel, every day of the week.",
    trust1_t: "At home", trust1_d: "In your villa or hotel",
    trust2_t: "7 days a week", trust2_d: "Flexible scheduling",
    trust3_t: "Tailored", trust3_d: "For every level",
    swim_eyebrow: "Swimming", swim_title: "Lessons for every age and level",
    swim_lead: "Every lesson is adapted to age, comfort in the water and your goal: learn to swim, swim better, or swim further.",
    swim1_t: "Kids' swimming", swim1_d: "Gentle, playful progress: water confidence, floating, breathing, then basic strokes.", swim1_l1: "From age 4", swim1_l2: "Private or duo sessions at home", swim1_l3: "Progress shared with parents",
    swim2_t: "Adult beginners", swim2_d: "Can't swim yet, afraid of water, or returning after years? We start gently, at your pace.", swim2_l1: "Complete beginners and returners", swim2_l2: "Working through water anxiety", swim2_l3: "Learning the basic strokes",
    swim3_t: "Technique & performance", swim3_d: "Already swimming? We refine technique, endurance and speed with a precise analysis of your stroke.", swim3_l1: "Personalised technique correction", swim3_l2: "Endurance and speed work", swim3_l3: "Preparation for a specific goal",
    stretch_eyebrow: "Stretching", stretch_title: "Flexibility, recovery and prevention",
    stretch_lead: "At-home sessions for athletes of every level, and for anyone who wants to regain mobility without forcing it.",
    st1_t: "Sports stretching", st1_d: "Targeted stretching to gain mobility, speed up recovery and reduce injury risk.", st1_l1: "Amateur and competitive athletes", st1_l2: "Focus on the muscles you train", st1_l3: "Recovery advice",
    st2_t: "Wellbeing stretching", st2_d: "A soft session to release tension, gain flexibility and feel better in your body.", st2_l1: "No experience needed", st2_l2: "Slow, accessible pace", st2_l3: "The perfect complement to swimming",
    coach_eyebrow: "The coach", coach_title: "Elite water experience, brought to your home",
    coach_p1: "A former member of the Indonesian national water polo team, your coach knows the water like few people do. She shares that experience with every student, from the first movements to advanced performance.",
    coach_p2: "She travels to you, to your villa or hotel, so you learn in a place that feels familiar.",
    coach_c1: "<strong>Former player</strong> of the Indonesian national water polo team",
    coach_c2: "<strong>Qualified</strong> — <em>diploma title to be confirmed</em>",
    coach_c3: "<strong>Specialist</strong> in swimming and stretching instruction",
    coach_photo: "Coach photo coming soon",
    prices_eyebrow: "Prices", prices_title: "Simple, transparent packages",
    prices_lead: "Prices are set in Indonesian rupiah and shown in your currency. Travel to your home is included (areas to be confirmed).",
    p1_name: "Single session", p1_desc: "One private session at your home, to start or keep progressing.", p1_unit: "per 60-minute session", p1_f1: "Swimming or stretching at home", p1_f2: "Coach travel included", p1_f3: "Plan tailored to your goal",
    p2_name: "Pack of 5", p2_desc: "Five sessions over a few weeks, for real progress.", p2_unit: "per pack, about {each} per session", p2_f1: "5 at-home sessions, swimming or stretching", p2_f2: "Progress review at the end of the pack", p2_f3: "Valid for 3 months", p2_badge: "Best value",
    p3_name: "Duo", p3_desc: "One session for two people: a couple, friends, or a parent and child.", p3_unit: "per session for two, about {each} per person", p3_f1: "Two people, same time slot", p3_f2: "Swimming or stretching", p3_f3: "Coach travel included",
    prices_book: "Book this", pool_note: "Swimming requires access to a pool (villa or hotel). Stretching only needs a quiet space.", rates_note: "Exchange rates are approximate and for information only.",
    how_eyebrow: "How it works", how_title: "From message to first session in three steps",
    how1_t: "Message us on WhatsApp", how1_d: "Tell us what you want to achieve. We reply personally, usually the same day.",
    how2_t: "Choose your package", how2_d: "We talk about your needs and I recommend the best fit. No commitment.",
    how3_t: "Start at home", how3_d: "You receive the payment details, and we agree on days and times together.",
    book_eyebrow: "Booking", book_title: "Request your session",
    book_lead: "Tell us what you are looking for. Your request opens directly in WhatsApp, and the coach agrees days and times with you.",
    f_name: "Full name", f_formula: "Package", f_type: "Type of session", f_level: "Swimming level", f_date: "Preferred start date", f_date_opt: "(optional)", f_place: "Address or area in Bali", f_place_ph: "Villa or hotel, neighbourhood…", f_notes: "Notes (child's age, goal, question…)", f_submit: "Send my request on WhatsApp", f_note: "Your request is not final: the coach confirms days and times with you on WhatsApp.",
    choose: "Choose…", o_single: "Single session", o_pack: "Pack of 5", o_duo: "Duo", o_unsure: "Not sure yet",
    t_kids: "Kids' swimming", t_adult: "Adult swimming (beginners)", t_perf: "Technique & performance", t_sport: "Sports stretching", t_well: "Wellbeing stretching",
    l_none: "Not applicable / not sure", l_0: "I can't swim yet", l_1: "I swim a few metres", l_2: "I swim well (crawl, back)", l_3: "I swim very well (advanced)",
    faq_eyebrow: "FAQ", faq_title: "Before you book",
    q1: "My child can't swim yet. Is that OK?", a1: "Yes. First lessons focus on water confidence and comfort, with no pressure. Tell us the age and level in the form.",
    q2: "I've never exercised. Can I do stretching?", a2: "Yes. Wellbeing stretching suits every level. Movements adapt to your flexibility and fitness.",
    q3: "Do I need a pool?", a3: "For swimming, yes: sessions take place in an accessible pool (villa or hotel). For stretching, a quiet space is enough.",
    q4: "What days and times?", a4: "The coach is available every day of the week. You share your availability, and we agree on days and times on WhatsApp.",
    q5: "How do I pay?", a5: "Payment is taken once the session is confirmed. Exact methods (cash, bank transfer or payment link) are shared on WhatsApp.",
    q6: "Can I cancel or move a session?", a6: "Yes. Let us know at least 24 hours ahead and we will move it at no cost.",
    final_title: "Ready to dive in?", final_lead: "Send your request, and the coach replies on WhatsApp.", final_btn: "Message us on WhatsApp",
    footer_tag: "Private swimming & stretching at home in Bali", footer_top: "Back to top ↑",
    msg_general: "Hello, I'd like information about your at-home swimming and stretching sessions in Bali.",
    msg_float: "Hello, I have a question about your at-home sessions in Bali.",
    msg_intro: "Hello, I'd like to request a session at home.",
    m_name: "Name", m_formula: "Package", m_type: "Type of session", m_level: "Swimming level", m_date: "Preferred start date", m_place: "Address / area in Bali", m_notes: "Notes", m_tbd: "to be agreed", m_none: "not specified",
  },

  fr: {
    title: "Natation et stretching à domicile à Bali",
    meta_desc: "Cours de natation privés et séances de stretching chez vous, à Bali, avec une ancienne joueuse de l'équipe nationale indonésienne de water-polo.",
    gate_eyebrow: "Bienvenue", gate_title: "Choisissez votre langue et votre devise",
    gate_lead: "Naviguez dans votre langue, avec les prix dans votre devise.",
    gate_lang: "Langue", gate_cur: "Devise", gate_enter: "Continuer",
    nav_swim: "Natation", nav_stretch: "Stretching", nav_coach: "La coach", nav_prices: "Tarifs", nav_book: "Réserver",
    cta_book: "Réserver une séance", cta_prices: "Voir les tarifs",
    hero_eyebrow: "Natation & stretching privés · Bali",
    hero_title_a: "Apprenez à nager.", hero_title_b: "Bougez en toute aisance.",
    hero_lead: "Cours de natation privés pour enfants et adultes, des premiers mouvements au perfectionnement, et séances de stretching pour sportifs et pour toute personne qui veut mieux bouger. La coach se déplace dans votre villa ou votre hôtel, tous les jours de la semaine.",
    trust1_t: "À domicile", trust1_d: "Dans votre villa ou hôtel",
    trust2_t: "7 jours sur 7", trust2_d: "Planning souple",
    trust3_t: "Sur mesure", trust3_d: "Pour tous les niveaux",
    swim_eyebrow: "Natation", swim_title: "Des cours pour tous les âges et tous les niveaux",
    swim_lead: "Chaque cours est adapté à l'âge, à l'aisance dans l'eau et à votre objectif : savoir nager, nager mieux ou nager plus loin.",
    swim1_t: "Natation enfants", swim1_d: "Une progression douce et ludique : confiance dans l'eau, flottaison, respiration, puis nages de base.", swim1_l1: "Dès 4 ans", swim1_l2: "Cours particulier ou en duo, à domicile", swim1_l3: "Progrès partagés avec les parents",
    swim2_t: "Adultes débutants", swim2_d: "Vous ne savez pas nager, vous avez peur de l'eau ou vous reprenez après des années ? On commence doucement, à votre rythme.", swim2_l1: "Débutants complets et personnes qui reprennent", swim2_l2: "Travail sur l'appréhension de l'eau", swim2_l3: "Apprentissage des nages de base",
    swim3_t: "Technique & performance", swim3_d: "Vous nagez déjà ? On affine la technique, l'endurance et la vitesse, avec une analyse précise de votre geste.", swim3_l1: "Correction technique personnalisée", swim3_l2: "Travail d'endurance et de vitesse", swim3_l3: "Préparation d'un objectif précis",
    stretch_eyebrow: "Stretching", stretch_title: "Souplesse, récupération et prévention",
    stretch_lead: "Séances à domicile pour sportifs de tous niveaux, et pour toute personne qui veut retrouver de la mobilité sans forcer.",
    st1_t: "Stretching sportif", st1_d: "Étirements ciblés pour gagner en mobilité, accélérer la récupération et limiter les blessures.", st1_l1: "Sportifs amateurs et confirmés", st1_l2: "Travail sur les muscles sollicités", st1_l3: "Conseils de récupération",
    st2_t: "Stretching bien-être", st2_d: "Une séance douce pour relâcher les tensions, gagner en souplesse et mieux se sentir dans son corps.", st2_l1: "Aucune expérience requise", st2_l2: "Rythme doux et accessible", st2_l3: "Un complément idéal à la natation",
    coach_eyebrow: "La coach", coach_title: "L'expérience de l'eau au plus haut niveau, chez vous",
    coach_p1: "Ancienne joueuse de l'équipe nationale indonésienne de water-polo, la coach connaît l'eau comme peu de gens. Elle transmet cette expérience à chaque élève, des premiers mouvements au perfectionnement.",
    coach_p2: "Elle se déplace jusqu'à vous, dans votre villa ou votre hôtel, pour apprendre dans un cadre familier.",
    coach_c1: "<strong>Ancienne joueuse</strong> de l'équipe nationale indonésienne de water-polo",
    coach_c2: "<strong>Diplômée</strong> — <em>intitulé du diplôme à confirmer</em>",
    coach_c3: "<strong>Spécialiste</strong> de la natation et du stretching",
    coach_photo: "Photo de la coach à venir",
    prices_eyebrow: "Tarifs", prices_title: "Des formules simples et transparentes",
    prices_lead: "Les tarifs sont établis en roupies indonésiennes et affichés dans votre devise. Le déplacement à domicile est inclus (zones à confirmer).",
    p1_name: "Séance à l'unité", p1_desc: "Une séance privée chez vous, pour commencer ou progresser.", p1_unit: "par séance de 60 min", p1_f1: "Natation ou stretching à domicile", p1_f2: "Déplacement de la coach inclus", p1_f3: "Plan adapté à votre objectif",
    p2_name: "Pack de 5 séances", p2_desc: "Cinq séances sur quelques semaines, pour une vraie progression.", p2_unit: "le pack, soit environ {each} la séance", p2_f1: "5 séances à domicile, natation ou stretching", p2_f2: "Bilan de progression en fin de pack", p2_f3: "Valable 3 mois", p2_badge: "Le plus avantageux",
    p3_name: "Duo", p3_desc: "Une séance pour deux : un couple, des amis, ou un parent et un enfant.", p3_unit: "la séance à deux, soit environ {each} par personne", p3_f1: "Deux personnes, même créneau", p3_f2: "Natation ou stretching", p3_f3: "Déplacement de la coach inclus",
    prices_book: "Réserver", pool_note: "La natation nécessite l'accès à une piscine (villa ou hôtel). Le stretching ne demande qu'un espace calme.", rates_note: "Taux de change indicatifs, à titre informatif.",
    how_eyebrow: "Comment ça marche", how_title: "Du message à la première séance, en trois étapes",
    how1_t: "Écrivez-nous sur WhatsApp", how1_d: "Dites-nous ce que vous voulez accomplir. Nous répondons personnellement, en général dans la journée.",
    how2_t: "Choisissez votre formule", how2_d: "Nous parlons de vos besoins et je vous conseille la formule la plus adaptée. Sans engagement.",
    how3_t: "Commencez chez vous", how3_d: "Vous recevez les modalités de paiement, et nous convenons ensemble des jours et horaires.",
    book_eyebrow: "Réservation", book_title: "Demandez votre séance",
    book_lead: "Indiquez ce que vous recherchez. Votre demande s'ouvre directement sur WhatsApp, et la coach convient avec vous des jours et horaires.",
    f_name: "Prénom et nom", f_formula: "Formule", f_type: "Type de séance", f_level: "Niveau en natation", f_date: "Date de début souhaitée", f_date_opt: "(facultatif)", f_place: "Adresse ou zone à Bali", f_place_ph: "Villa ou hôtel, quartier…", f_notes: "Précisions (âge de l'enfant, objectif, question…)", f_submit: "Envoyer ma demande sur WhatsApp", f_note: "Votre demande n'est pas définitive : la coach confirme avec vous les jours et horaires sur WhatsApp.",
    choose: "Choisir…", o_single: "Séance à l'unité", o_pack: "Pack de 5 séances", o_duo: "Duo", o_unsure: "Je ne sais pas encore",
    t_kids: "Natation enfants", t_adult: "Natation adultes (débutants)", t_perf: "Technique & performance", t_sport: "Stretching sportif", t_well: "Stretching bien-être",
    l_none: "Non concerné / je ne sais pas", l_0: "Je ne sais pas nager", l_1: "Je nage quelques mètres", l_2: "Je nage bien (crawl, dos)", l_3: "Je nage très bien (perfectionnement)",
    faq_eyebrow: "Questions fréquentes", faq_title: "Avant de réserver",
    q1: "Mon enfant ne sait pas encore nager, est-ce possible ?", a1: "Oui. Les premiers cours travaillent la confiance et le confort dans l'eau, sans pression. Précisez l'âge et le niveau dans le formulaire.",
    q2: "Je n'ai jamais fait de sport, puis-je faire du stretching ?", a2: "Oui. Le stretching bien-être convient à tous les niveaux. Les mouvements s'adaptent à votre souplesse et à votre condition physique.",
    q3: "Me faut-il une piscine ?", a3: "Pour la natation, oui : les séances ont lieu dans une piscine accessible (villa ou hôtel). Pour le stretching, un espace calme suffit.",
    q4: "Quels jours et quels horaires ?", a4: "La coach est disponible tous les jours de la semaine. Vous indiquez vos disponibilités, et nous convenons des jours et horaires sur WhatsApp.",
    q5: "Comment payer ?", a5: "Le paiement se fait une fois la séance confirmée. Les modalités exactes (espèces, virement ou lien de paiement) vous sont précisées sur WhatsApp.",
    q6: "Puis-je annuler ou déplacer une séance ?", a6: "Oui, prévenez au moins 24 heures à l'avance et nous la déplacerons sans frais.",
    final_title: "Prêt à plonger ?", final_lead: "Envoyez votre demande, la coach vous répond sur WhatsApp.", final_btn: "Écrire sur WhatsApp",
    footer_tag: "Natation et stretching à domicile, à Bali", footer_top: "Retour en haut ↑",
    msg_general: "Bonjour, je souhaite des informations sur vos cours de natation et de stretching à domicile à Bali.",
    msg_float: "Bonjour, j'ai une question sur vos cours à domicile à Bali.",
    msg_intro: "Bonjour, je souhaite réserver une séance à domicile.",
    m_name: "Nom", m_formula: "Formule", m_type: "Type de séance", m_level: "Niveau en natation", m_date: "Date de début souhaitée", m_place: "Adresse / zone à Bali", m_notes: "Précisions", m_tbd: "à convenir", m_none: "non précisé",
  },

  de: {
    title: "Schwimmen & Stretching zu Hause auf Bali",
    meta_desc: "Private Schwimmstunden und Stretching bei Ihnen in Villa oder Hotel auf Bali, mit einer ehemaligen Spielerin der indonesischen Wasserball-Nationalmannschaft.",
    gate_eyebrow: "Willkommen", gate_title: "Wählen Sie Sprache und Währung",
    gate_lead: "Sie browsen in Ihrer Sprache, mit Preisen in Ihrer Währung.",
    gate_lang: "Sprache", gate_cur: "Währung", gate_enter: "Weiter",
    nav_swim: "Schwimmen", nav_stretch: "Stretching", nav_coach: "Die Trainerin", nav_prices: "Preise", nav_book: "Buchen",
    cta_book: "Training buchen", cta_prices: "Preise ansehen",
    hero_eyebrow: "Privates Schwimmen & Stretching · Bali",
    hero_title_a: "Lerne schwimmen.", hero_title_b: "Bewege dich mühelos.",
    hero_lead: "Private Schwimmstunden für Kinder und Erwachsene, von den ersten Zügen bis zum Leistungsniveau, dazu Stretching für Sportler und alle, die sich besser bewegen möchten. Die Trainerin kommt in Ihre Villa oder Ihr Hotel, jeden Tag der Woche.",
    trust1_t: "Zu Hause", trust1_d: "In Ihrer Villa oder im Hotel",
    trust2_t: "7 Tage die Woche", trust2_d: "Flexible Planung",
    trust3_t: "Maßgeschneidert", trust3_d: "Für jedes Niveau",
    swim_eyebrow: "Schwimmen", swim_title: "Kurse für jedes Alter und Niveau",
    swim_lead: "Jede Stunde richtet sich nach Alter, Wassergewöhnung und Ihrem Ziel: schwimmen lernen, besser schwimmen oder weiter schwimmen.",
    swim1_t: "Kinderschwimmen", swim1_d: "Sanfter, spielerischer Fortschritt: Wassergewöhnung, Auftrieb, Atmung und dann die Grundschwimmarten.", swim1_l1: "Ab 4 Jahren", swim1_l2: "Einzel- oder Duostunden bei Ihnen zu Hause", swim1_l3: "Fortschritte werden mit den Eltern besprochen",
    swim2_t: "Erwachsene Anfänger", swim2_d: "Sie können noch nicht schwimmen, haben Angst vor dem Wasser oder kommen nach Jahren zurück? Wir beginnen behutsam, in Ihrem Tempo.", swim2_l1: "Komplette Anfänger und Wiedereinsteiger", swim2_l2: "Arbeit an der Wasserangst", swim2_l3: "Erlernen der Grundschwimmarten",
    swim3_t: "Technik & Leistung", swim3_d: "Sie schwimmen schon? Wir verfeinern Technik, Ausdauer und Geschwindigkeit mit einer genauen Analyse Ihres Zugs.", swim3_l1: "Individuelle Technikkorrektur", swim3_l2: "Ausdauer- und Schnelligkeitstraining", swim3_l3: "Vorbereitung auf ein konkretes Ziel",
    stretch_eyebrow: "Stretching", stretch_title: "Beweglichkeit, Erholung und Prävention",
    stretch_lead: "Hausbesuche für Sportler jeden Niveaus und für alle, die ihre Beweglichkeit ohne Überdehnung zurückgewinnen möchten.",
    st1_t: "Sport-Stretching", st1_d: "Gezielte Dehnung für mehr Beweglichkeit, schnellere Erholung und weniger Verletzungsrisiko.", st1_l1: "Hobby- und Leistungssportler", st1_l2: "Fokus auf die beanspruchten Muskeln", st1_l3: "Tipps zur Erholung",
    st2_t: "Wohlfühl-Stretching", st2_d: "Eine sanfte Einheit, um Verspannungen zu lösen, beweglicher zu werden und sich im Körper wohler zu fühlen.", st2_l1: "Keine Vorkenntnisse nötig", st2_l2: "Ruhiges, zugängliches Tempo", st2_l3: "Die ideale Ergänzung zum Schwimmen",
    coach_eyebrow: "Die Trainerin", coach_title: "Wassererfahrung auf Spitzenniveau, direkt zu Ihnen",
    coach_p1: "Als ehemalige Spielerin der indonesischen Wasserball-Nationalmannschaft kennt die Trainerin das Wasser wie wenige. Sie gibt diese Erfahrung an jede Schülerin und jeden Schüler weiter, von den ersten Bewegungen bis zum Leistungsniveau.",
    coach_p2: "Sie kommt zu Ihnen in Villa oder Hotel, damit Sie in einer vertrauten Umgebung lernen.",
    coach_c1: "<strong>Ehemalige Spielerin</strong> der indonesischen Wasserball-Nationalmannschaft",
    coach_c2: "<strong>Qualifiziert</strong> — <em>Diplombezeichnung noch zu bestätigen</em>",
    coach_c3: "<strong>Spezialistin</strong> für Schwimm- und Stretching-Unterricht",
    coach_photo: "Foto der Trainerin folgt",
    prices_eyebrow: "Preise", prices_title: "Einfache, transparente Pakete",
    prices_lead: "Die Preise sind in indonesischen Rupiah festgelegt und werden in Ihrer Währung angezeigt. Die Anfahrt zu Ihnen ist inklusive (Gebiete noch zu bestätigen).",
    p1_name: "Einzelstunde", p1_desc: "Eine private Stunde bei Ihnen zu Hause, zum Einstieg oder zum Weiterkommen.", p1_unit: "pro 60-Minuten-Stunde", p1_f1: "Schwimmen oder Stretching zu Hause", p1_f2: "Anfahrt der Trainerin inklusive", p1_f3: "Plan auf Ihr Ziel abgestimmt",
    p2_name: "5er-Paket", p2_desc: "Fünf Stunden über einige Wochen, für echte Fortschritte.", p2_unit: "pro Paket, also ca. {each} pro Stunde", p2_f1: "5 Stunden zu Hause, Schwimmen oder Stretching", p2_f2: "Fortschrittsbericht am Ende des Pakets", p2_f3: "Gültig 3 Monate", p2_badge: "Bestes Angebot",
    p3_name: "Duo", p3_desc: "Eine Stunde für zwei: ein Paar, Freunde oder ein Elternteil mit Kind.", p3_unit: "pro Stunde zu zweit, also ca. {each} pro Person", p3_f1: "Zwei Personen, gleicher Termin", p3_f2: "Schwimmen oder Stretching", p3_f3: "Anfahrt der Trainerin inklusive",
    prices_book: "Buchen", pool_note: "Für das Schwimmen wird Zugang zu einem Pool benötigt (Villa oder Hotel). Stretching braucht nur einen ruhigen Platz.", rates_note: "Wechselkurse sind ungefähr und nur zur Information.",
    how_eyebrow: "So funktioniert's", how_title: "In drei Schritten von der Nachricht zur ersten Stunde",
    how1_t: "Schreiben Sie uns auf WhatsApp", how1_d: "Sagen Sie uns, was Sie erreichen möchten. Wir antworten persönlich, meist am selben Tag.",
    how2_t: "Wählen Sie Ihr Paket", how2_d: "Wir besprechen Ihre Bedürfnisse, und ich empfehle Ihnen das passende Paket. Unverbindlich.",
    how3_t: "Starten Sie bei sich zu Hause", how3_d: "Sie erhalten die Zahlungsinformationen, und wir vereinbaren gemeinsam Tage und Uhrzeiten.",
    book_eyebrow: "Buchung", book_title: "Fragen Sie Ihre Stunde an",
    book_lead: "Sagen Sie uns, was Sie suchen. Ihre Anfrage öffnet sich direkt in WhatsApp, und die Trainerin stimmt Tage und Uhrzeiten mit Ihnen ab.",
    f_name: "Vor- und Nachname", f_formula: "Paket", f_type: "Art des Trainings", f_level: "Schwimmniveau", f_date: "Gewünschter Starttermin", f_date_opt: "(optional)", f_place: "Adresse oder Gebiet auf Bali", f_place_ph: "Villa oder Hotel, Viertel…", f_notes: "Hinweise (Alter des Kindes, Ziel, Frage…)", f_submit: "Anfrage per WhatsApp senden", f_note: "Ihre Anfrage ist noch nicht verbindlich: Die Trainerin bestätigt Tage und Uhrzeiten mit Ihnen auf WhatsApp.",
    choose: "Auswählen…", o_single: "Einzelstunde", o_pack: "5er-Paket", o_duo: "Duo", o_unsure: "Noch unentschieden",
    t_kids: "Kinderschwimmen", t_adult: "Erwachsene (Anfänger)", t_perf: "Technik & Leistung", t_sport: "Sport-Stretching", t_well: "Wohlfühl-Stretching",
    l_none: "Nicht zutreffend / weiß nicht", l_0: "Ich kann noch nicht schwimmen", l_1: "Ich schwimme ein paar Meter", l_2: "Ich schwimme gut (Kraul, Rücken)", l_3: "Ich schwimme sehr gut (fortgeschritten)",
    faq_eyebrow: "Häufige Fragen", faq_title: "Vor der Buchung",
    q1: "Mein Kind kann noch nicht schwimmen. Ist das möglich?", a1: "Ja. Die ersten Stunden arbeiten an Vertrauen und Wohlgefühl im Wasser, ohne Druck. Geben Sie Alter und Niveau im Formular an.",
    q2: "Ich habe noch nie Sport getrieben. Kann ich Stretching machen?", a2: "Ja. Wohlfühl-Stretching passt zu jedem Niveau. Die Bewegungen werden an Ihre Beweglichkeit und Kondition angepasst.",
    q3: "Brauche ich einen Pool?", a3: "Für das Schwimmen ja: Die Stunden finden in einem zugänglichen Pool statt (Villa oder Hotel). Für Stretching genügt ein ruhiger Platz.",
    q4: "Welche Tage und Uhrzeiten?", a4: "Die Trainerin ist jeden Tag der Woche verfügbar. Sie teilen Ihre Verfügbarkeit mit, und wir vereinbaren Tage und Uhrzeiten auf WhatsApp.",
    q5: "Wie kann ich bezahlen?", a5: "Die Zahlung erfolgt nach Bestätigung der Stunde. Die genauen Möglichkeiten (Bar, Überweisung oder Zahlungslink) werden Ihnen auf WhatsApp mitgeteilt.",
    q6: "Kann ich absagen oder verschieben?", a6: "Ja. Sagen Sie mindestens 24 Stunden vorher Bescheid, dann verschieben wir sie kostenfrei.",
    final_title: "Bereit zum Eintauchen?", final_lead: "Senden Sie Ihre Anfrage, die Trainerin antwortet auf WhatsApp.", final_btn: "Auf WhatsApp schreiben",
    footer_tag: "Schwimmen und Stretching zu Hause, auf Bali", footer_top: "Nach oben ↑",
    msg_general: "Hallo, ich hätte gern Informationen zu Ihren Schwimm- und Stretching-Stunden zu Hause auf Bali.",
    msg_float: "Hallo, ich habe eine Frage zu Ihren Hausstunden auf Bali.",
    msg_intro: "Hallo, ich möchte eine Stunde zu Hause buchen.",
    m_name: "Name", m_formula: "Paket", m_type: "Art des Trainings", m_level: "Schwimmniveau", m_date: "Gewünschter Starttermin", m_place: "Adresse / Gebiet auf Bali", m_notes: "Hinweise", m_tbd: "nach Absprache", m_none: "keine Angabe",
  },

  es: {
    title: "Natación y estiramientos privados a domicilio en Bali",
    meta_desc: "Clases privadas de natación y sesiones de estiramientos en tu villa u hotel de Bali, con una exjugadora de la selección nacional indonesia de waterpolo.",
    gate_eyebrow: "Bienvenido", gate_title: "Elige tu idioma y tu moneda",
    gate_lead: "Navega en tu idioma, con los precios en tu moneda.",
    gate_lang: "Idioma", gate_cur: "Moneda", gate_enter: "Continuar",
    nav_swim: "Natación", nav_stretch: "Estiramientos", nav_coach: "La entrenadora", nav_prices: "Precios", nav_book: "Reservar",
    cta_book: "Reservar una sesión", cta_prices: "Ver precios",
    hero_eyebrow: "Natación y estiramientos privados · Bali",
    hero_title_a: "Aprende a nadar.", hero_title_b: "Muévete con soltura.",
    hero_lead: "Clases privadas de natación para niños y adultos, desde las primeras brazadas hasta el alto rendimiento, y sesiones de estiramientos para deportistas y para quien quiera moverse mejor. La entrenadora va a tu villa o a tu hotel, todos los días de la semana.",
    trust1_t: "En casa", trust1_d: "En tu villa u hotel",
    trust2_t: "7 días a la semana", trust2_d: "Horarios flexibles",
    trust3_t: "A medida", trust3_d: "Para todos los niveles",
    swim_eyebrow: "Natación", swim_title: "Clases para todas las edades y niveles",
    swim_lead: "Cada clase se adapta a la edad, a la comodidad en el agua y a tu objetivo: aprender a nadar, nadar mejor o nadar más lejos.",
    swim1_t: "Natación infantil", swim1_d: "Progreso suave y lúdico: confianza en el agua, flotación, respiración y después los estilos básicos.", swim1_l1: "Desde los 4 años", swim1_l2: "Clases particulares o en dúo, en casa", swim1_l3: "Avances compartidos con los padres",
    swim2_t: "Adultos principiantes", swim2_d: "¿No sabes nadar, tienes miedo al agua o retomas después de años? Empezamos con calma, a tu ritmo.", swim2_l1: "Principiantes absolutos y quienes retoman", swim2_l2: "Trabajo sobre el miedo al agua", swim2_l3: "Aprendizaje de los estilos básicos",
    swim3_t: "Técnica y rendimiento", swim3_d: "¿Ya nadas? Perfeccionamos la técnica, la resistencia y la velocidad con un análisis preciso de tu brazada.", swim3_l1: "Corrección técnica personalizada", swim3_l2: "Trabajo de resistencia y velocidad", swim3_l3: "Preparación para un objetivo concreto",
    stretch_eyebrow: "Estiramientos", stretch_title: "Flexibilidad, recuperación y prevención",
    stretch_lead: "Sesiones a domicilio para deportistas de todos los niveles, y para quien quiera recuperar movilidad sin forzar.",
    st1_t: "Estiramiento deportivo", st1_d: "Estiramientos específicos para ganar movilidad, acelerar la recuperación y reducir lesiones.", st1_l1: "Deportistas amateur y avanzados", st1_l2: "Trabajo sobre los músculos que entrenas", st1_l3: "Consejos de recuperación",
    st2_t: "Estiramiento bienestar", st2_d: "Una sesión suave para liberar tensiones, ganar flexibilidad y sentirte mejor en tu cuerpo.", st2_l1: "Sin experiencia previa", st2_l2: "Ritmo suave y accesible", st2_l3: "Un complemento ideal para la natación",
    coach_eyebrow: "La entrenadora", coach_title: "Experiencia en el agua de alto nivel, en tu casa",
    coach_p1: "Exjugadora de la selección nacional indonesia de waterpolo, la entrenadora conoce el agua como pocos. Transmite esa experiencia a cada alumno, desde los primeros movimientos hasta el perfeccionamiento.",
    coach_p2: "Se desplaza hasta ti, a tu villa o a tu hotel, para que aprendas en un entorno familiar.",
    coach_c1: "<strong>Exjugadora</strong> de la selección nacional indonesia de waterpolo",
    coach_c2: "<strong>Titulada</strong> — <em>título por confirmar</em>",
    coach_c3: "<strong>Especialista</strong> en enseñanza de natación y estiramientos",
    coach_photo: "Foto de la entrenadora próximamente",
    prices_eyebrow: "Precios", prices_title: "Paquetes sencillos y transparentes",
    prices_lead: "Los precios se fijan en rupias indonesias y se muestran en tu moneda. El desplazamiento a domicilio está incluido (zonas por confirmar).",
    p1_name: "Sesión individual", p1_desc: "Una sesión privada en tu casa, para empezar o seguir progresando.", p1_unit: "por sesión de 60 min", p1_f1: "Natación o estiramientos en casa", p1_f2: "Desplazamiento de la entrenadora incluido", p1_f3: "Plan adaptado a tu objetivo",
    p2_name: "Pack de 5 sesiones", p2_desc: "Cinco sesiones en unas semanas, para un progreso real.", p2_unit: "el pack, es decir unos {each} por sesión", p2_f1: "5 sesiones en casa, natación o estiramientos", p2_f2: "Revisión de progreso al final del pack", p2_f3: "Válido 3 meses", p2_badge: "Mejor precio",
    p3_name: "Dúo", p3_desc: "Una sesión para dos: una pareja, amigos o un padre con su hijo.", p3_unit: "la sesión para dos, es decir unos {each} por persona", p3_f1: "Dos personas, mismo horario", p3_f2: "Natación o estiramientos", p3_f3: "Desplazamiento de la entrenadora incluido",
    prices_book: "Reservar", pool_note: "La natación requiere acceso a una piscina (villa u hotel). Los estiramientos solo necesitan un espacio tranquilo.", rates_note: "Tipos de cambio aproximados, solo a título informativo.",
    how_eyebrow: "Cómo funciona", how_title: "Del mensaje a la primera sesión en tres pasos",
    how1_t: "Escríbenos por WhatsApp", how1_d: "Cuéntanos qué quieres lograr. Respondemos personalmente, normalmente el mismo día.",
    how2_t: "Elige tu paquete", how2_d: "Hablamos de tus necesidades y te recomiendo el paquete más adecuado. Sin compromiso.",
    how3_t: "Empieza en casa", how3_d: "Recibes las condiciones de pago y acordamos juntos los días y horarios.",
    book_eyebrow: "Reserva", book_title: "Solicita tu sesión",
    book_lead: "Dinos qué buscas. Tu solicitud se abre directamente en WhatsApp, y la entrenadora acuerda contigo los días y horarios.",
    f_name: "Nombre y apellidos", f_formula: "Paquete", f_type: "Tipo de sesión", f_level: "Nivel de natación", f_date: "Fecha de inicio deseada", f_date_opt: "(opcional)", f_place: "Dirección o zona en Bali", f_place_ph: "Villa u hotel, barrio…", f_notes: "Detalles (edad del niño, objetivo, pregunta…)", f_submit: "Enviar mi solicitud por WhatsApp", f_note: "Tu solicitud no es definitiva: la entrenadora confirma contigo los días y horarios por WhatsApp.",
    choose: "Elegir…", o_single: "Sesión individual", o_pack: "Pack de 5 sesiones", o_duo: "Dúo", o_unsure: "Aún no lo sé",
    t_kids: "Natación infantil", t_adult: "Natación adultos (principiantes)", t_perf: "Técnica y rendimiento", t_sport: "Estiramiento deportivo", t_well: "Estiramiento bienestar",
    l_none: "No aplica / no lo sé", l_0: "No sé nadar", l_1: "Nado unos metros", l_2: "Nado bien (crol, espalda)", l_3: "Nado muy bien (avanzado)",
    faq_eyebrow: "Preguntas frecuentes", faq_title: "Antes de reservar",
    q1: "Mi hijo todavía no sabe nadar, ¿es posible?", a1: "Sí. Las primeras clases trabajan la confianza y la comodidad en el agua, sin presión. Indica la edad y el nivel en el formulario.",
    q2: "Nunca he hecho deporte, ¿puedo hacer estiramientos?", a2: "Sí. El estiramiento bienestar es para todos los niveles. Los movimientos se adaptan a tu flexibilidad y forma física.",
    q3: "¿Necesito una piscina?", a3: "Para la natación, sí: las sesiones se hacen en una piscina accesible (villa u hotel). Para los estiramientos basta un espacio tranquilo.",
    q4: "¿Qué días y horarios?", a4: "La entrenadora está disponible todos los días de la semana. Tú indicas tu disponibilidad y acordamos días y horarios por WhatsApp.",
    q5: "¿Cómo se paga?", a5: "El pago se realiza una vez confirmada la sesión. Las modalidades exactas (efectivo, transferencia o enlace de pago) se te indican por WhatsApp.",
    q6: "¿Puedo cancelar o cambiar una sesión?", a6: "Sí, avisa con al menos 24 horas de antelación y la cambiaremos sin coste.",
    final_title: "¿Listo para zambullirte?", final_lead: "Envía tu solicitud, la entrenadora responde por WhatsApp.", final_btn: "Escribir por WhatsApp",
    footer_tag: "Natación y estiramientos a domicilio en Bali", footer_top: "Volver arriba ↑",
    msg_general: "Hola, me gustaría información sobre vuestras clases de natación y estiramientos a domicilio en Bali.",
    msg_float: "Hola, tengo una pregunta sobre vuestras clases a domicilio en Bali.",
    msg_intro: "Hola, me gustaría reservar una sesión a domicilio.",
    m_name: "Nombre", m_formula: "Paquete", m_type: "Tipo de sesión", m_level: "Nivel de natación", m_date: "Fecha de inicio deseada", m_place: "Dirección / zona en Bali", m_notes: "Detalles", m_tbd: "por acordar", m_none: "no indicado",
  },

  id: {
    title: "Renang & peregangan privat di rumah, di Bali",
    meta_desc: "Les renang privat dan sesi peregangan di villa atau hotel Anda di Bali, bersama mantan pemain tim nasional polo air Indonesia.",
    gate_eyebrow: "Selamat datang", gate_title: "Pilih bahasa dan mata uang Anda",
    gate_lead: "Jelajahi situs dalam bahasa Anda, dengan harga dalam mata uang Anda.",
    gate_lang: "Bahasa", gate_cur: "Mata uang", gate_enter: "Lanjutkan",
    nav_swim: "Renang", nav_stretch: "Peregangan", nav_coach: "Pelatih", nav_prices: "Harga", nav_book: "Pesan",
    cta_book: "Pesan sesi", cta_prices: "Lihat harga",
    hero_eyebrow: "Renang & peregangan privat · Bali",
    hero_title_a: "Belajar berenang.", hero_title_b: "Bergerak dengan nyaman.",
    hero_lead: "Les renang privat untuk anak-anak dan orang dewasa, dari gerakan pertama hingga tingkat performa, serta sesi peregangan untuk atlet dan siapa pun yang ingin bergerak lebih baik. Pelatih datang ke villa atau hotel Anda, setiap hari dalam seminggu.",
    trust1_t: "Di rumah", trust1_d: "Di villa atau hotel Anda",
    trust2_t: "7 hari seminggu", trust2_d: "Jadwal fleksibel",
    trust3_t: "Disesuaikan", trust3_d: "Untuk semua level",
    swim_eyebrow: "Renang", swim_title: "Kelas untuk semua usia dan level",
    swim_lead: "Setiap kelas disesuaikan dengan usia, kenyamanan di air, dan tujuan Anda: bisa berenang, berenang lebih baik, atau berenang lebih jauh.",
    swim1_t: "Renang anak", swim1_d: "Kemajuan yang lembut dan menyenangkan: percaya diri di air, mengapung, bernapas, lalu gaya dasar.", swim1_l1: "Mulai usia 4 tahun", swim1_l2: "Sesi privat atau duo di rumah", swim1_l3: "Perkembangan dibagikan kepada orang tua",
    swim2_t: "Pemula dewasa", swim2_d: "Belum bisa berenang, takut air, atau kembali setelah bertahun-tahun? Kami mulai perlahan, sesuai ritme Anda.", swim2_l1: "Pemula dan yang kembali belajar", swim2_l2: "Mengatasi rasa takut air", swim2_l3: "Mempelajari gaya dasar",
    swim3_t: "Teknik & performa", swim3_d: "Sudah bisa berenang? Kami menyempurnakan teknik, daya tahan, dan kecepatan dengan analisis gerakan yang cermat.", swim3_l1: "Koreksi teknik yang dipersonalisasi", swim3_l2: "Latihan daya tahan dan kecepatan", swim3_l3: "Persiapan untuk target tertentu",
    stretch_eyebrow: "Peregangan", stretch_title: "Fleksibilitas, pemulihan, dan pencegahan",
    stretch_lead: "Sesi di rumah untuk atlet semua level, dan untuk siapa pun yang ingin kembali lentur tanpa memaksakan diri.",
    st1_t: "Peregangan olahraga", st1_d: "Peregangan terarah untuk meningkatkan mobilitas, mempercepat pemulihan, dan mengurangi risiko cedera.", st1_l1: "Atlet amatir dan profesional", st1_l2: "Fokus pada otot yang Anda latih", st1_l3: "Saran pemulihan",
    st2_t: "Peregangan kesehatan", st2_d: "Sesi lembut untuk melepas ketegangan, menambah kelenturan, dan merasa lebih nyaman dalam tubuh Anda.", st2_l1: "Tanpa pengalaman sebelumnya", st2_l2: "Ritme lembut dan mudah diikuti", st2_l3: "Pelengkap ideal untuk renang",
    coach_eyebrow: "Pelatih", coach_title: "Pengalaman air tingkat tinggi, langsung ke rumah Anda",
    coach_p1: "Mantan pemain tim nasional polo air Indonesia, pelatih ini mengenal air seperti sedikit orang lain. Ia membagikan pengalaman itu kepada setiap murid, dari gerakan pertama hingga performa tingkat lanjut.",
    coach_p2: "Ia datang langsung ke villa atau hotel Anda, agar Anda belajar di lingkungan yang familiar.",
    coach_c1: "<strong>Mantan pemain</strong> tim nasional polo air Indonesia",
    coach_c2: "<strong>Bersertifikat</strong> — <em>nama gelar akan dikonfirmasi</em>",
    coach_c3: "<strong>Spesialis</strong> pengajaran renang dan peregangan",
    coach_photo: "Foto pelatih segera hadir",
    prices_eyebrow: "Harga", prices_title: "Paket sederhana dan transparan",
    prices_lead: "Harga ditetapkan dalam Rupiah dan ditampilkan dalam mata uang pilihan Anda. Biaya datang ke lokasi sudah termasuk (area akan dikonfirmasi).",
    p1_name: "Sesi tunggal", p1_desc: "Satu sesi privat di rumah Anda, untuk memulai atau terus berkembang.", p1_unit: "per sesi 60 menit", p1_f1: "Renang atau peregangan di rumah", p1_f2: "Transportasi pelatih sudah termasuk", p1_f3: "Rencana disesuaikan dengan tujuan Anda",
    p2_name: "Paket 5 sesi", p2_desc: "Lima sesi dalam beberapa minggu, untuk kemajuan yang nyata.", p2_unit: "per paket, sekitar {each} per sesi", p2_f1: "5 sesi di rumah, renang atau peregangan", p2_f2: "Evaluasi kemajuan di akhir paket", p2_f3: "Berlaku 3 bulan", p2_badge: "Paling hemat",
    p3_name: "Duo", p3_desc: "Satu sesi untuk dua orang: pasangan, teman, atau orang tua dan anak.", p3_unit: "per sesi untuk 2 orang, sekitar {each} per orang", p3_f1: "Dua orang, jadwal yang sama", p3_f2: "Renang atau peregangan", p3_f3: "Transportasi pelatih sudah termasuk",
    prices_book: "Pesan", pool_note: "Untuk renang diperlukan akses ke kolam (villa atau hotel). Peregangan hanya membutuhkan ruang yang tenang.", rates_note: "Kurs perkiraan, hanya sebagai informasi.",
    how_eyebrow: "Cara kerja", how_title: "Dari pesan hingga sesi pertama dalam tiga langkah",
    how1_t: "Hubungi kami di WhatsApp", how1_d: "Ceritakan apa yang ingin Anda capai. Kami membalas secara pribadi, biasanya di hari yang sama.",
    how2_t: "Pilih paket Anda", how2_d: "Kami membahas kebutuhan Anda dan saya merekomendasikan paket yang paling sesuai. Tanpa komitmen.",
    how3_t: "Mulai di rumah", how3_d: "Anda menerima informasi pembayaran, dan kami sepakati hari serta jam bersama.",
    book_eyebrow: "Pemesanan", book_title: "Ajukan sesi Anda",
    book_lead: "Beri tahu kami apa yang Anda cari. Permintaan Anda langsung terbuka di WhatsApp, dan pelatih akan menyepakati hari dan jam bersama Anda.",
    f_name: "Nama lengkap", f_formula: "Paket", f_type: "Jenis sesi", f_level: "Tingkat renang", f_date: "Tanggal mulai yang diinginkan", f_date_opt: "(opsional)", f_place: "Alamat atau area di Bali", f_place_ph: "Villa atau hotel, daerah…", f_notes: "Catatan (usia anak, tujuan, pertanyaan…)", f_submit: "Kirim permintaan saya lewat WhatsApp", f_note: "Permintaan Anda belum final: pelatih akan mengonfirmasi hari dan jam bersama Anda lewat WhatsApp.",
    choose: "Pilih…", o_single: "Sesi tunggal", o_pack: "Paket 5 sesi", o_duo: "Duo", o_unsure: "Belum tahu",
    t_kids: "Renang anak", t_adult: "Renang dewasa (pemula)", t_perf: "Teknik & performa", t_sport: "Peregangan olahraga", t_well: "Peregangan kesehatan",
    l_none: "Tidak berlaku / tidak tahu", l_0: "Saya belum bisa berenang", l_1: "Saya bisa berenang beberapa meter", l_2: "Saya berenang dengan baik (gaya bebas, punggung)", l_3: "Saya berenang sangat baik (lanjutan)",
    faq_eyebrow: "Pertanyaan umum", faq_title: "Sebelum memesan",
    q1: "Anak saya belum bisa berenang, apakah bisa?", a1: "Bisa. Kelas pertama berfokus pada rasa percaya diri dan kenyamanan di air, tanpa tekanan. Cantumkan usia dan level di formulir.",
    q2: "Saya belum pernah berolahraga, bisakah saya ikut peregangan?", a2: "Bisa. Peregangan kesehatan cocok untuk semua level. Gerakannya disesuaikan dengan kelenturan dan kondisi fisik Anda.",
    q3: "Apakah saya membutuhkan kolam?", a3: "Untuk renang, ya: sesi dilakukan di kolam yang dapat diakses (villa atau hotel). Untuk peregangan, ruang yang tenang sudah cukup.",
    q4: "Hari dan jam apa saja?", a4: "Pelatih tersedia setiap hari dalam seminggu. Anda memberi tahu ketersediaan Anda, lalu kami sepakati hari dan jam lewat WhatsApp.",
    q5: "Bagaimana cara pembayarannya?", a5: "Pembayaran dilakukan setelah sesi dikonfirmasi. Cara pembayaran yang tepat (tunai, transfer, atau tautan pembayaran) akan diinformasikan lewat WhatsApp.",
    q6: "Bisakah saya membatalkan atau memindahkan sesi?", a6: "Bisa. Beri tahu kami minimal 24 jam sebelumnya, dan kami akan memindahkannya tanpa biaya.",
    final_title: "Siap menyelam?", final_lead: "Kirim permintaan Anda, pelatih akan membalas lewat WhatsApp.", final_btn: "Tulis di WhatsApp",
    footer_tag: "Renang dan peregangan di rumah, di Bali", footer_top: "Kembali ke atas ↑",
    msg_general: "Halo, saya ingin informasi tentang kelas renang dan peregangan di rumah di Bali.",
    msg_float: "Halo, saya punya pertanyaan tentang kelas di rumah di Bali.",
    msg_intro: "Halo, saya ingin memesan sesi di rumah.",
    m_name: "Nama", m_formula: "Paket", m_type: "Jenis sesi", m_level: "Tingkat renang", m_date: "Tanggal mulai yang diinginkan", m_place: "Alamat / area di Bali", m_notes: "Catatan", m_tbd: "akan disepakati", m_none: "tidak disebutkan",
  },
};

/* ==========================================================================
   STATE & HELPERS
   ========================================================================== */
function detectDefault() {
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("fr")) return { lang: "fr", cur: "EUR" };
  if (nav.startsWith("de")) return { lang: "de", cur: "EUR" };
  if (nav.startsWith("es")) return { lang: "es", cur: "EUR" };
  if (nav.startsWith("id")) return { lang: "id", cur: "IDR" };
  if (nav === "en-gb") return { lang: "en", cur: "GBP" };
  if (nav === "en-au") return { lang: "en", cur: "AUD" };
  if (nav === "en-sg") return { lang: "en", cur: "SGD" };
  return { lang: "en", cur: "USD" };
}

function loadPrefs() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (LANGS[p.lang] && CURRENCIES[p.cur]) return p;
  } catch (e) { /* storage unavailable: fall through */ }
  return null;
}

function savePrefs(p) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) { /* ignore */ }
}

const saved = loadPrefs();
let prefs = saved || detectDefault();

function t(key) {
  const dict = I18N[prefs.lang] || {};
  if (dict[key] !== undefined) return dict[key];
  return I18N.en[key] !== undefined ? I18N.en[key] : key;
}

// Convert an IDR amount into the selected currency, formatted for the selected language.
function fmt(idr) {
  const cur = prefs.cur;
  let value = idr / RATES[cur];
  value = cur === "IDR" ? Math.round(value / 1000) * 1000 : Math.round(value);
  return new Intl.NumberFormat(LOCALES[prefs.lang], {
    style: "currency",
    currency: cur,
    maximumFractionDigits: 0,
  }).format(value);
}

function waLink(key) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(t(key));
}

/* ==========================================================================
   RENDER
   ========================================================================== */
function apply() {
  document.documentElement.lang = prefs.lang;
  document.title = t("title");
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("meta_desc"));

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    let text = t(el.dataset.i18n);
    if (el.dataset.eachIdr) text = text.replace("{each}", fmt(Number(el.dataset.eachIdr)));
    el.textContent = text;
  });

  document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
    el.placeholder = t(el.dataset.i18nPh);
  });

  document.querySelectorAll("[data-idr]").forEach(function (el) {
    el.textContent = fmt(Number(el.dataset.idr));
  });

  document.querySelectorAll("a[data-msg]").forEach(function (el) {
    el.href = waLink(el.dataset.msg);
    el.target = "_blank";
    el.rel = "noopener";
  });

  const label = document.getElementById("prefs-label");
  if (label) label.textContent = prefs.lang.toUpperCase() + " · " + prefs.cur;
}

/* ==========================================================================
   GATE (language & currency at entry)
   ========================================================================== */
const gate = document.getElementById("gate");
const gateLang = document.getElementById("gate-lang");
const gateCur = document.getElementById("gate-cur");

function fillSelects() {
  gateLang.innerHTML = "";
  Object.keys(LANGS).forEach(function (code) {
    gateLang.add(new Option(LANGS[code], code));
  });
  gateCur.innerHTML = "";
  Object.keys(CURRENCIES).forEach(function (code) {
    gateCur.add(new Option(CURRENCIES[code], code));
  });
}

function openGate() {
  gateLang.value = prefs.lang;
  gateCur.value = prefs.cur;
  gate.hidden = false;
  document.body.style.overflow = "hidden";
  gateLang.focus();
}

function closeGate() {
  gate.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("gate-enter").addEventListener("click", function () {
  prefs = { lang: gateLang.value, cur: gateCur.value };
  savePrefs(prefs);
  apply();
  closeGate();
});

document.getElementById("prefs-btn").addEventListener("click", openGate);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !gate.hidden && saved) closeGate();
});

/* ==========================================================================
   PRICE BUTTONS → pre-select package in the booking form
   ========================================================================== */
const formulaSelect = document.getElementById("formula");
document.querySelectorAll("[data-pick]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (formulaSelect) formulaSelect.value = btn.dataset.pick;
  });
});

/* ==========================================================================
   BOOKING FORM → WhatsApp, message in the visitor's language
   ========================================================================== */
const form = document.getElementById("booking-form");
function optionText(id) {
  const s = document.getElementById(id);
  return s.selectedIndex >= 0 ? s.options[s.selectedIndex].text : "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const dateValue = data.get("date");
  const dateText = dateValue
    ? new Date(dateValue + "T12:00:00").toLocaleDateString(LOCALES[prefs.lang], { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : t("m_tbd");

  const lines = [
    t("msg_intro"),
    "",
    t("m_name") + ": " + (data.get("name") || ""),
    t("m_formula") + ": " + optionText("formula"),
    t("m_type") + ": " + optionText("type"),
    t("m_level") + ": " + optionText("level"),
    t("m_date") + ": " + dateText,
    t("m_place") + ": " + (data.get("place") || ""),
  ];
  const notes = (data.get("notes") || "").trim();
  if (notes) lines.push("", t("m_notes") + ": " + notes);

  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
});

/* ==========================================================================
   MISC: header state, scroll reveal, year
   ========================================================================== */
document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach(function (el) { io.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add("in"); });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

/* ==========================================================================
   INIT
   ========================================================================== */
fillSelects();
apply();
if (!saved) openGate();
