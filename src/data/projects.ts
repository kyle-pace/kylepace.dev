import type { Status } from 'kp-design/components/StatusBadge.astro';

/*
  Every experiment listed on the home page. Each one lives in its own repo and deploys
  its own Worker, mounted at kylepace.dev/<slug>/ (README: "Adding a project").
  Adding an entry here only lists it; the project's own route is what serves it.
*/
export interface Project {
  /** The path it lives at: kylepace.dev/<slug>/ */
  slug: string;
  title: string;
  /** One or two sentences: what it is and what you can do with it. Shown on /labs/. */
  summary: string;
  /** One short line for the home page preview. Falls back to the summary. */
  blurb?: string;
  status: Status;
  /** An accent name from tokens.css (violet, sky, tangerine, ...). */
  accent: string;
  /** Month it started, like "November 2026". */
  started: string;
  /** The GitHub repo, as owner/name. */
  repo: string;
  /**
   * Describes the card's screenshot (src/assets/projects/<slug>.png, made by
   * scripts/screenshot-projects.py) for anyone who can't see it.
   */
  imageAlt?: string;
  /**
   * Where it lives, when it has outgrown kylepace.dev/<slug>/ for its own domain (Recipe Aha!,
   * recipeaha.com) or moved into another project (World cuisine, cookreference.com/globe/). The
   * slug stays as its id for the ship log and activity.
   */
  url?: string;
}

/** A project's address: its own domain if it has one, else kylepace.dev/<slug>/. */
export const projectHref = (p: Pick<Project, 'slug' | 'url'>) => p.url ?? `https://kylepace.dev/${p.slug}/`;

export const projects: Project[] = [
  {
    slug: 'watch',
    title: 'Music feed',
    blurb: 'DJ sets, live sessions and places to listen to music on the web.',
    summary:
      'A music homepage with only what I picked: 24/7 streams to put on, DJ sets and live sessions from the YouTube channels I actually watch, and a Radio dial of stations and mix archives beyond YouTube, from Radio Garden to KEXP and NTS. Everything on YouTube plays right on the page.',
    status: 'in-progress',
    accent: 'coral',
    started: 'December 2026',
    repo: 'kyle-pace/video-feed',
    imageAlt:
      'Music feed in dark mode: links to Listen, DJ sets, Live sessions, Learn music and Radio dial above an On air row of live music streams, each with a red Live lamp.',
  },
  {
    slug: 'cooking-reference',
    title: 'Cooking Reference',
    blurb: 'How to cook well without a recipe, for home cooks.',
    summary:
      'How to cook well without a recipe. Knife skills and other techniques with the best places to learn them, coffee by weight, 33 classic ratios with a calculator, 40 blends and sauces, and what goes with what across thousands of recipes.',
    status: 'in-progress',
    accent: 'pink',
    started: 'November 2026',
    repo: 'kyle-pace/cooking-reference',
    // Its own site at cookreference.com since 2026-12-10 (cooking.kylepace.net from
    // 2026-11-29, turned off without redirects).
    url: 'https://cookreference.com/',
    imageAlt:
      'The Cooking Reference home page: its name, links to Techniques, Cuisines, Ingredients, Ratios and more, and a big serif question, “What do you want to cook, make or do?”, over a search box.',
  },
  {
    slug: 'skill-tree',
    title: 'Career skill tree',
    blurb: 'My career drawn as an RPG skill tree.',
    summary:
      'A UX bootcamp, product management, an MBA and a spin-off, drawn as an RPG skill tree. Pick a track, inspect a skill, or replay the whole career year by year.',
    status: 'in-progress',
    accent: 'violet',
    started: 'November 2026',
    repo: 'kyle-pace/skill-tree',
    imageAlt:
      'Three small skill trees, Hospitality, Project to Product and Design, drawn in orange, blue and pink on blueprint graph paper under the heading All tracks.',
  },
  {
    slug: 'world-cuisine',
    // Its globe lives in Cooking Reference (cookreference.com/globe/) since 2026-12-06, which
    // the card links to. kylepace.dev/world-cuisine/ still forwards to Recipe Aha!'s Explore.
    url: 'https://cookreference.com/globe/',
    title: 'World cuisine',
    blurb: 'The world’s cuisines and dishes on one globe.',
    summary:
      'Wikipedia’s 600-plus cuisines and their dishes on one globe. Search an ingredient to see where in the world it’s cooked with, follow a dish to where it’s from, and find recipe sites and cookbooks to start cooking. It now lives in Cooking Reference, as its globe.',
    status: 'in-progress',
    accent: 'tangerine',
    started: 'November 2026',
    // The repo kept its first name when the experiment was renamed World cuisine.
    repo: 'kyle-pace/cuisine-explorer',
    imageAlt: 'A dark globe turned to Europe, Africa and the Middle East, its countries colored by continent.',
  },
  {
    slug: 'world-transit',
    title: 'World transit',
    blurb: 'Every transit route on Earth, on one globe, live.',
    summary:
      'Every bus, train, tram and ferry route with an open schedule, 675,000 of them in 158 countries, on one globe you can spin and zoom into a single street, with vehicles moving live in over 750 cities and regions.',
    status: 'in-progress',
    accent: 'sky',
    started: 'November 2026',
    repo: 'kyle-pace/world-transit',
    imageAlt:
      'A close view of a dark globe over the North Atlantic, with Europe thick with colored transit lines and more along the US East Coast.',
  },
  {
    slug: 'recipe-search',
    // Findish until 2026-11-29, when it became Recipe Aha! at recipeaha.com.
    url: 'https://recipeaha.com/',
    title: 'Recipe Aha!',
    blurb: 'One search box for the recipe sites I trust.',
    summary:
      'One search box across the recipe sites and YouTube channels of the cooks I learn from, from a small index of my own. Search by dish, by what you have or by creator; every result opens on the creator’s site.',
    status: 'in-progress',
    accent: 'mint',
    started: 'November 2026',
    repo: 'kyle-pace/findish',
    imageAlt:
      'The Recipe Aha! wordmark over a search box holding a creator, “ginger” and “tofu” as tags, with Filters and a count of the recipes that use both.',
  },
  {
    slug: 'live-earth',
    title: 'Live Earth',
    blurb: 'The whole planet, live, from five weather satellites.',
    summary:
      'The newest pictures from five weather satellites spaced around the equator, as big as your screen allows: the whole Earth from any of them, or one of 40 regions from Alaska to Australia. Leave it open on a spare screen, or play back the last 12 hours.',
    status: 'in-progress',
    accent: 'sunshine',
    started: 'November 2026',
    repo: 'kyle-pace/live-earth',
    imageAlt:
      'The whole Earth from over the Americas, swirled with cloud, on a black screen.',
  },
];
