/*
  Kyle's apps, shown on /apps/ in this order. To add one, copy an entry.
  Moved here from kylepace.net on November 8, 2026 (kylepace.net/apps/ redirects here).

  - platforms: each place the app runs. status is live, beta or coming-soon; add url when
    there's somewhere to go. store: 'app-store' shows Apple's official badge, which links
    once status is live and there's a url. store: 'testflight' shows our own TestFlight
    badge (Apple has no official one) linking to the public TestFlight url; the badge names
    the devices (name) and a line under it says what TestFlight is.
  - icon: a square image in public/apps/ (leave it out to show the app's initial). A drawing
    sits on the app's accent tile; set iconFill when it's the app's real App Store icon, so it
    fills the tile edge to edge as it does on a Home Screen.
  - imageAlt: describes the home page screenshot of the app's site (src/assets/apps/<id>.png,
    made by scripts/screenshot-projects.py) for anyone who can't see it.
  - kind: the small label over the app's name on the home page shelf. Leave it out to show
    "app"; set it when the app is more than that (Seattle Grocery Deals is also a full website).
  - lab: the slug in src/data/projects.ts when the app is also listed as a lab. The home page
    shelf then shows the lab's card only, so the same thing doesn't appear twice.
  - caseStudy: the full kylepace.net address of its case study. Add it once the case study
    is published there; until then nothing shows.
*/
export type AppStatus = 'live' | 'beta' | 'coming-soon';

export interface App {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  icon?: string;
  /** The icon is the app's finished square app icon: show it edge to edge. */
  iconFill?: boolean;
  /** Describes the screenshot in src/assets/apps/<id>.png. */
  imageAlt?: string;
  /** An accent name from kp-design's tokens.css. */
  accent: string;
  /** Shelf label on the home page; defaults to 'app'. */
  kind?: string;
  platforms: { name: string; status: AppStatus; url?: string; label?: string; store?: 'app-store' | 'testflight' }[];
  /** Also listed as this lab in src/data/projects.ts; the home shelf shows only the lab. */
  lab?: string;
  caseStudy?: string;
}

export const apps: App[] = [
  {
    id: 'seattle-grocery-deals',
    name: 'Seattle Grocery Deals',
    tagline: 'Seattle grocery sales, sorted. Updated as each new flyer comes out.',
    summary:
      'The latest deals from Seattle’s Asian markets, seafood shops and co-ops in one place, with the standouts first. Search forgives typos and knows that scallions are green onions.',
    icon: '/apps/seattle-grocery-deals.png',
    iconFill: true,
    imageAlt:
      'The top of the This week page on a deep blue background: a line about the week’s deals, a search box, store filters and a “Fresh off the press” note from a crow.',
    accent: 'evening',
    kind: 'app + website',
    platforms: [
      { name: 'Web', status: 'live', url: 'https://seattlegrocery.deals', label: 'seattlegrocery.deals' },
      {
        name: 'iPhone and iPad',
        status: 'beta',
        url: 'https://testflight.apple.com/join/NbQ9pXvw',
        store: 'testflight',
      },
    ],
  },
  {
    id: 'recipe-aha',
    name: 'Recipe Aha!',
    tagline: 'Find a dish from independent cooks worth knowing.',
    summary:
      'One search across a hand-picked group of independent cooks, from The Woks of Life and Hot Thai Kitchen to Smitten Kitchen. Search by dish, by what you have or by creator, and every recipe opens on the cook’s own site, with ways to back them.',
    icon: '/apps/recipe-aha.png',
    iconFill: true,
    // Tangerine is the kp-design accent closest to the app icon's orange.
    accent: 'tangerine',
    kind: 'app + website',
    lab: 'recipe-search',
    platforms: [
      { name: 'Web', status: 'live', url: 'https://recipeaha.com/', label: 'recipeaha.com' },
      // The public TestFlight link, waiting on Apple's beta review. Once it's approved, change
      // status to 'beta' and the TestFlight badge appears (the label only shows until then).
      {
        name: 'iPhone',
        status: 'coming-soon',
        url: 'https://testflight.apple.com/join/MxqhVJwM',
        store: 'testflight',
        label: 'TestFlight beta coming soon',
      },
    ],
  },
  {
    id: 'henwood',
    name: 'Henwood',
    tagline: 'Your pantry, your recipes, one friendly hen keeping track.',
    summary:
      'Keep track of what’s in your kitchen, save recipes from anywhere, and find out what you can cook with what you have. Just say what changed (“out of eggs, low on rice”), or ask Siri while your hands are full.',
    icon: '/apps/henwood.svg',
    imageAlt: 'A round brown hen above the word Henwood in a big serif and the line “Your pantry, your recipes, one friendly hen keeping track.”',
    accent: 'sage',
    platforms: [
      { name: 'Web', status: 'live', url: 'https://henwood.app', label: 'henwood.app' },
      { name: 'iPhone, iPad and Mac', status: 'coming-soon', store: 'app-store' },
    ],
  },
];
