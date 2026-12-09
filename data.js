/* Stoneberized — data: concerts and texts. Edit here. */
/* =========================================================
   CONCERTS — to add a show, copy one line and edit it.
   date: "YYYY-MM-DD"   link: optional (tickets / event page)
   note: text in English (en) and French (fr)
   venue / city can be plain text or { en: "...", fr: "..." }
   Shows move to "Past shows" automatically after their date
   (the "Past shows" tab shows the 6 latest, then a "Show all" button).
   tonight: optional sentence shown with the yellow fireworks on the
   day of the show (otherwise: "See you tonight at <venue>").
   Preview the fireworks: www.stoneberized.com/?jourdeconcert
   ========================================================= */
const SHOWS = [
  { date: "2027-04-10", venue: { en: "Liège area", fr: "Région liégeoise", nl: "Regio Luik" }, city: "",
    note: { en: "Details coming soon", fr: "Infos à venir", nl: "Info volgt" } },
  { date: "2027-03-13", venue: { en: "Liège area", fr: "Région liégeoise", nl: "Regio Luik" }, city: "",
    note: { en: "Details coming soon", fr: "Infos à venir", nl: "Info volgt" } },
  { date: "2026-12-04", venue: "OM", city: "Seraing, BE", link: "https://omconcerts.be/en/concert/bizkit-park-2/",
    tonight: { en: "See you tonight at the OM in Seraing!", fr: "Rendez-vous ce soir à l’OM de Seraing !", nl: "Tot vanavond in de OM in Seraing!" },
    note: { en: "Support for Bizkit Park", fr: "Première partie de Bizkit Park", nl: "Voorprogramma van Bizkit Park" } },
  { date: "2026-07-11", venue: "Mead House Festival", city: "Bassenge, BE" },
  { date: "2026-05-29", venue: "Primitive Music", city: "Fléron, BE",
    note: { en: "Wage Effect release show w/ Jungle Underground", fr: "Release show de Wage Effect avec Jungle Underground", nl: "Releaseshow van Wage Effect met Jungle Underground" } },
  { date: "2026-04-22", venue: "Primitive Music", city: "Fléron, BE" },
  { date: "2026-03-07", venue: "Metal Festival Alleur – Centre Culturel Ans", city: "Ans, BE" },
  { date: "2025-12-05", venue: "Metal Night – MJ Sprimont", city: "Sprimont, BE" },
  { date: "2025-09-06", venue: "Esneux Street Arts – Parc du château de Brunsode", city: "Esneux, BE" },
  { date: "2024-12-27", venue: "Mark It Zero – Le Hangar ASBL", city: "Liège, BE" },
  { date: "2024-11-07", venue: "Alain Pire and Friends #29 – 2 Ours", city: "Modave, BE" },
  { date: "2024-10-03", venue: "Unifestival", city: "Liège, BE" },
  { date: "2024-09-27", venue: "Release party Jungle Underground – Reflektor", city: "Liège, BE" },
  { date: "2024-08-10", venue: "Home Made Music Festival", city: "Huy, BE" },
  { date: "2024-03-10", venue: "Unifestival", city: "Liège, BE" },
  { date: "2024-02-23", venue: "MJ Sprimont", city: "Sprimont, BE" },
  { date: "2023-09-22", venue: "Fire Me! 15th Anniversary – Primitive Music", city: "Liège, BE" },
  { date: "2023-09-02", venue: "Metal Festival – Centre Culturel Alleur", city: "Alleur, BE" },
  { date: "2023-06-09", venue: "La Zone", city: "Liège, BE" },
  { date: "2023-04-21", venue: "Happy Birthday Primitive Music #5 ans", city: "Liège, BE" },
];

/* =========================================================
   PHOTOS — carousel. Files go in img/gallery/ ; order = order below.
   by: photographer credit shown on the photo
   ========================================================= */
const GALLERY = [
  { file: "01.jpg", by: "Hugues Pagacz / Reflektor" },
  { file: "02.jpg", by: "Moksha Photo" },
  { file: "03.jpg", by: "Hugues Pagacz / Reflektor" },
  { file: "04.jpg", by: "Moksha Photo" },
  { file: "05.jpg", by: "Hugues Pagacz / Reflektor" },
  { file: "06.jpg", by: "Moksha Photo" },
  { file: "07.jpg", by: "Hugues Pagacz / Reflektor" },
  { file: "08.jpg", by: "Moksha Photo" },
  { file: "09.jpg", by: "Hugues Pagacz / Reflektor" },
  { file: "10.jpg", by: "Moksha Photo" },
  { file: "12.jpg", by: "Moksha Photo" },
];

/* =========================================================
   TEXTS — English (en), French (fr) and Dutch (nl)
   ========================================================= */
const T = {
  en: {
    nav_music:"Music", nav_shows:"Shows", nav_band:"Band", nav_merch:"Merch", nav_photos:"Photos", nav_contact:"Contact/EPK",
    h_photos:"Live <em>photos</em>", photo_by:"Photo:",
    merch_h:"<em>Merch</em>", merch_txt:"T-shirts and more are on their way. Ask us at a show or drop us a line.", merch_soon:"Coming soon", merch_btn:"Ask us",
    kicker:"New EP out now",
    sub:"Nu-metal from Liège, Belgium. Heavy riffs, thick textures, rap and scream.",
    listen:"Listen on Spotify", watch_yt:"Watch on YouTube",
    meta:"EP · 4 tracks · Released 15 May 2026",
    tracks:"Featuring the singles <b>Like A Dog</b> and <b>Smash It!</b> — both played on Classic 21.",
    h_shows:"Live <em>shows</em>", tab_up:"Upcoming shows", past:"Past shows", info:"Info", more_all:"Show all", more_less:"Show less",
    no_shows:"New dates coming soon — follow us to stay tuned.",
    showday:"Show day!", showday_at:"See you tonight at",
    h_band:"From <em>Liège</em>",
    bio1:"Stoneberized is four children of stoner and nu-metal, brought together in Liège in 2022. Refusing to pick a side, the band swings from the fat sound of stoner to the frontal attacks of nu-metal, carried by vocals that jump from rap to scream without warning. Coming from different musical backgrounds, the four members put their experience at the service of a resolutely hybrid approach.",
    bio2:"After a first demo aired on Classic 21, the band released <b>Wage Effect</b> on 15 May 2026, a 4-track EP built for the stage, preceded by the singles <b>Like A Dog</b> and <b>Smash It!</b>",
    f_style:"Style", f_style_v:"Nu-metal / alternative metal", f_from:"From", f_from_v:"Liège, Belgium", f_rel:"Latest release",
    h_video:"Watch <em>us</em>", h_contact:"Get in <em>touch</em>",
    c_booking:"Shows, festivals, collaborations — write to us.",
    c_press_h:"Press kit", c_press:"Bio, photos, cover art and press kit.", c_press_btn:"View the press kit",
    c_follow_h:"Follow", c_follow:"News, videos and behind the scenes.",
    f_h:"Send us a message", f_name:"Name", f_email:"Your e-mail", f_subject:"Subject", f_msg:"Message", f_send:"Send",
    f_sending:"Sending…", f_ok:"Thanks! Your message has been sent — we'll get back to you soon.", f_err:"Oops, the message could not be sent. Please try again or write to stoneberized@outlook.com.",
    belgium:"Belgium",
    epk_kicker:"Press kit · Booking 2027", epk_facts:"Nu-metal / stoner · Liège, Belgium · since 2022", epk_tag:"Groove and impact. Built for the stage.",
    epk_pdf:"Download the press kit (PDF)", epk_book:"Booking contact", epk_bio_h:"Bio<em>graphy</em>",
    epk_bio1:"Stoneberized is four children of stoner and nu-metal, brought together in Liège in 2022. Refusing to pick a side, the band swings from the fat sound of stoner to the frontal attacks of nu-metal, carried by vocals that jump from rap to scream without warning. Coming from different musical backgrounds, the four members put their experience at the service of a resolutely hybrid approach.",
    epk_bio2:"After a first demo aired on Classic 21, the band released <b>Wage Effect</b> on 15 May 2026, a 4-track EP built for the stage, preceded by the singles <b>Like A Dog</b> and <b>Smash It!</b>",
    epk_lineup_h:"Line-up", epk_drums:"Drums", epk_guitar:"Guitar", epk_bass:"Bass", epk_vocals:"Vocals",
    epk_disco_h:"Discography", epk_demo:"Demo", epk_ep:"EP “Wage Effect” · 4 tracks", epk_album:"Album in the works",
    epk_listen_h:"Listen &amp; <em>watch</em>", epk_all:"Music, videos, photos and dates: everything is on",
    epk_live_h:"Live <em>history</em>", epk_up:"Upcoming", epk_moredates:"More dates to come",
    epk_photos_h:"Press <em>photos</em>", epk_photos_txt:"For press and promotion. Please credit the photographer.",
    epk_contact_h:"Booking &amp; <em>contact</em>", epk_contact_txt:"Shows, festivals, press — write to us.", epk_lang:"Language", epk_logos_h:"Lo<em>gos</em>", epk_logos_txt:"Transparent PNG files, for posters, flyers and line-ups.", epk_logo_name:"Band name", epk_logo_icon:"Logo", epk_dl:"Download", epk_dl_choose:"Download the press kit in:", epk_soon:"soon"
  },
  fr: {
    nav_music:"Musique", nav_shows:"Concerts", nav_band:"Le groupe", nav_merch:"Merch", nav_photos:"Photos", nav_contact:"Contact/EPK",
    h_photos:"<em>Photos</em> live", photo_by:"Photo :",
    merch_h:"<em>Merch</em>", merch_txt:"T-shirts et autres articles arrivent bientôt. Demandez-nous au concert ou écrivez-nous.", merch_soon:"Bientôt disponible", merch_btn:"Nous contacter",
    kicker:"Nouvel EP disponible",
    sub:"Nu-metal liégeois. Riffs massifs, textures épaisses, rap et scream.",
    listen:"Écouter sur Spotify", watch_yt:"Voir sur YouTube",
    meta:"EP · 4 titres · Sorti le 15 mai 2026",
    tracks:"Avec les singles <b>Like A Dog</b> et <b>Smash It!</b> — tous deux diffusés sur Classic 21.",
    h_shows:"<em>Concerts</em>", tab_up:"Concerts à venir", past:"Concerts passés", info:"Infos", more_all:"Voir tout", more_less:"Voir moins",
    no_shows:"De nouvelles dates arrivent bientôt — suivez-nous pour ne rien rater.",
    showday:"Jour de concert !", showday_at:"Rendez-vous ce soir :",
    h_band:"Made in <em>Liège</em>",
    bio1:"Stoneberized, c’est quatre enfants du stoner et du nu-metal, réunis à Liège en 2022. Sans choisir son camp, le groupe bascule du son gras du stoner aux attaques frontales du nu-metal, porté par un chant qui passe du rap au scream sans prévenir. Venus d’horizons musicaux différents, les quatre membres mettent leur expérience au service d’une approche résolument hybride.",
    bio2:"Après une première démo diffusée sur Classic 21, le groupe a sorti le 15 mai 2026 <b>Wage Effect</b>, un EP 4 titres pensé pour la scène, précédé des singles <b>Like A Dog</b> et <b>Smash It!</b>",
    f_style:"Style", f_style_v:"Nu-metal / metal alternatif", f_from:"Origine", f_from_v:"Liège, Belgique", f_rel:"Dernière sortie",
    h_video:"En <em>vidéo</em>", h_contact:"<em>Contact</em>",
    c_booking:"Concerts, festivals, collaborations — écrivez-nous.",
    c_press_h:"Dossier presse", c_press:"Bio, photos, pochette et EPK.", c_press_btn:"Voir l'EPK",
    c_follow_h:"Suivez-nous", c_follow:"Actus, vidéos et coulisses.",
    f_h:"Envoyez-nous un message", f_name:"Nom", f_email:"Votre e-mail", f_subject:"Titre", f_msg:"Message", f_send:"Envoyer",
    f_sending:"Envoi…", f_ok:"Merci ! Votre message est bien parti, on vous répond vite.", f_err:"Oups, le message n'a pas pu être envoyé. Réessayez ou écrivez à stoneberized@outlook.com.",
    belgium:"Belgique",
    epk_kicker:"Dossier de presse · Booking 2027", epk_facts:"Nu-metal / stoner · Liège, Belgique · depuis 2022", epk_tag:"Du groove, de l’impact. Taillé pour la scène.",
    epk_pdf:"Télécharger l’EPK (PDF)", epk_book:"Contact booking", epk_bio_h:"Bio<em>graphie</em>",
    epk_bio1:"Stoneberized, c’est quatre enfants du stoner et du nu-metal, réunis à Liège en 2022. Sans choisir son camp, le groupe bascule du son gras du stoner aux attaques frontales du nu-metal, porté par un chant qui passe du rap au scream sans prévenir. Venus d’horizons musicaux différents, les quatre membres mettent leur expérience au service d’une approche résolument hybride.",
    epk_bio2:"Après une première démo diffusée sur Classic 21, le groupe a sorti le 15 mai 2026 <b>Wage Effect</b>, un EP 4 titres pensé pour la scène, précédé des singles <b>Like A Dog</b> et <b>Smash It!</b>",
    epk_lineup_h:"Formation", epk_drums:"Batterie", epk_guitar:"Guitare", epk_bass:"Basse", epk_vocals:"Chant",
    epk_disco_h:"Discographie", epk_demo:"Démo", epk_ep:"EP « Wage Effect » · 4 titres", epk_album:"Album en préparation",
    epk_listen_h:"Écoute &amp; <em>vidéo</em>", epk_all:"Musique, vidéos, photos et dates : tout se trouve sur",
    epk_live_h:"Parcours <em>live</em>", epk_up:"À venir", epk_moredates:"Autres dates à venir",
    epk_photos_h:"Photos <em>presse</em>", epk_photos_txt:"Pour la presse et la promotion. Merci de créditer le photographe.",
    epk_contact_h:"Booking &amp; <em>contact</em>", epk_contact_txt:"Concerts, festivals, presse : écrivez-nous.", epk_lang:"Langue", epk_logos_h:"Lo<em>gos</em>", epk_logos_txt:"Fichiers PNG sur fond transparent, pour affiches, flyers et line-ups.", epk_logo_name:"Nom du groupe", epk_logo_icon:"Logo", epk_dl:"Télécharger", epk_dl_choose:"Télécharger l’EPK en :", epk_soon:"bientôt"
  },
  nl: {
    nav_music:"Muziek", nav_shows:"Concerten", nav_band:"De band",
    nav_merch:"Merch", nav_photos:"Foto's", nav_contact:"Contact/EPK",
    h_photos:"Live <em>foto's</em>", photo_by:"Foto:", merch_h:"<em>Merch</em>",
    merch_txt:"T-shirts en meer zijn onderweg. Vraag ernaar op een concert of stuur ons een bericht.", merch_soon:"Binnenkort beschikbaar", merch_btn:"Contacteer ons",
    kicker:"Nieuwe EP nu uit", sub:"Nu-metal uit Luik. Zware riffs, dikke texturen, rap en scream.", listen:"Luister op Spotify",
    watch_yt:"Bekijk op YouTube", meta:"EP · 4 nummers · Verschenen op 15 mei 2026", tracks:"Met de singles <b>Like A Dog</b> en <b>Smash It!</b> — allebei gedraaid op Classic 21.",
    h_shows:"<em>Concerten</em>", tab_up:"Komende concerten", past:"Vorige concerten",
    info:"Info", more_all:"Alles tonen", more_less:"Minder tonen",
    no_shows:"Binnenkort nieuwe data — volg ons om niets te missen.", showday:"Concertdag!", showday_at:"Tot vanavond:",
    h_band:"Made in <em>Luik</em>", bio1:"Stoneberized, dat zijn vier kinderen van de stoner en de nu-metal, samengebracht in Luik in 2022. Zonder kant te kiezen schakelt de band van de vette sound van stoner naar de frontale aanvallen van nu-metal, gedragen door vocals die zonder waarschuwing van rap naar scream gaan. Met elk een andere muzikale achtergrond zetten de vier leden hun ervaring in voor een resoluut hybride aanpak.", bio2:"Na een eerste demo die op Classic 21 werd gedraaid, bracht de band op 15 mei 2026 <b>Wage Effect</b> uit, een EP van 4 nummers gemaakt voor het podium, voorafgegaan door de singles <b>Like A Dog</b> en <b>Smash It!</b>",
f_style:"Stijl", f_style_v:"Nu-metal / alternatieve metal",
    f_from:"Herkomst", f_from_v:"Luik, België", f_rel:"Laatste release",
    h_video:"Op <em>video</em>", h_contact:"<em>Contact</em>", c_booking:"Concerten, festivals, samenwerkingen — schrijf ons.",
    c_press_h:"Perskit", c_press:"Bio, foto's, cover en perskit.", c_press_btn:"Bekijk de EPK",
    c_follow_h:"Volg ons", c_follow:"Nieuws, video's en achter de schermen.", f_h:"Stuur ons een bericht",
    f_name:"Naam", f_email:"Je e-mailadres", f_subject:"Onderwerp",
    f_msg:"Bericht", f_send:"Versturen", f_sending:"Versturen…",
    f_ok:"Bedankt! Je bericht is verstuurd, we antwoorden snel.", f_err:"Oeps, het bericht kon niet worden verstuurd. Probeer opnieuw of schrijf naar stoneberized@outlook.com.", belgium:"België",
    epk_kicker:"Perskit · Booking 2027", epk_facts:"Nu-metal / stoner · Luik, België · sinds 2022", epk_tag:"Groove en impact. Gemaakt voor het podium.",
    epk_pdf:"Download de EPK (PDF)", epk_book:"Contact booking", epk_bio_h:"Bio<em>grafie</em>",
    epk_bio1:"Stoneberized, dat zijn vier kinderen van de stoner en de nu-metal, samengebracht in Luik in 2022. Zonder kant te kiezen schakelt de band van de vette sound van stoner naar de frontale aanvallen van nu-metal, gedragen door vocals die zonder waarschuwing van rap naar scream gaan. Met elk een andere muzikale achtergrond zetten de vier leden hun ervaring in voor een resoluut hybride aanpak.", epk_bio2:"Na een eerste demo die op Classic 21 werd gedraaid, bracht de band op 15 mei 2026 <b>Wage Effect</b> uit, een EP van 4 nummers gemaakt voor het podium, voorafgegaan door de singles <b>Like A Dog</b> en <b>Smash It!</b>",    epk_lineup_h:"Bezetting", epk_drums:"Drums", epk_guitar:"Gitaar",
    epk_bass:"Bas", epk_vocals:"Zang", epk_disco_h:"Discografie",
    epk_demo:"Demo", epk_ep:"EP “Wage Effect” · 4 nummers", epk_album:"Album in de maak",
    epk_listen_h:"Luisteren &amp; <em>kijken</em>", epk_all:"Muziek, video's, foto's en data: alles staat op", epk_live_h:"Live <em>parcours</em>",
    epk_up:"Komend", epk_moredates:"Meer data volgen", epk_photos_h:"Pers<em>foto's</em>",
    epk_photos_txt:"Voor pers en promotie. Vermeld de fotograaf.", epk_contact_h:"Booking &amp; <em>contact</em>", epk_contact_txt:"Concerten, festivals, pers: schrijf ons.",
    epk_lang:"Taal", epk_logos_h:"Lo<em>go's</em>", epk_logos_txt:"PNG-bestanden met transparante achtergrond, voor affiches, flyers en line-ups.", epk_logo_name:"Bandnaam", epk_logo_icon:"Logo", epk_dl:"Download", epk_dl_choose:"Download de EPK in:", epk_soon:"binnenkort"
  }
};
