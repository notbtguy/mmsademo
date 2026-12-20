// Portraits the association supplied for committee members who are not office
// bearers. The leadership page looks a member up by the name printed on their
// card; anything not listed here keeps the initials/logo placeholder.
const BASE = 'https://br-patient-dust-be7rccvc.storage.c-9.us-east-2.aws.neon.tech/msma-media'

const PHOTOS: Record<string, string> = {
  'ganesh musale': `${BASE}/ganesh-musale.jpg`,
  'anurag v': `${BASE}/anurag-vantmutte.jpg`,
  'anurag vantmutte': `${BASE}/anurag-vantmutte.jpg`,
  'chinmay bhude': `${BASE}/chinmay-bhude.jpg`,
  'sanskar changan': `${BASE}/sanskar-changan.jpg`,
  'aryan soni': `${BASE}/aryan-soni.jpg`,
  'rishabh mishra': `${BASE}/rishabh-mishra.jpg`,
  'rudranil chowdhury': `${BASE}/rudranil-chowdhury.jpg`,
  'pooja erandole': `${BASE}/pooja-erandole.jpg`,
  'yati jain': `${BASE}/yati-jain.jpg`,
  'onkar hole': `${BASE}/Onkar Hole Nashik Division Head-52043bb9-695b5a2b.jpg`,
  'pavan satarkar': `${BASE}/PAVAN SATKAR (NAGPUR DIV VICE-COORDINATOR)-14387ea3-27eaf2d8.jpg`,
  'pavan satkar': `${BASE}/PAVAN SATKAR (NAGPUR DIV VICE-COORDINATOR)-14387ea3-27eaf2d8.jpg`,
  // Two different people share this name on the leadership page, so this one is
  // keyed by name and post to keep the photo off the Solapur district row.
  'arham mehta|vice coordinator pune': `${BASE}/arham-mehta-face.jpg`,
}

function key(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
}

export function committeePhotoUrl(name: string, designation?: string | null): string | null {
  const byRole = designation ? PHOTOS[`${key(name)}|${key(designation)}`] : undefined
  return byRole ?? PHOTOS[key(name)] ?? null
}
