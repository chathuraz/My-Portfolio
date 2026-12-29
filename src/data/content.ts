export const profile = {
  first: 'Chathura',
  last: 'Sajeewa',
  role: 'Associate Software Engineer (Laravel)',
  email: 'sajeewachathura2001@gmail.com',
  phone: '+94 76 872 2695',
  github: 'https://github.com/chathuraz',
  linkedin: 'https://www.linkedin.com/in/chathura-sajeewa',
  cv: '/Chathura-Sajeewa-CV.pdf',
  statement:
    'I build the admin panels clients work in every day, and the interactive campaigns their customers come to play with.',
}

export type Tone = 'vermilion' | 'lilac' | 'cobalt' | 'white'

export type Work = {
  title: string
  kind: string
  text: string
  stack: string
  image: string
  alt: string
  tone: Tone
  live?: string
  study?: string
}

const study = (id: string) => `https://7needle.com/case-studies/${id}`

export const work: Work[] = [
  {
    title: 'Hotel Visitor Management',
    kind: 'Institute of Hospitality, Vision 2030 conference',
    text: 'A visitor’s ID is captured, Gemini reads the details, and they get a registration card with a QR code to scan. I built that flow and the admin that tracks visitors by day.',
    stack: 'Laravel, MySQL, Tailwind CSS, Gemini API',
    image: '/work/hotel.webp',
    alt: 'Registration page for the International Hospitality Leaders’ Conference',
    tone: 'lilac',
    live: 'https://hotel-vms.7needledev.com/',
  },
  {
    title: '3D Lantern Creator',
    kind: 'Maliban, Sri Lankan food brand',
    text: 'A touch-screen kiosk campaign. Visitors decorate a 3D festival lantern panel by panel, turn it around and light it up, all in the browser.',
    stack: 'Laravel, Alpine.js, Three.js / WebGL',
    image: '/work/maliban.webp',
    alt: 'Lantern Creator screen with a 3D lantern frame and a grid of patterns to apply',
    tone: 'vermilion',
    study: study('cs_6a5f4a79577d9_1784629881'),
  },
  {
    title: 'Greeting Card Generator',
    kind: 'SLTMobitel, telecom operator',
    text: 'A holiday campaign in two languages. Pick a quote, get a card with its own link, then share it or browse everyone else’s in the public gallery.',
    stack: 'Laravel, PHP 8.4, MySQL',
    image: '/work/sadaham.webp',
    alt: 'Card generator home page, an illustrated night scene with a full moon',
    tone: 'cobalt',
    study: study('cs_6a5f4b658c70e_1784630117'),
  },
  {
    title: 'Sea-Doo Safari',
    kind: 'Jet ski tours, Sri Lanka',
    text: 'Home, safari packages, gallery, About and Contact, plus the admin settings behind them, built to the client’s brand guidelines.',
    stack: 'Laravel, MySQL, Tailwind CSS',
    image: '/work/seadoo.webp',
    alt: 'Sea-Doo Safari Sri Lanka home page with a jet ski crossing the water',
    tone: 'white',
    live: 'https://seadoosafarisrilanka.lk/',
    study: study('cs_6a5f49e9dfdbc_1784629737'),
  },
  {
    title: 'Krisheret Holdings',
    kind: 'Beret maker and exporter',
    text: 'Took a WordPress template to static HTML, moved it into Laravel, and built the CMS for its home, store, collection, blog and policy pages.',
    stack: 'Laravel, MySQL, Tailwind CSS',
    image: '/work/krisheret.webp',
    alt: 'Krisheret Holdings home page',
    tone: 'vermilion',
    live: 'https://krisheret.com/',
    study: study('cs_6a5f48bdb5077_1784629437'),
  },
  {
    title: 'Alumex AI',
    kind: 'Alumex PLC, aluminium manufacturer',
    text: 'Set up the Laravel project and built the home page, along with the form that collects input for AI-generated architecture images.',
    stack: 'Laravel, MySQL, Tailwind CSS',
    image: '/work/alumex.webp',
    alt: 'Alumex PLC home page',
    tone: 'lilac',
    live: 'https://alumexai.com/',
    study: study('cs_6a5f496ebc39b_1784629614'),
  },
  {
    title: 'Assidua Technologies',
    kind: 'UPS systems and renewable energy',
    text: 'Updated the product catalogue through the admin panel, worked through client revisions and fixed the responsive layout.',
    stack: 'Laravel, MySQL, Tailwind CSS',
    image: '/work/assidua.webp',
    alt: 'Assidua Technologies home page',
    tone: 'cobalt',
    live: 'https://assiduatech.lk/',
    study: study('cs_6a5f4598af8b4_1784628632'),
  },
]

export const roles = [
  {
    title: 'Associate Software Engineer',
    when: 'June 2026 to now',
    points: [
      'Build and maintain production Laravel applications, with custom admin panels and CMS modules for corporate, creative and campaign sites.',
      'Took the hotel visitor system from ID capture and OCR through to QR scanning.',
      'Work remotely with the team and with clients: requirement meetings, progress check-ins and revision rounds, delivered to agreed dates.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    when: 'November 2025 to May 2026',
    points: [
      'Built pages and admin modules for Sea-Doo Safari, Krisheret Holdings and Alumex.',
      'Fixed mobile and navbar issues on Roza Pasta, applied the client’s revisions and delivered the project.',
      'Handled client revisions and responsive fixes for Golden Harvest, and for Find My Painter by JAT.',
    ],
  },
]

export const skills = [
  { label: 'Backend', items: ['PHP', 'Laravel', 'REST APIs', 'Authentication', 'CMS'] },
  { label: 'Frontend', items: ['JavaScript', 'Tailwind CSS', 'Alpine.js', 'Three.js'] },
  { label: 'AI and integrations', items: ['Gemini API', 'ID OCR', 'QR codes', 'Virtual try-on'] },
  { label: 'Databases', items: ['MySQL', 'MongoDB', 'Firebase'] },
  { label: 'Tools', items: ['Git', 'Bitbucket', 'Docker', 'WordPress'] },
  { label: 'Also comfortable with', items: ['Flutter', 'Python', 'Java', 'Kotlin', 'React', 'Next.js'] },
]

export const projects: { title: string; text: string; meta: string; href?: string }[] = [
  {
    title: 'Legalweb',
    text: 'Find a lawyer, book a video consultation, ask an AI legal questions. I built the Flutter UI and the AI integration.',
    meta: 'Group project. Flutter, Firebase, Gemini API',
    href: 'https://github.com/chathuraz/legal_web',
  },
  {
    title: 'Student Enrolment',
    text: 'Enrolment and degree tracking for the Postgraduate Faculty. I built the payments page and PDF uploads.',
    meta: 'Group project. Laravel, MySQL',
    // No link: github.com/Sachindu-Nethmin/FOG-SM is not public.
  },
  {
    title: 'ViMusic',
    text: 'Contributed a Material 3 redesign with a card-based layout to the open source Android player.',
    meta: 'Open source. Kotlin, Jetpack Compose',
    href: 'https://github.com/chathuraz/ViMusic',
  },
  {
    title: 'Blog application',
    text: 'A responsive blog with dynamic routing and its own admin panel.',
    meta: 'Solo. Next.js 15, MongoDB, Tailwind CSS',
    href: 'https://github.com/chathuraz/next-blog-app',
  },
]

export const moreProjects = [
  { title: 'Solid Weddings Photography', href: 'https://github.com/Sachindu-Nethmin/solidweddings' },
  { title: 'Banking Network Architecture', href: 'https://github.com/chathuraz/Banking-Network-Architecture' },
  { title: 'Network Diagnostic Tool', href: 'https://github.com/chathuraz/Network-Diagnostic-Tool' },
]

export const education = [
  {
    title: 'BSc (Hons) in Computing and Information Systems',
    place: 'Sabaragamuwa University of Sri Lanka',
    when: 'August 2023 to now',
  },
  {
    title: 'G.C.E. Advanced Level, Physical Science',
    place: 'Ruhunu Vijayaba National College',
    when: '2021',
  },
]

export const awards = [
  { title: 'Netcom finalist, top 10 teams', when: '2024 and 2025' },
  { title: 'SLIIT CODEFEST Merit Award', when: '2024 and 2025' },
]

export const volunteering = [
  'IEEE Day 2024 organising committee',
  'CoderDojo mentor, STEMUP Foundation',
  'ITECH 2.0 exhibition volunteer',
]

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`

export const certificates = [
  { name: 'Docker Essentials, IBM', href: drive('14k5ynNzggDGcd1WKGDeyfIXLt6HMYqJl') },
  {
    name: 'Data Science Foundations, Level 1',
    href: 'https://www.credly.com/badges/8ecfcf87-8a5e-463d-8ecc-9700b02e2a3f/linked_in_profile',
  },
  { name: 'IEEE WCET', href: drive('1-SpE6imdMksOa3a9SJcCF3ODTGI9nBSR') },
  { name: 'Python, University of Moratuwa', href: drive('1G_d-fVbRz6Wnk8VEV5dXLtY4VH2AvQt2') },
  { name: 'Web Design, University of Moratuwa', href: drive('1Ij7szAWg6j5TqCR47QSxOyw9fpNK4th9') },
  { name: 'CODEFEST 2025 Netcom Merit', href: drive('1yBedCwvbFew_eLS6LF-IVhbTXm368grn') },
  { name: 'CODEFEST 2024 Netcom Merit', href: drive('13vs7R64M19hEiEdptp2MdlEBiRPxtBf5') },
  { name: 'AWS Serverless CI/CD', href: drive('1YmJ3oj9zQG7GUzghXVMh6mWRc8Qo7j6j') },
  { name: 'AWS Q Developer', href: drive('1HWIRKbUqXTOL1_2Pn0kfwpwCwicEApUc') },
  {
    name: 'Data Privacy Fundamentals',
    href: 'https://courses.cognitiveclass.ai/certificates/0e24f3b9a70d46bcb521d659563a1a0d',
  },
  { name: 'Introduction to MERN', href: drive('13fgDgt4MNp7JiQ6kT5m8lC3bCz4CLDGa') },
  { name: 'HackerRank Python', href: drive('1V4q-Y9dFKzTVNqq-4_Bmq7pZhFpu3aXa') },
  { name: 'HackerRank Java', href: drive('1JRUwU49rK3_b4v366H3bSHAZ7qrzlfnG') },
  { name: 'HackerRank CSS', href: drive('1eSA4fQLx742pNJXQ3fCWmtYnQjT24Jk-') },
  { name: 'LEVELSTART game design', href: drive('1nG22Pul385jWDXqMTP3NVd0r1QHT1UtY') },
]
export const allCertificates =
  'https://drive.google.com/drive/folders/176-aRsghdQqbzvHJVrcZkNu2TCrSD2dH?usp=sharing'
