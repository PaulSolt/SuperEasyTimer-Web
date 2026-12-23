/**
 * Central site configuration. Drop real values here as they arrive.
 * Most TODO assets from the brief funnel through this file.
 */
const appStoreUrl = 'https://apps.apple.com/us/app/super-easy-timer/id1353137878';

export const site = {
  name: 'Super Easy Timer',
  // One-line promise. Kept within the 2.0 product-truth guardrails:
  // "stays visible over full screen apps and presentations".
  tagline: 'A countdown timer that stays visible over full screen apps and presentations.',
  description:
    "Super Easy Timer is a Mac countdown timer you start by typing \"5 min\". Show it full screen, float it on top, or keep it in the menu bar. It stays visible over full screen apps and presentations like Keynote and PowerPoint. Free.",
  url: 'https://supereasytimer.com',

  // Download links.
  // Provided in the brief.
  // Canonical US listing URL (slug verified via the iTunes lookup API; this
  // exact form returns HTTP 200 with no redirect — the condensed
  // /app/id1353137878 and the bare slug URL both 301 here). Country-relative
  // URLs split link authority across regional listings; this consolidates it.
  macAppStoreUrl: `${appStoreUrl}?mt=12`,
  // TODO: Windows download link (after launch). Leave null to render "coming soon".
  windowsDownloadUrl: null as string | null,

  // Minimum supported macOS version (new releases target this and up).
  minMacOS: '15',

  // Social proof (from the App Store: "Loved by Mac users. 4.7 stars").
  rating: '4.7',

  // Real Mac App Store reviews (verbatim excerpts), selected from the full set.
  // Refresh with Paul's CLI:
  //   app-store-reviews --app-id 1353137878 --sort both --pages 10 --output reviews.csv
  reviews: [
    {
      quote:
        'I used it as a timer for a forum with political candidates and it made a huge difference. The numbers are clear, the interface intuitive, and it absolutely delivered.',
      author: 'dmgilbert',
    },
    {
      quote:
        "The ability to enter time works better than any other timer I've tried (10, 10m, 2pm, add 1 hour, 2m). It's nice to have the options for a floating window or menu bar icon.",
      author: 'axs221',
    },
    {
      quote:
        'I love how easy it is to use, how simple it looks, how effortlessly it starts, and how effective it is at focusing.',
      author: 'Wally 293949',
    },
    {
      quote:
        'I absolutely love these bespoke pieces of software that do one thing extremely well. I enjoy having it right at the top of my screen and it works beautifully.',
      author: 'michaelwall-sfm',
    },
    {
      quote: 'Having the ability to input times in various formats and it just works is so nice.',
      author: 'Compcaddy',
    },
    {
      quote:
        "I'm using it daily to keep my schedule. It is simple and just works. You will get more stuff done in less time!",
      author: 'Harry Stuckler',
    },
  ],

  // Contact / support. Goes to Paul's support inbox.
  contactEmail: 'Paul@SuperEasyApps.com',
};

export type SiteConfig = typeof site;

// Short, stable Apple campaign tokens for individual articles.
const articleCampaigns: Record<string, string> = {
  'menu-bar-timer-mac': 'web-menu-bar',
  'multiple-timers-mac': 'web-multi-mac',
  'drag-to-set-timer-mac': 'web-drag-mac',
  'hide-timer-window-mac': 'web-hide-mac',
  'iphone-timer-lock-screen': 'web-iphone-lock',
  'ipad-presentation-timer': 'web-ipad-stage',
  'iphone-timer-over-a-recipe': 'web-recipe',
  'iphone-duo-rehearsal-timer': 'web-duo-rehearsal',
  'iphone-interval-timer-work-rest': 'web-intervals',
  'iphone-focus-timer-on-desk': 'web-desk-focus',
  'iphone-duo-timer-postures': 'web-duo-postures',
};

// Share one App Store campaign token across all link placements on a page.
// Keep related routes together so the campaign can reach Apple's reporting threshold.
function appStoreCampaign(pathname: string): string {
  const [, section, article] = pathname.split('/');
  switch (section) {
    case '':
      return 'website-home';
    case 'iphone':
      return 'website-iphone';
    case 'ipad':
      return 'website-ipad';
    case 'iphone-duo':
      return 'website-duo';
    case 'blog':
      return articleCampaigns[article] ?? 'website-guides';
    case 'presentation-timer':
      return 'website-guides';
    case 'timer':
      return 'website-timer';
    case 'download':
      return 'website-download';
    default:
      return 'website-other';
  }
}

export function appStoreCampaignUrl(pathname: string, platform: 'mac' | 'ios' = 'mac'): string {
  const url = new URL(platform === 'ios' ? `${appStoreUrl}?mt=8` : site.macAppStoreUrl);
  url.searchParams.set('pt', '331920');
  url.searchParams.set('ct', appStoreCampaign(pathname));
  return url.href;
}

// ---- Support mailto links --------------------------------------------------
// Prefilled subject + body so emails arrive with the details needed to help.
// The web can't read the installed app's version, so the template asks for it.

function mailto(subject: string, body: string): string {
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return `mailto:${site.contactEmail}?${query}`;
}

const supportBody = `Hi Paul,

Here’s what happened with my timer:



— Details that help me help you (fill in what you can) —
App version:
Device model:
Operating system version:
`;

const featureRequestBody = `Hi Paul,

I'd love to see:



Why it would help me:



Thanks!
`;

/** mailto link for support requests, with a prefilled details template. */
export const supportMailto = mailto('Super Easy Timer — Support', supportBody);

/** mailto link for feature requests. */
export const featureRequestMailto = mailto(
  'Super Easy Timer — Feature request',
  featureRequestBody,
);
