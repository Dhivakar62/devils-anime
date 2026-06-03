const fs = require("fs");

const site = {
  brand: "Devil's Anime",
  tagline: "Anime stories, arcs, and watch notes",
  logo: "accest/pngwing.com.png",
  heroImage: "accest/bg.jpg",
};

const anime = [
  {
    title: "One Piece",
    file: "onepiece.html",
    image: "accest/one piece.jpg",
    cardText:
      "Monkey D. Luffy and the Straw Hat Pirates sail through dangerous seas in search of the legendary One Piece treasure.",
    intro: "Explore the epic journey of Luffy and his crew as they search for the legendary treasure, One Piece.",
    overview:
      "One Piece is a legendary anime and manga series created by Eiichiro Oda. It follows Monkey D. Luffy, a young pirate with the dream of becoming the Pirate King by finding the fabled treasure known as the One Piece. Along the way, Luffy forms the Straw Hat Pirates, faces powerful enemies, explores mysterious islands, and uncovers secrets of the world.",
    arcs: [
      ["East Blue Saga", "Episodes 1-61", "The beginning of Luffy's journey, where he gathers his initial crew members like Zoro, Nami, Usopp, and Sanji."],
      ["Alabasta Saga", "Episodes 62-135", "The crew faces the powerful warlord Crocodile and helps save the desert kingdom of Alabasta."],
      ["Sky Island Saga", "Episodes 136-206", "Luffy and his crew journey to Skypiea and confront the tyrannical God Enel."],
      ["Water 7 Saga", "Episodes 207-325", "A dramatic arc where the crew faces betrayal, powerful enemies, and gains a new ship, the Thousand Sunny."],
      ["Enies Lobby Saga", "Episodes 326-384", "The Straw Hats storm the judicial island to rescue Robin in a battle against the World Government."],
      ["Thriller Bark Saga", "Episodes 385-425", "The crew encounters shadows, zombies, and Gecko Moria on a mysterious ship."],
      ["Summit War Saga", "Episodes 426-516", "A heartbreaking saga where Luffy faces the ultimate battle to save his brother Ace."],
      ["Fish-Man Island Saga", "Episodes 517-574", "The Straw Hats explore the underwater island and confront the New Fish-Man Pirates."],
      ["Dressrosa Saga", "Episodes 575-746", "The crew battles Doflamingo in a fight to liberate Dressrosa."],
      ["Whole Cake Island Saga", "Episodes 747-877", "Luffy and his crew enter Big Mom's territory to save Sanji and retrieve a poneglyph."],
      ["Wano Country Saga", "Episodes 878-Present", "The Straw Hats fight against Kaido, one of the Four Emperors."],
    ],
  },
  {
    title: "Naruto",
    file: "naruto.html",
    image: "accest/naruto.jpg",
    cardText:
      "Naruto Uzumaki grows from a lonely young ninja into a hero determined to become Hokage.",
    intro: "Relive Naruto Uzumaki's journey on his path to becoming Hokage.",
    overview:
      "Naruto, created by Masashi Kishimoto, follows Naruto Uzumaki, a young ninja with a dream of becoming Hokage, the leader of his village. Despite rejection and difficult missions, he inspires his friends, faces formidable foes, and keeps moving toward his destiny.",
    arcs: [
      ["Land of Waves Arc", "Episodes 1-19", "Naruto, Sasuke, and Sakura face their first real challenge as ninjas."],
      ["Chunin Exam Arc", "Episodes 20-67", "A thrilling exam where Naruto and his peers prove their skills."],
      ["Konoha Crush Arc", "Episodes 68-80", "Orochimaru attacks the Hidden Leaf Village in a fierce battle."],
      ["Search for Tsunade Arc", "Episodes 81-100", "Naruto trains to master the Rasengan and searches for the next Hokage."],
      ["Sasuke Retrieval Arc", "Episodes 107-135", "Naruto and his friends embark on a mission to bring Sasuke back to the village."],
      ["Filler Arc", "Episodes 136-220", "Various missions and adventures with hidden lessons and challenges."],
    ],
  },
  {
    title: "Dragon Ball",
    file: "dragon.html",
    image: "accest/dragon ball.jpg",
    cardText:
      "Goku's martial arts adventure grows from a search for Dragon Balls into a global battle saga.",
    intro: "Follow Goku's early adventures, tournaments, rivals, and world-saving battles.",
    overview:
      "Dragon Ball is a Japanese media franchise created by Akira Toriyama. It begins with Goku's search for the Dragon Balls and expands into tournaments, legendary rivals, and high-stakes battles that shaped modern action anime.",
    arcs: [
      ["Emperor Pilaf Saga", "Episodes 1-13", "Goku's early adventures to find the Dragon Balls."],
      ["Tournament Saga", "Episodes 14-28", "Goku enters the World Martial Arts Tournament."],
      ["Red Ribbon Army Saga", "Episodes 29-78", "Goku battles the nefarious Red Ribbon Army."],
      ["Tien Shinhan Saga", "Episodes 79-101", "New foes arise as Goku trains for the next tournament."],
      ["King Piccolo Saga", "Episodes 102-122", "The fight against the tyrannical King Piccolo."],
      ["Piccolo Jr. Saga", "Episodes 123-153", "Goku's final showdown with King Piccolo's reincarnation."],
    ],
  },
  {
    title: "Bleach",
    file: "bleach.html",
    image: "accest/bleach.jpg",
    cardText:
      "Ichigo Kurosaki gains Soul Reaper powers and is pulled into a hidden world of spirits and battles.",
    intro: "Step into Ichigo Kurosaki's Soul Reaper journey.",
    overview:
      "Bleach, based on Tite Kubo's manga, follows Ichigo Kurosaki after he gains the powers of a Soul Reaper. His new role forces him to protect the living, guide departed souls, and confront enemies from the spirit world.",
    arcs: [
      ["Agent of the Shinigami Arc", "Episodes 1-20", "Ichigo inherits the powers of a Soul Reaper and battles Hollows."],
      ["Soul Society: The Sneak Entry Arc", "Episodes 21-41", "Ichigo and his friends infiltrate the Soul Society to rescue Rukia Kuchiki."],
      ["Soul Society: The Rescue Arc", "Episodes 42-63", "The dramatic conclusion of the Soul Society saga with epic battles and revelations."],
      ["Arrancar: The Hueco Mundo Arc", "Episodes 110-127, 138-167", "Ichigo ventures into Hueco Mundo to rescue Orihime from the Arrancars."],
      ["Arrancar: The Fake Karakura Town Arc", "Episodes 190-226", "The battle between the Soul Reapers and Aizen's forces escalates."],
      ["The Lost Substitute Shinigami Arc", "Episodes 343-366", "Ichigo regains his powers to face a new enemy and protect the world once more."],
    ],
  },
  {
    title: "Death Note",
    file: "death note.html",
    image: "accest/death note.jpg",
    cardText:
      "Light Yagami discovers a notebook with deadly power and enters a psychological war with L.",
    intro: "Enter the tense battle of strategy between Light Yagami and L.",
    overview:
      "Death Note follows Light Yagami, a brilliant student who discovers a notebook that can kill anyone whose name is written in it. As Light becomes the vigilante known as Kira, detective L begins a dangerous investigation to expose him.",
    arcs: [
      ["Introduction Arc", "Episodes 1-6", "Light Yagami discovers the Death Note and starts using it."],
      ["L's Investigation Arc", "Episodes 7-15", "L begins investigating the mysterious deaths caused by the Death Note."],
      ["Yotsuba Group Arc", "Episodes 17-25", "Light faces off against a new enemy using the Death Note."],
      ["Final Conflict Arc", "Episodes 26-37", "The final showdown leads to shocking twists and revelations."],
    ],
  },
  {
    title: "Jujutsu Kaisen",
    file: "jjk.html",
    image: "accest/jjk.jpg",
    cardText:
      "Yuji Itadori becomes the vessel of a curse and enters the dangerous world of jujutsu sorcery.",
    intro: "Track Yuji Itadori's rise through curses, sorcerers, and impossible choices.",
    overview:
      "Jujutsu Kaisen follows Yuji Itadori, a kind-hearted student who joins a secret organization of sorcerers after becoming the vessel for Sukuna. The story combines intense action, supernatural horror, and strong character bonds.",
    arcs: [
      ["Introduction Arc", "Episodes 1-5", "Yuji Itadori discovers the cursed object and becomes a vessel for Sukuna."],
      ["Vs. Cursed Spirits Arc", "Episodes 6-13", "Yuji and his allies face dangerous cursed spirits at Jujutsu High."],
      ["Kyoto Goodwill Event Arc", "Episodes 14-21", "Tokyo and Kyoto students clash during a high-pressure school event."],
      ["Shibuya Incident Arc", "Episodes 24-?", "Sorcerers attempt to stop a catastrophe in Shibuya as cursed spirits increase their power."],
    ],
  },
  {
    title: "Demon Slayer",
    file: "demon.html",
    image: "accest/demon.jpg",
    cardText:
      "Tanjiro Kamado becomes a demon slayer to avenge his family and save his sister Nezuko.",
    intro: "Follow Tanjiro's emotional fight to protect Nezuko and defeat demons.",
    overview:
      "Demon Slayer: Kimetsu no Yaiba follows Tanjiro Kamado after his family is killed and his sister Nezuko is turned into a demon. Tanjiro joins the Demon Slayer Corps to avenge his family and search for a cure.",
    arcs: [
      ["Final Selection Arc", "Episodes 1-5", "Tanjiro trains under Urokodaki and passes the demon slayer exam."],
      ["First Mission Arc", "Episodes 6-7", "Tanjiro begins his journey as a demon slayer with his first mission."],
      ["Asakusa Arc", "Episodes 8-10", "Tanjiro encounters Muzan Kibutsuji and forms new alliances."],
      ["Tsuzumi Mansion Arc", "Episodes 11-14", "A battle inside a mysterious mansion reveals Tanjiro's evolving skills."],
      ["Mount Natagumo Arc", "Episodes 15-21", "The demon slayers face the formidable Spider Demon family."],
      ["Hashira Meeting Arc", "Episodes 22-26", "Tanjiro and Nezuko face the Hashira, the elite demon slayers."],
      ["Mugen Train Arc", "Episodes 27-33", "A heart-wrenching battle aboard the Mugen Train against Enmu and Akaza."],
      ["Entertainment District Arc", "Episodes 34-44", "Tanjiro and his team confront Upper Moon demons in a vibrant district."],
    ],
  },
  {
    title: "Solo Leveling",
    file: "solo leveling.html",
    image: "accest/solo leveling.jpg",
    cardText:
      "A weak hunter gains the ability to level up and must survive a world filled with monsters.",
    intro: "Watch Sung Jinwoo transform from weakest hunter to a rising force.",
    overview:
      "Solo Leveling follows Sung Jinwoo, a low-ranked hunter in a world threatened by gates, dungeons, and monsters. After a deadly dungeon incident, he gains a rare ability to grow stronger through leveling.",
    arcs: [
      ["Gate Arc", "Episodes 1-5", "Jinwoo is introduced to the world of hunters and his first dangerous dungeon crawl."],
      ["Double Dungeon Arc", "Episodes 6-20", "Jinwoo's transformation begins after he survives a deadly dungeon raid."],
      ["Hunter Association Arc", "Episodes 21-35", "Jinwoo enters the world of high-ranking hunters and faces dangerous enemies."],
      ["National Level Hunter Arc", "Episodes 36-50", "As Jinwoo grows in power, he uncovers the truth behind the gates."],
    ],
  },
  {
    title: "Tokyo Revengers",
    file: "tokyo.html",
    image: "accest/tokyo revengers.jpg",
    cardText:
      "Takemichi discovers time travel and tries to rewrite a tragic future tied to gang conflict.",
    intro: "Move through past and future with Takemichi as he fights to change fate.",
    overview:
      "Tokyo Revengers follows Takemichi Hanagaki, a man who discovers he can travel through time. He uses that power to change the past, protect the people he loves, and alter the future of the Tokyo Manji Gang.",
    arcs: [
      ["First Time Leap Arc", "Episodes 1-6", "Takemichi travels back in time and attempts to prevent Hinata's death."],
      ["Mobius Arc", "Episodes 7-12", "Takemichi becomes involved in the Mobius conflict and tries to change history."],
      ["Valhalla Arc", "Episodes 13-24", "Takemichi faces Valhalla while trying to save the future."],
    ],
  },
  {
    title: "Chainsaw Man",
    file: "chainsaw.html",
    image: "accest/chainsaw.jpg",
    cardText:
      "Denji becomes a Devil-human hybrid and joins Public Safety Devil Hunters.",
    intro: "Follow Denji's wild, brutal, and emotional entry into devil hunting.",
    overview:
      "Chainsaw Man follows Denji, a teenager burdened by debt who merges with his devil companion Pochita and becomes Chainsaw Man. He joins Public Safety Devil Hunters and faces a violent world of devils, ambition, and survival.",
    arcs: [
      ["Public Safety Arc", "Episodes 1-12", "Denji's initial battles and his introduction to the world of public safety devils."],
      ["Katana Man Arc", "Episodes 13-24", "The showdown between Denji and Katana Man, two powerful devil hybrids."],
    ],
  },
  {
    title: "One Punch Man",
    file: "opm.html",
    image: "accest/opm.jpg",
    cardText:
      "Saitama can defeat any enemy with one punch, but still searches for purpose as a hero.",
    intro: "Meet Saitama, the hero whose greatest challenge is boredom.",
    overview:
      "One Punch Man follows Saitama, a superhero who can defeat any opponent with a single punch. His overwhelming strength creates comedy, action, and an unusual search for meaning in hero work.",
    arcs: [
      ["Hero Association Arc", "Episodes 1-5", "Saitama joins the Hero Association while trying to find more meaning in his superhero career."],
      ["Deep Sea King Arc", "Episodes 6-12", "Saitama faces the powerful Deep Sea King while the Hero Association deals with threats."],
      ["Monster Association Arc", "Episodes 13-24", "Heroes and monsters clash as the Monster Association makes its move."],
    ],
  },
  {
    title: "Hunter x Hunter",
    file: "hunter.html",
    image: "accest/hunter.jpg",
    cardText:
      "Gon Freecss becomes a Hunter to find his father and enters a world of trials and danger.",
    intro: "Join Gon and Killua through exams, strategy, friendship, and impossible battles.",
    overview:
      "Hunter x Hunter follows Gon Freecss, a young boy who becomes a Hunter to search for his father. His journey introduces him to difficult exams, loyal friends, strange powers, and dangerous enemies.",
    arcs: [
      ["Hunter Exam Arc", "Episodes 1-20", "Gon embarks on the perilous Hunter Exam to become a licensed Hunter."],
      ["Greed Island Arc", "Episodes 76-136", "Gon and Killua enter the game-like world of Greed Island in search of clues about Gon's father."],
      ["Chimera Ant Arc", "Episodes 76-136", "Gon and his friends confront the Chimera Ants, a deadly new species threatening the world."],
    ],
  },
];

const nav = (active) => `
<nav class="navbar navbar-expand-lg sticky-top navbar-modern" aria-label="Primary navigation">
  <div class="container">
    <a class="navbar-brand d-flex align-items-center gap-2" href="bootstrap.html">
      <span class="brand-mark"><img src="${site.logo}" alt="Devil's Anime logo"></span>
      <span class="brand-text">
        <span class="brand-title">${site.brand}</span>
        <span class="brand-subtitle">Anime Blogs</span>
      </span>
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNavbar">
      <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
        <li class="nav-item"><a class="nav-link ${active === "home" ? "active" : ""}" href="bootstrap.html">Home</a></li>
        <li class="nav-item"><a class="nav-link ${active === "about" ? "active" : ""}" href="about.html">About</a></li>
        <li class="nav-item"><a class="nav-link ${active === "contact" ? "active" : ""}" href="contact.html">Contact</a></li>
      </ul>
    </div>
  </div>
</nav>`;

const head = (title) => `<!DOCTYPE html>
<html lang="en">
<head>
  <title>${title} | ${site.brand}</title>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${site.tagline}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
  <link rel="stylesheet" href="css/style.css">
</head>`;

const footer = () => `
<footer class="site-footer">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 text-center text-md-start">
    <p class="mb-0">Website designed by <a href="https://yourwebsite.com">Dhiva</a></p>
    <p class="mb-0">&copy; 2025 Devil's Anime co lit. All rights reserved.</p>
  </div>
</footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>`;

const card = (item) => `
<div class="col-12 col-md-6 col-xl-4">
  <article class="card anime-card">
    <img src="${item.image}" class="card-img-top" alt="${item.title} poster">
    <div class="card-body">
      <h3 class="card-title">${item.title}</h3>
      <p class="card-text">${item.cardText}</p>
      <a href="${item.file}" class="btn btn-primary btn-modern">Read blog</a>
    </div>
  </article>
</div>`;

const listingPagination = (page) => `
<nav aria-label="Anime listing pages">
  <ul class="pagination page-pagination justify-content-center">
    <li class="page-item ${page === 1 ? "disabled" : ""}"><a class="page-link" href="${page === 1 ? "#" : "bootstrap.html"}" aria-label="Previous">&laquo;</a></li>
    <li class="page-item ${page === 1 ? "active" : ""}"><a class="page-link" href="bootstrap.html">1</a></li>
    <li class="page-item ${page === 2 ? "active" : ""}"><a class="page-link" href="page2.html">2</a></li>
    <li class="page-item ${page === 2 ? "disabled" : ""}"><a class="page-link" href="${page === 2 ? "#" : "page2.html"}" aria-label="Next">&raquo;</a></li>
  </ul>
</nav>`;

const listingPage = (page, items) => `${head(page === 1 ? "Home" : "More Anime")}
<body>
<div class="site-shell">
${nav("home")}
<main>
  <section class="hero" style="--hero-image: url('${site.heroImage}')">
    <div class="container">
      <div class="hero-card">
        <span class="eyebrow">Modern anime guide</span>
        <h1>Discover anime worlds with cleaner, faster browsing.</h1>
        <p class="lead">A refreshed collection of anime blogs, episode arcs, and story overviews built with Bootstrap 5 and a responsive production-style layout.</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-modern" href="#anime-grid">Explore blogs</a>
          <a class="btn btn-light btn-modern" href="about.html">About the site</a>
        </div>
      </div>
    </div>
  </section>
  <section class="section-pad" id="anime-grid">
    <div class="container">
      <div class="section-heading d-flex flex-column flex-lg-row justify-content-between gap-3">
        <div>
          <span class="eyebrow text-dark border-0 bg-white shadow-sm">Collection ${page}</span>
          <h2>${page === 1 ? "Featured anime blogs" : "More anime blogs"}</h2>
          <p>Clean cards, readable summaries, and direct links to each anime page.</p>
        </div>
      </div>
      <div class="row g-4">
        ${items.map(card).join("")}
      </div>
      <div class="mt-5">
        ${listingPagination(page)}
      </div>
    </div>
  </section>
</main>
${footer()}
</div>
</body>
</html>
`;

const articlePagination = (current) => {
  const index = anime.findIndex((item) => item.file === current.file);
  const previous = anime[index - 1];
  const next = anime[index + 1];
  const pageItems = anime
    .map((item, itemIndex) => `<li class="page-item ${item.file === current.file ? "active" : ""}"><a class="page-link" href="${item.file}" aria-label="${item.title}">${itemIndex + 1}</a></li>`)
    .join("\n    ");

  return `
<nav aria-label="Anime article pages">
  <ul class="pagination page-pagination justify-content-center">
    <li class="page-item ${previous ? "" : "disabled"}"><a class="page-link" href="${previous ? previous.file : "#"}" aria-label="Previous">&laquo;</a></li>
    ${pageItems}
    <li class="page-item ${next ? "" : "disabled"}"><a class="page-link" href="${next ? next.file : "#"}" aria-label="Next">&raquo;</a></li>
  </ul>
</nav>`;
};

const articlePage = (item) => `${head(item.title)}
<body>
<div class="site-shell">
${nav("")}
<main>
  <section class="page-hero" style="--hero-image: url('${item.image}')">
    <div class="container">
      <span class="eyebrow">Anime blog</span>
      <h1>${item.title}</h1>
      <p class="lead">${item.intro}</p>
    </div>
  </section>
  <section class="section-pad">
    <div class="container">
      <div class="article-layout">
        <aside class="content-panel poster-panel">
          <img src="${item.image}" alt="${item.title} poster">
          <div class="poster-caption">
            <strong>${item.title}</strong>
            <span>${item.arcs.length} highlighted story arcs</span>
          </div>
        </aside>
        <div class="d-grid gap-4">
          <article class="content-panel">
            <span class="eyebrow text-dark border-0 bg-white shadow-sm">Overview</span>
            <h2>About ${item.title}</h2>
            <p class="mb-0">${item.overview}</p>
          </article>
          <section class="content-panel" aria-labelledby="arc-title">
            <span class="eyebrow text-dark border-0 bg-white shadow-sm">Episode guide</span>
            <h2 id="arc-title">${item.title} arcs and episode list</h2>
            <ul class="arc-list mt-4">
              ${item.arcs.map(([name, episodes, text]) => `<li><strong>${name} <span class="text-muted fw-semibold">(${episodes})</span></strong>${text}</li>`).join("\n              ")}
            </ul>
          </section>
        </div>
      </div>
      <div class="mt-5">
        ${articlePagination(item)}
      </div>
    </div>
  </section>
</main>
${footer()}
</div>
</body>
</html>
`;

const aboutPage = () => `${head("About")}
<body>
<div class="site-shell">
${nav("about")}
<main>
  <section class="page-hero" style="--hero-image: url('accest/aot.jpg')">
    <div class="container">
      <span class="eyebrow">About the project</span>
      <h1>Built for anime fans who want quick, clean story guides.</h1>
      <p class="lead">Devil's Anime collects short anime summaries and episode arc notes in a simple responsive website.</p>
    </div>
  </section>
  <section class="section-pad">
    <div class="container">
      <div class="row g-4 align-items-center">
        <div class="col-lg-6">
          <div class="content-panel h-100">
            <span class="eyebrow text-dark border-0 bg-white shadow-sm">Who we are</span>
            <h2>A cleaner home for anime blog content.</h2>
            <p>We are a dedicated team committed to delivering useful anime information with a smooth reading experience. The redesign focuses on better spacing, stronger typography, faster scanning, and a layout that works across phones, tablets, and desktops.</p>
            <p class="mb-0">The site keeps the original page links and content structure while making the interface feel modern, calm, and easier to use.</p>
          </div>
        </div>
        <div class="col-lg-6">
          <img src="accest/aot.jpg" alt="Anime character artwork" class="img-fluid rounded-4 shadow-lg">
        </div>
      </div>
      <div class="row g-4 mt-4">
        <div class="col-md-4">
          <div class="value-card">
            <span class="icon-box">01</span>
            <h3 class="h5 fw-bold">Our Team</h3>
            <p class="mb-0 text-muted">We believe teamwork and clear presentation make anime information easier to enjoy.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="value-card">
            <span class="icon-box">02</span>
            <h3 class="h5 fw-bold">Our Vision</h3>
            <p class="mb-0 text-muted">To become a trusted anime blog collection with readable guides and consistent navigation.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="value-card">
            <span class="icon-box">03</span>
            <h3 class="h5 fw-bold">Our Values</h3>
            <p class="mb-0 text-muted">Clarity, accessibility, and a clean user experience drive every page update.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
${footer()}
</div>
</body>
</html>
`;

const contactPage = () => `${head("Contact")}
<body>
<div class="site-shell">
${nav("contact")}
<main>
  <section class="page-hero" style="--hero-image: url('${site.heroImage}')">
    <div class="container">
      <span class="eyebrow">Contact</span>
      <h1>Reach the Devil's Anime team.</h1>
      <p class="lead">Questions, updates, or collaboration ideas can start here.</p>
    </div>
  </section>
  <section class="section-pad">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-6">
          <div class="contact-card">
            <span class="icon-box">IN</span>
            <h2 class="h3 fw-bold">Contact information</h2>
            <p class="text-muted">We are here to help. Reach out through the details below.</p>
            <div class="d-grid gap-3 mt-4">
              <p class="mb-0"><strong>Address:</strong> 123 Konaha, East Blue, Universe 12</p>
              <p class="mb-0"><strong>Phone:</strong> <a href="tel:+919080493502" class="text-decoration-none">+91 9080493502</a></p>
              <p class="mb-0"><strong>Email:</strong> <a href="mailto:dhivakar6622@gmail.com" class="text-decoration-none">dhivakar6622@gmail.com</a></p>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="contact-card">
            <span class="icon-box">SO</span>
            <h2 class="h3 fw-bold">Follow us</h2>
            <p class="text-muted">Stay connected through our social media channels.</p>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <a href="#" class="btn btn-light btn-modern">Facebook</a>
              <a href="#" class="btn btn-light btn-modern">Twitter</a>
              <a href="#" class="btn btn-light btn-modern">LinkedIn</a>
              <a href="#" class="btn btn-light btn-modern">Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
${footer()}
</div>
</body>
</html>
`;

fs.writeFileSync("bootstrap.html", listingPage(1, anime.slice(0, 6)));
fs.writeFileSync("page2.html", listingPage(2, anime.slice(6)));
fs.writeFileSync("about.html", aboutPage());
fs.writeFileSync("contact.html", contactPage());

for (const item of anime) {
  fs.writeFileSync(item.file, articlePage(item));
}
