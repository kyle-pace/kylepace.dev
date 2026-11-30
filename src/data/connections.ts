import { projects, projectHref } from './projects';

/*
  The repos whose approved outside hosts are listed on /connections/. Every
  experiment in projects.ts is included automatically; these are the sites and
  projects that aren't (yet) listed there. Only public repos work, since the list
  is read from GitHub when the site builds.
*/
const others = [
  { name: 'kylepace.dev', repo: 'kyle-pace/kylepace.dev', url: 'https://kylepace.dev/' },
  // Private repo, so kylepace.net publishes its own list.
  {
    name: 'kylepace.net',
    repo: 'kyle-pace/kylepace.net',
    url: 'https://kylepace.net/',
    listUrl: 'https://kylepace.net/allowed-hosts.txt',
  },
  // Recipe Aha! (Findish until 2026-11-29) publishes its own list too.
  {
    name: 'Recipe Aha!',
    repo: 'kyle-pace/findish',
    url: 'https://recipeaha.com/',
    listUrl: 'https://recipeaha.com/allowed-hosts.txt',
  },
];

export const connectionSources = [
  ...others,
  ...projects
    .filter((p) => !others.some((o) => o.repo === p.repo))
    .map((p) => ({ name: p.title, repo: p.repo, url: projectHref(p) })),
];
