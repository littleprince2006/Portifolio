/* Shared by every page: your details, projects, header and footer. Edit content here. */
tailwind.config = { theme: { extend: { fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] } } } };

const NAME = 'Abdulqodir Olaitan Soladoye', SHORT = 'Abdulqodir Soladoye', INITIALS = 'AS', ROLE = 'Frontend Developer';
const EMAIL = 'abdulqodirolaitansoladoye@gmail.com';
const DISCORD = '@itzlprince';
const LINKS = {
  GitHub: 'https://github.com/littleprince2006',
  X: 'https://x.com/itz_lprince',
  Telegram: 'https://t.me/ItzLprince'
  // LinkedIn: 'https://www.linkedin.com/in/your-profile',   <- add this line when your LinkedIn is ready
};
const NAV = [['Home', 'index.html'], ['Work', 'work.html'], ['Contact', 'contact.html']];
const GH = 'https://github.com/littleprince2006/';

// featured: true -> shown on the home page. Order here = order on the site.
const PROJECTS = [
  { id: 'hospital', featured: true, name: 'Golden Hospital Website', repo: 'Hospital', kind: 'Multi-page site', stack: ['HTML', 'CSS', 'Forms'], pages: 6,
    blurb: 'A six-page hospital website with booking and contact forms.',
    what: 'A concept website for a fictional hospital, built page by page and then redesigned into a clean, professional layout.',
    built: ['Six linked pages: home, about, services, doctors, appointment and contact', 'Appointment and contact forms with required-field validation',
      'A doctors table that turns into one card per doctor on phones', 'The same header, navigation and footer on every page'],
    live: 'https://hospital-lprince.vercel.app' },
  { id: 'urano', featured: true, name: 'Urano', repo: 'Urano', kind: 'Landing page', stack: ['HTML', 'CSS', 'JavaScript'], pages: 1,
    blurb: 'A responsive SaaS landing page with a mobile menu.',
    what: 'A landing page for a UI design kit, built from a design into working code.',
    built: ['Hero, partner logos, feature sections, pricing plans and footer', 'A hamburger menu on phones, driven by JavaScript', 'A layout that adapts from phone to laptop without sideways scrolling'],
    live: 'https://urano-kappa.vercel.app' },
  { id: 'logoipsum', featured: true, name: 'Logoipsum', repo: 'Logoipsum', kind: 'Landing page', stack: ['HTML', 'CSS', 'JavaScript'], pages: 1,
    blurb: 'A subscription-business landing page with a pricing section.',
    what: 'A product landing page with illustrated sections and a plan comparison.',
    built: ['Hero, customer logo row and illustrated feature sections', 'Benchmarks, pricing audit and retention audit highlights', 'A three-plan pricing area with a yearly and monthly toggle'],
    live: 'https://logoipsum-root.vercel.app' },
  { id: 'calculator', featured: true, name: 'Responsive Calculator', repo: 'Calculator', kind: 'Web app', stack: ['Tailwind CSS', 'JavaScript'], pages: 1,
    blurb: 'A calculator that adapts to phones, tablets and laptops.',
    what: 'A calculator that shows the whole equation on one line, the way a Casio does, and follows the correct order of operations.',
    built: ['Order of operations: 2 + 3 × 4 gives 14', 'C deletes step by step, AC clears everything', 'Percent stays visible in the equation until you press equals',
      'A history panel and full keyboard support', 'Separate layouts for phones, tablets and laptops'],
    live: 'https://calculator-tau-woad-77.vercel.app' },
  { id: 'food', featured: false, name: 'Food Webflow', repo: 'Food-webflow', kind: 'Multi-page site', stack: ['HTML', 'Bootstrap', 'JavaScript'], pages: 6,
    blurb: 'A six-page restaurant website with a menu and reservations.',
    what: 'A restaurant website built from a design, with a menu, a reservation form and an order page.',
    built: ['Six linked pages: home, welcome, menu, contact, achievements and order', 'A menu with dish categories and order buttons', 'A reservation form and a customer reviews section'],
    live: 'https://food-webflow.vercel.app' },
  { id: 'realestate', featured: false, name: 'Logoipsum Real Estate', repo: 'Logoipsum-advance-', kind: 'Landing page', stack: ['HTML', 'CSS'], pages: 1,
    blurb: 'A real-estate landing page with property search and listings.',
    what: 'A longer landing page for a property company, with listings and testimonials.',
    built: ['A large hero with an image overlay', 'Property search filters and a six-card listing grid', 'Testimonials and a closing call to action'],
    live: 'https://logoipsum-advance.vercel.app' }
];
PROJECTS.forEach(p => p.code = GH + p.repo);

const TOOLS = ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Git & GitHub', 'Vercel'];

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const chips = a => a.map(s => `<span class="rounded-md bg-stone-100 px-2 py-1 text-xs font-semibold dark:bg-stone-800">${s}</span>`).join('');
const host = u => u.replace(/^https?:\/\//, '');

function mountShell(active) {
  const link = ([t, h]) => `<a href="${h}" ${t === active ? 'aria-current="page"' : ''} class="rounded-full px-4 py-1.5 text-sm font-semibold transition ${t === active
    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'hover:bg-white dark:hover:bg-stone-800'}">${t}</a>`;
  $('site-header').innerHTML = `
    <header class="flex flex-wrap items-center gap-x-4 gap-y-3 py-5">
      <a href="index.html" class="flex items-center gap-3">
        <span class="grid h-10 w-10 place-items-center rounded-xl bg-stone-900 text-sm font-extrabold text-white dark:bg-stone-100 dark:text-stone-900">${INITIALS}</span>
        <span><span class="block font-extrabold leading-tight">${SHORT}</span><span class="block text-xs text-stone-500 dark:text-stone-400">${ROLE}</span></span></a>
      <nav class="order-last flex w-full gap-1 sm:order-none sm:ml-6 sm:w-auto" aria-label="Main">${NAV.map(link).join('')}</nav>
      <a href="${LINKS.GitHub}" class="ml-auto rounded-full border border-stone-300 px-4 py-1.5 text-sm font-bold transition hover:bg-white dark:border-stone-700 dark:hover:bg-stone-800">GitHub ↗</a>
    </header>`;
  $('site-footer').innerHTML = `
    <footer class="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 py-6 text-sm text-stone-500 dark:border-stone-800">
      <p>© ${new Date().getFullYear()} ${NAME}</p>
      <p class="flex gap-4">${Object.entries(LINKS).map(([k, v]) => `<a class="font-semibold hover:text-orange-500" href="${v}">${k}</a>`).join('')}</p>
    </footer>`;
}