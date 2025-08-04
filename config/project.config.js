export const projects = {
  OZG: {
    baseUrl: 'https://www.kba-online.de/rrdb/buerger/#/',
    texts: {
      homeHeading: 'R\u00fcckruf-Recherchedatenbank',
      searchButton: 'Suchen'
    },
    urls: {
      contact: 'https://www.kba-online.de/'
    }
  },
  DUB: {
    baseUrl: 'https://example.com/dub/'
  },
  AFS: {
    baseUrl: 'https://example.com/afs/'
  }
};

export function getProjectConfig() {
  const name = process.env.PROJECT || 'OZG';
  return projects[name];
}
