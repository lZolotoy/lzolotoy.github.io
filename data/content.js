/*
 * ============================================================
 *  PORTFOLIO CONTENT — this is the only file you need to edit.
 * ============================================================
 *
 *  • Order in this file = order on the site.
 *  • Any field can be left out: the site simply skips it.
 *  • Text fields understand **bold** and [link text](https://example.com).
 *  • Images: put files in /images and write the path, e.g. 'images/neofit/login.png'.
 *  • CV files: put PDFs in /files and list them in profile.resumes.
 *  • Videos: paste a Google Drive or YouTube link — it opens in a player on the site.
 *    (A Drive video must be shared as "Anyone with the link".)
 *
 *  After editing: commit and push — GitHub Pages updates the site in a few minutes.
 *  To preview locally, just open index.html in a browser.
 *  The same file feeds the 3D site (index.html) and the simple one (classic.html).
 */

window.PORTFOLIO = {

  /* ---------- About you ---------- */
  profile: {
    name: 'Nikita Horshcharuk',
    role: 'Junior Software Developer',
    headline: 'My projects span web, mobile and desktop apps as well as games.',
    about: [
      'Fourth-year Software Engineering student at Kharkiv National University of Radio Electronics (NURE), graduating in 2027.',
      'My latest project, Elevate, connects React and Flutter apps to a shared ASP.NET Core API. I also built a C# desktop application with SQL Server and the complete Flutter clients for two team projects. My Unity card game is growing into my bachelor’s thesis.',
      'I am looking for a junior developer position or an internship, full-time or part-time.'
    ],
    email: 'nikita.horshcharuk@gmail.com',
    phone: '',            // hidden while empty — the site is public. Example: '+48 000 000 000'
    location: '',         // optional, e.g. 'Warsaw, Poland'
    links: [
      { label: 'GitHub', url: 'https://github.com/lZolotoy' },
      { label: 'University GitHub', url: 'https://github.com/NureHorshcharukNikita' }
      // { label: 'LinkedIn', url: 'https://www.linkedin.com/in/...' }
    ],
    resumes: [
      // { label: 'Download CV (PDF)', file: 'files/Nikita_Horshcharuk_CV.pdf' }
    ]
  },

  /* ---------- Project categories: used for colours and filters ---------- */
  categories: {
    game:    { label: 'Games',   color: '#6B4EFF' },
    mobile:  { label: 'Mobile',  color: '#0B7F70' },
    desktop: { label: 'Desktop', color: '#2B59C3' },
    web:     { label: 'Web',     color: '#C2410C' },
    backend: { label: 'Backend', color: '#9D174D' }
  },

  /* ---------- Worlds ----------
   * Every world is an icon on the monitor in the room. A project goes to a world by its `sphere` field.
   * Order here = order of the icons. A world without projects is not shown.
   *
   *   id          used in `sphere` and in the link: yoursite/#games
   *   title       name on the screen and in the menu
   *   color       colour of the icon
   *   icon        game, desktop, mobile, web, backend, tower, battle, cinema, hardware, platformer, gym
   *   theme       sky, details and background sound: arcade, circuit, breeze, polar, sunset
   *               (leave out — the site takes one that is still free)
   *   order       optional: ids of the projects that go first, in this order
   *   categories  optional: projects without `sphere` are placed by category
   *
   * Example of one more world — add the line, then write sphere: 'fullstack' in a project:
   *   { id: 'fullstack', title: 'Full-stack', color: '#C2410C', icon: 'web' }
   */
  spheres: [
    { id: 'games',    title: 'Games',    color: '#6B4EFF', icon: 'game',    theme: 'arcade',  categories: ['game'] },
    { id: 'software', title: 'Software', color: '#2B59C3', icon: 'desktop', theme: 'circuit', categories: ['web', 'desktop', 'backend'] },
    { id: 'mobile',   title: 'Mobile',   color: '#0B7F70', icon: 'mobile',  theme: 'breeze',  categories: ['mobile'], order: ['neofit', 'kinolive', 'elevate'] }
  ],

  /* ---------- Projects ----------
   * Template — copy, paste and fill in:
   *
   * {
   *   id: 'my-project',                    // unique, used in links: yoursite/#my-project
   *   title: 'My Project',
   *   subtitle: 'Personal project',
   *   category: 'web',                     // or several: ['web', 'backend']
   *   sphere: 'software',                  // world from the list above, or several: ['software', 'mobile'].
   *                                        // The link yoursite/#my-project opens the first one
   *   focus: { mobile: { world: 'mobile', demo: 'Mobile app', tech: ['Flutter'] } },
   *                                        // optional, for several worlds: another island in that world,
   *                                        // and which demo button and technologies stand out on the card
   *   world: 'web',                        // 3D island: 'web', 'desktop', 'mobile', 'backend', 'game'
   *                                        // (or leave out — it is chosen from the category).
   *                                        // Hand-made ones: tower, towerApp, battle, cinema, hardware, platformer, gym
   *   typeLine: 'Solo web app',            // short line on the small card in the header
   *   status: 'Completed',                 // e.g. 'In development', 'Functional prototype'
   *   role: 'Solo developer',
   *   team: '',                            // e.g. 'Team of 5'
   *   featured: true,                      // show in the card fan at the top (optional)
   *   summary: 'One or two sentences about the project.',
   *   highlights: ['What you built…', 'What you built…'],
   *   note: '',                            // small grey remark under the highlights
   *   tech: ['JavaScript', 'HTML', 'CSS'],
   *   teamTech: [],                        // parts of the stack built by teammates
   *   cover: 'images/my-project/cover.png',
   *   gallery: ['images/my-project/1.png', { src: 'images/my-project/2.png', caption: 'Settings screen' }],
   *   demos: [{ label: 'Demo video', url: 'https://drive.google.com/file/d/…/view' }],
   *   links: [{ label: 'GitHub', url: 'https://github.com/…' }, { label: 'Live site', url: 'https://…' }],
   *   stats: {                             // numbers on the card, e.g. when the code is private.
   *     items: [{ value: '120', label: 'commits' }, { value: '300', label: 'hours' }],
   *     note: 'Source code is private.'    // small remark under the numbers (optional)
   *   }                                    // Show links, stats or both: leave out the field you don't need
   * },
   */
  projects: [
    {
      id: 'elevate',
      sphere: ['software', 'mobile'],
      world: 'tower',
      focus: { mobile: { world: 'towerApp', demo: 'Mobile app', tech: ['Flutter', 'Dart'] } },
      title: 'Elevate',
      subtitle: 'Workplace gamification platform · Software Architecture coursework',
      category: ['web', 'backend', 'mobile'],
      typeLine: 'Workplace gamification',
      status: 'Functional prototype',
      summary: 'Elevate helps teams recognise everyday work such as reviewing code or updating documentation. Each team decides which activities earn points and how members unlock badges and reach new levels.',
      highlights: [
        'Members can check their activity history, see why they earned a badge and compare their progress on the team leaderboard.',
        'The React web portal lets administrators manage teams, users and reward rules.',
        'The web portal and Flutter app share an ASP.NET Core REST API that records activities, checks badge eligibility and updates member levels.',
        'An ESP32 prototype queues events locally for synchronisation with the API.'
      ],
      tech: ['C#', 'ASP.NET Core 8', 'Entity Framework Core', 'SQL Server', 'React', 'TypeScript', 'Flutter', 'Dart', 'ESP32'],
      gallery: [
        { src: 'images/elevate/web-overview.webp', caption: 'Web portal: progress across teams' },
        { src: 'images/elevate/mobile.webp', caption: 'Mobile app: finding a team and team details' },
        { src: 'images/elevate/web-team.webp', caption: 'Web portal: team page with members and their levels' },
        { src: 'images/elevate/iot.webp', caption: 'ESP32 prototype running in a simulator' }
      ],
      demos: [
        { label: 'System overview', url: 'https://drive.google.com/file/d/1hKH9c8J8kY7UtFlEbFX5XqzQB3FL2457/view?usp=drive_link' },
        { label: 'Web app', url: 'https://drive.google.com/file/d/1FhVyHbIOl_IRbFN2Z5AlduO_1amFMeIM/view?usp=drive_link' },
        { label: 'Mobile app', url: 'https://drive.google.com/file/d/15YWLbOWHarUeQNb_mSsxIjQ-_vo6D9VS/view?usp=drive_link' },
        { label: 'IoT device', url: 'https://drive.google.com/file/d/108pfolMzk_Xlj0zN6MMbjLPdJStJIn7r/view?usp=drive_link' }
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/lZolotoy/Elevate' }
      ]
    },
    {
      id: 'inside-the-screen',
      sphere: 'games',
      world: 'battle',
      title: 'Inside the Screen',
      subtitle: 'Unity game project, complex coursework, bachelor’s thesis in progress',
      category: 'game',
      typeLine: 'Solo Unity game',
      status: 'In development',
      role: 'Solo developer',
      summary: 'A 2D game that combines exploration with turn-based deck-building card battles. The playable alpha is ready, and the project continues as my bachelor’s thesis.',
      highlights: [
        'Built the core loop: 2D exploration, item-card pickups, inventory, deck building, enemy encounters and transitions to battle scenes.',
        'Implemented card combat with action points, hand/deck/discard logic, drag-and-drop card play, damage and healing effects, enemy intent display and battle results.',
        'Described cards, enemies, abilities, effects and conditions as ScriptableObject assets in a component-oriented architecture.',
        'Kept player state, inventory, health and the selected deck between scenes with a runtime session system.',
        'Prepared game design and technical documentation, including GDD materials.'
      ],
      tech: ['Unity', 'C#', 'Unity UI', 'TextMeshPro', 'ScriptableObject', 'OOP', 'Git'],
      cover: '',
      gallery: [
        { src: 'images/inside-the-screen/battle.webp', caption: 'Card battle: the enemy shows its next move above its head' },
        { src: 'images/inside-the-screen/exploration.webp', caption: 'Exploring the map and picking up item cards' },
        { src: 'images/inside-the-screen/inventory.webp', caption: 'Inventory and deck building' },
        { src: 'images/inside-the-screen/battle-orc.webp', caption: 'A battle with a stronger enemy' }
      ],
      demos: [
        { label: 'Gameplay demo', url: 'https://drive.google.com/file/d/10c6eAP2BHz8o4eaaC-5fQVbOfi3GQfyd/view?usp=drive_link' }
      ],
      stats: {
        items: [
          { value: '245', label: 'commits' },
          { value: '92', label: 'active days' },
          { value: '60K', label: 'lines of C#' },
          { value: '477', label: 'scripts' }
        ],
        note: 'March – December 2026'
      }
    },
    {
      id: 'kinolive',
      sphere: 'mobile',
      world: 'cinema',
      title: 'KinoLive Cinema Platform',
      subtitle: 'Software Requirements Analysis team coursework',
      category: 'mobile',
      typeLine: 'Team Flutter app',
      status: 'Functional prototype',
      role: 'Developed the entire Flutter mobile client',
      team: 'Team of 5',
      summary: 'A cinema booking and online movie platform for customers and administrators. I developed the entire Flutter mobile client and took part in requirements analysis.',
      highlights: [
        'Developed the Android client in Flutter, including authentication, movie browsing, booking screens and user profiles, connected to the team’s backend API.',
        'Took part in requirements analysis and SRS preparation: user roles, functional and non-functional requirements, constraints and analysis models.',
        'Worked in sprints with a product backlog, task distribution and shared GitHub repositories.'
      ],
      note: 'Some features depended on backend endpoints that were still unfinished when the coursework ended.',
      tech: ['Flutter', 'Dart', 'Android', 'REST API', 'Git', 'Agile/Scrum', 'SRS'],
      teamTech: ['C#', 'ASP.NET Web API', 'Entity Framework', 'SQL Server', 'React.js', 'JavaScript', 'SASS'],
      cover: '',
      gallery: [
        { src: 'images/kinolive/home.webp', caption: 'Now showing and popular movies' },
        { src: 'images/kinolive/movie.webp', caption: 'Movie page' },
        { src: 'images/kinolive/seats.webp', caption: 'Choosing seats' },
        { src: 'images/kinolive/ticket.webp', caption: 'Ticket with a QR code' }
      ],
      demos: [
        { label: 'Mobile app demo', url: 'https://drive.google.com/file/d/1WmTAcEblo9gYUGwuEjaW0a_W7ytWNHxz/view?usp=sharing' }
      ],
      links: [
        { label: 'Mobile repository', url: 'https://github.com/Kino-Live/Mobile' },
        { label: 'GitHub organization', url: 'https://github.com/Kino-Live' }
      ]
    },
    {
      id: 'computer-hardware-store',
      sphere: 'software',
      world: 'hardware',
      title: 'Computer Hardware Store',
      subtitle: 'Databases coursework',
      category: 'desktop',
      typeLine: 'Desktop app on SQL Server',
      status: 'Feature-complete prototype',
      role: 'Solo developer',
      summary: 'A Windows Forms information system for a computer hardware store, connected to Microsoft SQL Server.',
      highlights: [
        'Implemented customer registration and login, catalogue browsing, search, filtering, sorting, shopping cart, checkout and order history.',
        'Added an admin panel for managing store data, plus product comparison, reviews, wishlist and personalised recommendations.',
        'Connected Microsoft SQL Server through ADO.NET and stored wishlist data in local JSON with Newtonsoft.Json.',
        'Generated PDF receipts and price lists with iTextSharp.'
      ],
      tech: ['C#', '.NET Framework 4.7.2', 'Windows Forms', 'ADO.NET', 'Microsoft SQL Server', 'Newtonsoft.Json', 'iTextSharp'],
      cover: '',
      gallery: [
        { src: 'images/computer-hardware-store/catalogue.webp', caption: 'Product catalogue' },
        { src: 'images/computer-hardware-store/filters.webp', caption: 'Filters by price, category, brand and characteristics' },
        { src: 'images/computer-hardware-store/product.webp', caption: 'Product page with characteristics' },
        { src: 'images/computer-hardware-store/checkout.webp', caption: 'Checkout form' }
      ],
      demos: [
        { label: 'Application demo', url: 'https://drive.google.com/file/d/1eE2fUslnEqpeslBnVFWz1rSw97c-b_Xp/view?usp=drive_link' }
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/lZolotoy/ComputerHardwareStore' }
      ]
    },
    {
      id: 'lode-runner',
      sphere: 'games',
      world: 'platformer',
      title: 'Lode Runner Prototype',
      subtitle: 'Object-oriented programming coursework',
      category: 'game',
      typeLine: 'C# game without an engine',
      status: 'Playable prototype',
      role: 'Solo developer',
      summary: 'A playable Lode Runner-style game in C# on .NET 8, with console and GUI versions that share one game core.',
      highlights: [
        'Built the GUI version with SFML.Net and a console version on the same game logic.',
        'Implemented level loading from text files, player movement, gold collection, ladders, teleports, a pause menu, save/load and configurable keyboard controls.',
        'Programmed enemy behaviour with breadth-first search (BFS) pathfinding.'
      ],
      tech: ['C#', '.NET 8', 'SFML.Net', 'OOP'],
      cover: '',
      gallery: [
        { src: 'images/lode-runner/level-1.webp', caption: 'A level in the GUI version' },
        { src: 'images/lode-runner/level-large.webp', caption: 'A larger level with the enemy and teleports' },
        { src: 'images/lode-runner/menu.webp', caption: 'Main menu of the GUI version' },
        { src: 'images/lode-runner/console.webp', caption: 'Console version on the same game logic' }
      ],
      demos: [
        { label: 'GUI demo', url: 'https://drive.google.com/file/d/1JCrPLeN3Ta2GbjbiZzZFqlm8DkJZv1-k/view?usp=drive_link' },
        { label: 'Console demo', url: 'https://drive.google.com/file/d/18xVSgIOqucXbvtIuTR1orYP1E72nCk_v/view?usp=drive_link' }
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/lZolotoy/LodeRunnerPrototype' }
      ]
    },
    {
      id: 'neofit',
      sphere: 'mobile',
      world: 'gym',
      title: 'NeoFit Gym Management Platform',
      subtitle: 'Project Practicum team coursework',
      category: 'mobile',
      typeLine: 'Team Flutter app',
      status: 'Functional prototype',
      role: 'Developed the entire Flutter mobile client',
      team: 'Team of 5',
      summary: 'A gym management and fitness tracking platform for clients, trainers, receptionists and administrators. I developed the entire Flutter mobile client.',
      highlights: [
        'Implemented screens and flows for authentication, profile, workouts, calorie tracking, goals, progress, subscriptions and gym information.',
        'Managed state with Provider and set up centralised routing.',
        'Integrated the client with the team’s ASP.NET Core REST API through Dio/HTTP services.',
        'Worked in a separate mobile repository with branches and commits inside the team’s GitHub organization.'
      ],
      note: 'Some features depended on backend endpoints that were still unfinished when the coursework ended.',
      tech: ['Flutter', 'Dart', 'Provider', 'Dio/HTTP', 'REST API', 'Android', 'Git'],
      teamTech: ['ASP.NET Core Web API', 'Entity Framework Core', 'SQL Server', 'React/Next.js'],
      cover: '',
      gallery: [
        { src: 'images/neofit/home.webp', caption: 'Home screen: membership, goal and schedule' },
        { src: 'images/neofit/trainings.webp', caption: 'Training programmes' },
        { src: 'images/neofit/statistics.webp', caption: 'Weight and calorie history' },
        { src: 'images/neofit/calories.webp', caption: 'Calorie tracking' }
      ],
      demos: [
        { label: 'Mobile app demo', url: 'https://drive.google.com/file/d/1m4p5ZUGTeVITUSxEHpuO5n3p_rUAteVl/view?usp=drive_link' }
      ],
      links: [
        { label: 'Mobile repository', url: 'https://github.com/NURENeoFit/Mobile' },
        { label: 'GitHub organization', url: 'https://github.com/NURENeoFit' }
      ]
    }
  ],

  /* ---------- Skills ----------
   * Items are plain names or { name, level }.
   */
  skills: [
    { group: 'Languages', items: ['C#', 'Dart', 'JavaScript', { name: 'C/C++', level: 'basic' }, { name: 'Java', level: 'basic' }, { name: 'Python', level: 'basic' }, { name: 'PHP', level: 'basic' }] },
    { group: '.NET and desktop', items: ['.NET 8', '.NET Framework', 'ADO.NET', { name: 'Windows Forms', level: 'basic' }, { name: 'WPF', level: 'familiar' }] },
    { group: 'Mobile', items: ['Flutter', 'Provider', 'Dio/HTTP', { name: 'Kotlin', level: 'familiar' }] },
    { group: 'Backend and APIs', items: ['REST APIs', 'CRUD', { name: 'ASP.NET Core', level: 'familiar' }, { name: 'Node.js', level: 'basic' }, { name: 'Express.js', level: 'basic' }, { name: 'Django', level: 'familiar' }] },
    { group: 'Frontend', items: ['HTML', { name: 'CSS', level: 'basic' }, { name: 'React', level: 'basic' }] },
    { group: 'Databases', items: ['Microsoft SQL Server', 'SQLite', { name: 'SQL', level: 'basic' }, { name: 'Entity Framework Core', level: 'basic' }, { name: 'MySQL', level: 'familiar' }] },
    { group: 'Game development', items: ['Unity', 'Unity UI', 'TextMeshPro', 'ScriptableObject', 'SFML.Net', 'Game design documents'] },
    { group: 'Tools', items: ['Git', 'GitHub', 'Visual Studio', 'SQL Server Management Studio', 'Figma', 'AI-assisted coding'] }
  ],

  /* ---------- Education ---------- */
  education: [
    {
      place: 'Kharkiv National University of Radio Electronics (NURE), Kharkiv, Ukraine',
      degree: 'Bachelor’s degree in Software Engineering, Faculty of Computer Science',
      period: 'Fourth-year student, expected graduation 2027'
    }
  ],

  /* ---------- Languages ---------- */
  languages: [
    { name: 'Ukrainian', level: 'Native' },
    { name: 'Russian', level: 'Native' },
    { name: 'English', level: 'B2 (preparing for IELTS)' },
    { name: 'Polish', level: 'B1 comprehension, A1/A2 speaking (one year of formal study)' }
  ],

  /* ---------- Extra sections: add anything here ----------
   * type: 'cards'    → grid of boxes  (items: { title, subtitle, date, text, image, link, linkLabel, tags })
   *       'list'     → simple list    (items: { title, date, text, link, linkLabel })
   *       'timeline' → dated entries  (items: { date, title, subtitle, text })
   *       'text'     → paragraphs     (items: ['Paragraph one', 'Paragraph two'])
   *
   * Examples — remove the // to use:
   *
   * {
   *   id: 'publications', title: 'Publications', type: 'list',
   *   items: [
   *     { title: 'Title of the conference thesis', date: '2026', text: 'Conference name, city', link: 'https://…', linkLabel: 'Read' }
   *   ]
   * },
   * {
   *   id: 'certificates', title: 'Certificates', type: 'cards',
   *   items: [
   *     { title: 'Course name', subtitle: 'Platform', date: '2026', image: 'images/certificates/course.png', link: 'https://…' }
   *   ]
   * },
   */
  sections: [
  ]
};
