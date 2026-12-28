// path — adres w przeglądarce, sectionId — id sekcji, do której zjeżdżamy
const home = { label: 'Strona główna', path: '/', sectionId: 'hero' }
const pricing = { label: 'Pakiety', path: '/pakiety', sectionId: 'pakiety' }
const contact = { label: 'Kontakt', path: '/kontakt', sectionId: 'kontakt' }

export const navLinks = [
  home,
  { label: 'Realizacje', path: '/realizacje', sectionId: 'realizacje' },
  { label: 'Współpraca', path: '/wspolpraca', sectionId: 'wspolpraca' },
  pricing,
  contact,
]

export { home, pricing, contact }
