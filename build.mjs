import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const root = new URL('.', import.meta.url).pathname.replace(/^\/(.:)/, '$1');
const dist = join(root, 'dist');
const origin = 'https://grow-with-sujita.flutedjay128.chatgpt.site';

const services = [
  {
    slug: 'digital-marketing-strategy', number: '01', category: 'strategy', title: 'Digital Marketing Strategy',
    short: 'Decide where to focus your marketing based on your goals, audience, and budget. Get a clear plan for what to do first and what to measure.',
    intro: 'A focused strategy helps you choose what matters now, what can wait, and what progress should look like.',
    focus: 'I translate your goals, audience, and budget into a practical plan that connects priorities, channels, and measurement.',
    forWho: 'Business owners who feel pulled in too many directions and need a clear marketing roadmap.',
    deliverables: [['Current-state review', 'A practical look at your existing marketing.'], ['Audience direction', 'Needs, questions, and decision context.'], ['Channel priorities', 'Where to focus time and budget.'], ['Action roadmap', 'Sequenced next steps and useful measures.']]
  },
  {
    slug: 'paid-advertising', number: '02', category: 'growth', title: 'Paid Ads',
    short: 'Plan paid campaigns around a specific goal. Choose where to advertise, set a budget, develop ad ideas, and track how your campaigns perform.',
    intro: 'Paid campaigns work best when the goal, channel, budget, message, and measurement plan are clear before launch.',
    focus: 'I help plan paid campaigns across suitable advertising channels, with each decision connected to a specific business goal.',
    forWho: 'Businesses considering paid promotion and looking for a structured campaign plan before they spend.',
    deliverables: [['Campaign goal', 'Define the action the campaign should support.'], ['Channel and budget plan', 'Choose where to advertise and how to allocate spend.'], ['Creative direction', 'Develop useful message and visual ideas.'], ['Performance tracking', 'Choose the signals that guide the next decision.']]
  },
  {
    slug: 'search-engine-optimization', number: '03', category: 'discovery', title: 'SEO',
    short: 'Find out what people search for when they need your services. Use those insights to improve page titles, headings, and content so your website is easier to find.',
    intro: 'SEO works best when useful content, sound structure, and genuine audience intent move together.',
    focus: 'I help clarify how people search for what you offer, organize your pages around those needs, and identify practical on-page improvements.',
    forWho: 'Small businesses that want their useful pages and services to be easier to discover through search.',
    deliverables: [['Search intent map', 'Priority queries connected to real audience needs.'], ['On-page review', 'Titles, headings, copy, and internal linking guidance.'], ['Content opportunities', 'Useful topics with a clear role in the journey.'], ['Measurement plan', 'Signals to watch as visibility develops.']]
  },
  {
    slug: 'facebook-ads', number: '04', category: 'growth', title: 'Facebook Ads',
    short: 'Plan Facebook campaigns to promote an offer, reach new customers, or generate inquiries. Define your audience, develop ad copy and creative, and review campaign performance.',
    intro: 'Facebook campaigns work best when the offer, audience, creative, destination, and learning goal are planned together.',
    focus: 'I help structure Facebook campaigns around a clear goal, relevant audience, useful creative, and reporting that supports better decisions.',
    forWho: 'Businesses preparing to advertise on Facebook or improve the structure of an existing campaign.',
    deliverables: [['Audience planning', 'Define who the campaign needs to reach and why.'], ['Ad copy and creative', 'Plan messages, formats, and visual angles.'], ['Campaign setup', 'Organize objectives, ad sets, ads, and destinations.'], ['Performance review', 'Review the signals that guide the next decision.']]
  },
  {
    slug: 'content-marketing', number: '05', category: 'visibility', title: 'Content Marketing',
    short: 'Turn customer questions into useful articles and posts. Build a content plan around topics your audience cares about and a schedule you can keep up with.',
    intro: 'Good content connects the questions your audience asks with what your business is ready to offer.',
    focus: 'The work begins with customer questions, then develops useful topics, formats, and a publishing rhythm you can maintain.',
    forWho: 'Business owners with useful knowledge to share who need a practical and sustainable content plan.',
    deliverables: [['Customer-question map', 'Useful questions your content can answer.'], ['Editorial roadmap', 'Prioritized topics connected to audience needs.'], ['Format planning', 'A practical mix of articles and posts.'], ['Publishing schedule', 'A realistic cadence you can maintain.']]
  },
  {
    slug: 'email-marketing', number: '06', category: 'visibility', title: 'Email Marketing',
    short: 'Create emails that give subscribers a reason to open, read, and act. Plan welcome emails, newsletters, and promotional campaigns that fit your business.',
    intro: 'Email works best when every message has a clear purpose and gives subscribers a useful reason to stay connected.',
    focus: 'I help plan welcome emails, newsletters, and promotional campaigns around your audience, offers, and communication rhythm.',
    forWho: 'Businesses that want a clearer, more consistent way to nurture subscribers and encourage action.',
    deliverables: [['Email direction', 'Clarify the role email should play.'], ['Welcome sequence', 'Plan a useful first experience for subscribers.'], ['Newsletter plan', 'Choose themes and a sustainable rhythm.'], ['Campaign ideas', 'Shape promotional messages around clear offers.']]
  }
];

const articleDates = {
  'digital-marketing-foundations': 'November 4, 2026',
  'seo-content-people-want': 'November 7, 2026',
  'social-media-without-burnout': 'November 10, 2026',
  'content-marketing-plan-small-business': 'November 13, 2026',
  'branding-basics-small-businesses': 'November 16, 2026',
  'start-email-marketing-welcome-email': 'November 18, 2026',
  'facebook-ads-beginners-plan-before-spend': 'November 20, 2026',
  'first-month-digital-marketing-checklist': 'November 22, 2026',
  'marketing-metrics-next-decision': 'November 25, 2026',
  'content-idea-week-of-posts': 'November 27, 2026'
};

const blogCategory = (article) => {
  if (article.category === 'SEO') return 'seo';
  if (article.category === 'Social Media') return 'social-media-marketing';
  if (article.category === 'Facebook Ads') return 'facebook-ads';
  if (['Content Marketing', 'Email Marketing'].includes(article.category)) return 'content-marketing';
  return 'digital-marketing-strategy';
};

const articles = [
  {
    slug: 'digital-marketing-foundations', category: 'Strategy', title: 'The Digital Marketing Foundations Every Growing Brand Needs',
    description: 'A practical way to align your audience, message, channels, and measurement before adding more tactics.', reading: '6 min read', number: '01', cover: 'foundation', coverAlt: 'Editorial illustration of connected digital marketing building blocks',
    body: `
      <p>It is easy to mistake activity for progress in digital marketing. A new platform, a busier posting calendar, or another campaign may create motion without creating direction. Stronger marketing begins with a small set of foundations that make each later decision easier.</p>
      <h2>Start with a specific audience problem</h2>
      <p>Useful marketing reflects a clear understanding of the people a business wants to help. Go beyond broad labels. Consider what they are trying to achieve, what gets in the way, what they already believe, and what information would help them move forward.</p>
      <blockquote>Clarity compounds. When the audience and message are clear, channels become easier to choose and content becomes easier to create.</blockquote>
      <h2>Connect every channel to a job</h2>
      <p>Your website, search presence, social channels, email, and paid campaigns should not all do the same thing. Give each channel a role in discovery, education, trust, or action. That keeps the experience coherent and reduces scattered effort.</p>
      <h3>Build a simple measurement habit</h3>
      <p>Choose a few signals connected to the job of each channel. Review them consistently, note what changed, and decide what to test next. Measurement is most useful as a learning rhythm—not a collection of disconnected numbers.</p>
      <ul><li>Define the audience and the question you can answer.</li><li>Clarify the message you want people to remember.</li><li>Choose channels based on their role, not their popularity.</li><li>Review, learn, and improve at a sustainable pace.</li></ul>`
  },
  {
    slug: 'seo-content-people-want', category: 'SEO', title: 'SEO Content That People Actually Want to Read',
    description: 'How to create search-aware content that remains useful, natural, and aligned with real reader intent.', reading: '5 min read', number: '02', cover: 'seo', coverAlt: 'Editorial illustration of a search path leading to useful content',
    body: `
      <p>Search-friendly content is not created by repeating a phrase. It is created by understanding the reason behind a search and answering that need with clarity, depth, and a helpful structure.</p>
      <h2>Intent is the starting point</h2>
      <p>Two people can use similar words while looking for different outcomes. One may want a quick definition, another a comparison, and another a service. A useful page makes its intended reader and outcome clear.</p>
      <h2>Structure supports both readers and search</h2>
      <p>A descriptive title, a focused introduction, meaningful headings, internal links, and concise sections help people scan and understand the page. They also give search systems better context.</p>
      <blockquote>Write for the question first. Optimize the path to the answer second.</blockquote>
      <h3>Make the page worth returning to</h3>
      <p>Add examples, practical steps, original framing, or a useful decision tool. The goal is not only to be found, but to be remembered as a reliable answer.</p>`
  },
  {
    slug: 'social-media-without-burnout', category: 'Social Media', title: 'A Sustainable Social Media Plan for Small Businesses',
    description: 'A focused approach to content pillars, publishing rhythm, and repurposing without constant pressure.', reading: '7 min read', number: '03', cover: 'social', coverAlt: 'Editorial illustration of a calm, repeatable social media rhythm',
    body: `
      <p>Consistency does not need to mean constant output. A sustainable social media plan respects your audience, your goals, and the real capacity of the people creating the work.</p>
      <h2>Choose fewer, stronger themes</h2>
      <p>Three or four content pillars are often enough to create variety while reinforcing a clear brand position. Each pillar should connect an audience question with something your business can genuinely speak about.</p>
      <h2>Design a rhythm you can maintain</h2>
      <p>Decide what can be created well each week or month, then build around that. A thoughtful recurring format can be more recognizable and useful than a stream of unrelated posts.</p>
      <blockquote>A calm content system leaves more room for quality, conversation, and learning.</blockquote>
      <h3>Repurpose ideas, not just assets</h3>
      <p>One valuable idea can become a short post, a carousel, a quick video, an email note, and a longer article. Adapt the idea to the context of each format instead of copying the same asset everywhere.</p>`
  },
  {
    slug: 'content-marketing-plan-small-business', category: 'Content Marketing', title: 'How to Build a Content Marketing Plan for Your Small Business',
    description: 'A practical way to choose content goals, themes, formats, and a publishing rhythm your business can maintain.', reading: '7 min read', number: '04', cover: 'content-plan', coverAlt: 'Editorial illustration of a small-business content plan and calendar',
    body: `
      <p>A useful content plan turns scattered ideas into a repeatable system. It does not need to cover every platform or fill every day. It needs to connect your business goal with the questions your audience already has.</p>
      <h2>Begin with one useful business goal</h2>
      <p>Choose a goal that content can realistically support, such as helping more people understand a service, building trust before a consultation, or answering common questions that slow down a buying decision.</p>
      <h2>Practical steps</h2>
      <ol><li>Write down the audience you want the plan to help.</li><li>Choose three content themes connected to their questions.</li><li>Select one primary format you can create consistently.</li><li>Set a manageable weekly or monthly rhythm.</li><li>Review which topics create meaningful responses or next steps.</li></ol>
      <h2>A realistic example</h2>
      <p>A local wellness studio might choose three themes: beginner guidance, simple routines, and answers about joining a class. One weekly article can become two short social posts and one email note. The plan stays focused while still creating variety.</p>
      <p class="related-reading"><strong>Related:</strong> Explore <a href="/services/content-marketing/">Content Marketing support</a> or read <a href="/blog/content-idea-week-of-posts/">how to turn one idea into a week of posts</a>.</p>`
  },
  {
    slug: 'branding-basics-small-businesses', category: 'Branding', title: 'Branding Basics for Small Businesses',
    description: 'Clarify what your business should communicate before choosing more colors, templates, or content tactics.', reading: '6 min read', number: '05', cover: 'branding', coverAlt: 'Editorial illustration of a small-business brand system with color, type, and message elements',
    body: `
      <p>Branding is the pattern people learn to recognize about your business. Visual choices matter, but they work best when they express a clear promise, personality, and point of view.</p>
      <h2>Start with what you want to be known for</h2>
      <p>Describe the problem you help solve, the kind of experience you want to create, and the reason someone should remember you. These ideas guide both visual and verbal decisions.</p>
      <h2>Practical steps</h2>
      <ol><li>Write a one-sentence explanation of what the business does.</li><li>Choose three personality words that fit the customer experience.</li><li>Define a small palette and a readable type system.</li><li>Create simple rules for imagery and tone of voice.</li><li>Apply the system consistently before adding more variations.</li></ol>
      <h2>A realistic example</h2>
      <p>A home bakery may want to feel warm, reliable, and celebratory. A soft palette, clear ordering language, natural product photography, and friendly captions all reinforce the same experience. The result feels intentional without needing a complicated identity system.</p>
      <p class="related-reading"><strong>Related:</strong> Read about <a href="/blog/digital-marketing-foundations/">digital marketing foundations</a> or discuss your wider direction through <a href="/services/digital-marketing-strategy/">Digital Marketing Strategy</a>.</p>`
  },
  {
    slug: 'start-email-marketing-welcome-email', category: 'Email Marketing', title: 'How to Start Email Marketing and Write Your First Welcome Email',
    description: 'Set up a simple email starting point and write a welcome message that is clear, useful, and easy to act on.', reading: '7 min read', number: '06', cover: 'email', coverAlt: 'Editorial illustration of a welcome email arriving in a small-business inbox',
    body: `
      <p>Email marketing gives a business a direct way to continue a useful conversation. The best starting point is not a long automated sequence. It is a clear reason to subscribe and one thoughtful welcome email.</p>
      <h2>Decide what subscribers will receive</h2>
      <p>Be specific about the value: practical tips, new resources, product updates, or occasional offers. A clear expectation helps attract people who genuinely want to hear from you.</p>
      <h2>Practical steps</h2>
      <ol><li>Choose an email platform that fits your current needs.</li><li>Create one permission-based signup form.</li><li>Write a subject line that welcomes the reader plainly.</li><li>Thank them, explain what comes next, and share one useful link.</li><li>Add one simple call to action instead of several competing requests.</li></ol>
      <h2>A realistic example</h2>
      <p>A business coach might use the subject “Welcome—start with this planning guide.” The email can thank the subscriber, explain that a practical note arrives twice a month, link to one useful guide, and invite a reply with the reader’s biggest planning question.</p>
      <p class="related-reading"><strong>Related:</strong> Build the ideas for future emails with a <a href="/blog/content-marketing-plan-small-business/">small-business content plan</a>.</p>`
  },
  {
    slug: 'facebook-ads-beginners-plan-before-spend', category: 'Facebook Ads', title: 'Facebook Ads for Beginners: What to Plan Before You Spend',
    description: 'Prepare the audience, offer, creative, destination, and measurement plan before launching a first Facebook campaign.', reading: '8 min read', number: '07', cover: 'facebook-ads', coverAlt: 'Editorial illustration of a Facebook advertising campaign plan with audience and creative cards',
    body: `
      <p>Facebook Ads can amplify a clear offer, but they cannot fix an unclear audience or an unconvincing destination. Planning these pieces before spending makes the first campaign more useful—even when the first result is learning.</p>
      <h2>Define the campaign’s job</h2>
      <p>Choose one action that matters, such as generating qualified inquiries, encouraging event registrations, or introducing a specific offer. Avoid asking one campaign to do everything.</p>
      <h2>Practical steps</h2>
      <ol><li>Clarify the audience and the problem the offer addresses.</li><li>Choose one campaign goal and one destination.</li><li>Prepare multiple creative angles rather than one ad.</li><li>Check that the landing experience matches the ad promise.</li><li>Decide which signals will guide a pause, change, or next test.</li></ol>
      <h2>A realistic example</h2>
      <p>A local fitness studio promoting a beginner class could test one creative focused on confidence and another focused on convenience. Both ads should lead to the same clear class page, not a general homepage. The first review should compare message response and inquiry quality, not only clicks.</p>
      <p class="related-reading"><strong>Related:</strong> Explore <a href="/services/facebook-ads/">Facebook Ads support</a> before setting up a campaign.</p>`
  },
  {
    slug: 'first-month-digital-marketing-checklist', category: 'Beginner Guide', title: 'A First-Month Digital Marketing Checklist for Beginners',
    description: 'A calm four-week checklist for building the essential pieces before adding more channels and campaigns.', reading: '7 min read', number: '08', cover: 'checklist', coverAlt: 'Editorial illustration of a four-week digital marketing checklist',
    body: `
      <p>The first month of digital marketing should create clarity, not pressure. A small set of completed foundations is more valuable than opening several channels you cannot maintain.</p>
      <h2>Practical steps by week</h2>
      <ol><li><strong>Week one:</strong> define the audience, offer, and one primary goal.</li><li><strong>Week two:</strong> review the website or main conversion page for clarity.</li><li><strong>Week three:</strong> choose two or three content themes and create the first pieces.</li><li><strong>Week four:</strong> publish, observe useful signals, and decide what to improve next.</li></ol>
      <h2>A realistic example</h2>
      <p>A new bookkeeping service might spend week one clarifying that it helps local service businesses, week two improving its consultation page, week three answering three common tax-preparation questions, and week four reviewing which question brought the most relevant inquiries.</p>
      <h2>Keep the second month focused</h2>
      <p>Carry forward what was useful. Add a new channel only when it has a clear role and the business has capacity to maintain it.</p>
      <p class="related-reading"><strong>Related:</strong> Use the <a href="/blog/digital-marketing-foundations/">digital marketing foundations guide</a> to shape the checklist around your business.</p>`
  },
  {
    slug: 'marketing-metrics-next-decision', category: 'Measurement', title: 'Marketing Metrics That Help You Decide What to Do Next',
    description: 'Choose a smaller set of useful marketing signals and connect each one to a practical business decision.', reading: '7 min read', number: '09', cover: 'metrics', coverAlt: 'Editorial illustration of marketing metrics arranged around a next-step decision',
    body: `
      <p>A dashboard can contain many numbers without answering the most important question: what should the business do next? Useful measurement connects a metric to a channel’s job and a decision you are prepared to make.</p>
      <h2>Match the signal to the goal</h2>
      <p>Reach can show whether content is being distributed. Saves or replies can show usefulness. Qualified inquiries can show whether the message and next step are attracting the right people. No single number explains the whole journey.</p>
      <h2>Practical steps</h2>
      <ol><li>Name the goal of each active channel.</li><li>Choose one primary and one supporting signal.</li><li>Review the same period consistently.</li><li>Add context about what changed in content, offer, or audience.</li><li>Write one next action after every review.</li></ol>
      <h2>A realistic example</h2>
      <p>A consultant may see fewer page visits but more relevant consultation requests after clarifying a service page. That can be a stronger outcome than traffic growth alone. The next step may be to improve follow-up content rather than chase more reach.</p>
      <p class="related-reading"><strong>Related:</strong> Connect measurement to a wider <a href="/services/digital-marketing-strategy/">Digital Marketing Strategy</a>.</p>`
  },
  {
    slug: 'content-idea-week-of-posts', category: 'Content Marketing', title: 'How to Turn One Content Idea Into a Week of Posts',
    description: 'Use one strong idea across several useful formats without repeating the same post every day.', reading: '6 min read', number: '10', cover: 'repurpose', coverAlt: 'Editorial illustration of one content idea branching into a week of social posts',
    body: `
      <p>Repurposing works best when you adapt an idea to different questions and formats. The goal is not to copy the same sentence seven times. It is to explore one useful theme from several angles.</p>
      <h2>Start with an idea that has depth</h2>
      <p>Choose a question your audience asks, a mistake you can help them avoid, or a process you can explain. Write the complete answer first so each shorter post comes from something substantial.</p>
      <h2>Practical steps</h2>
      <ol><li>Monday: introduce the core problem.</li><li>Tuesday: share one practical step.</li><li>Wednesday: show a realistic example.</li><li>Thursday: answer a common objection.</li><li>Friday: summarize the lesson in a checklist.</li><li>Weekend: invite a relevant question or point to the full guide.</li></ol>
      <h2>A realistic example</h2>
      <p>A bakery can start with “How to choose the right cake size.” The week can include a size guide, a guest-count example, a common ordering mistake, a behind-the-scenes explanation, and a final checklist linking to the order page.</p>
      <p class="related-reading"><strong>Related:</strong> Build a repeatable system with <a href="/services/content-marketing/">Content Marketing support</a> or read the <a href="/blog/content-marketing-plan-small-business/">content planning guide</a>.</p>`
  }
];

const featuredArticles = ['content-marketing-plan-small-business', 'facebook-ads-beginners-plan-before-spend', 'content-idea-week-of-posts']
  .map((slug) => articles.find((article) => article.slug === slug));

const icon = (label) => `<span class="card-icon" aria-hidden="true">${label}</span>`;
const arrow = `<span aria-hidden="true">→</span>`;

function nav(active = '') {
  const items = [['Home', '/'], ['About', '/about/'], ['Services', '/services/'], ['Blog', '/blog/'], ['Contact', '/contact/']];
  const links = items.map(([label, href]) => `<a class="nav-link" href="${href}"${active === label.toLowerCase() ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const mobile = items.map(([label, href]) => `<a href="${href}"${active === label.toLowerCase() ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container nav">
      <a class="brand" href="/" aria-label="growwithsujita home"><span class="brand-logo"><img src="/assets/logo.png" alt=""></span><span class="brand-name">growwithsujita</span></a>
      <nav class="nav-links" aria-label="Primary navigation">${links}<a class="btn btn-primary" href="/contact/?intent=consultation#consultation">Request a Free Consultation ${arrow}</a></nav>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu" data-menu-toggle><span></span></button>
    </div>
    <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation" data-mobile-menu data-open="false">${mobile}<a class="btn btn-primary" href="/contact/?intent=consultation#consultation">Request a Free Consultation ${arrow}</a></nav>
  </header>`;
}

function footer() {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-intro"><a class="brand" href="/"><span class="brand-logo"><img src="/assets/logo.png" alt=""></span><span>Grow With Sujita</span></a><p>Thoughtful digital marketing for businesses ready to build a clearer, stronger online presence.</p></div>
        <div><div class="footer-title">Explore</div><div class="footer-links"><a href="/about/">About</a><a href="/services/">Services</a><a href="/blog/">Insights</a><a href="/contact/">Contact</a></div></div>
        <div><div class="footer-title">Services</div><div class="footer-links"><a href="/services/digital-marketing-strategy/">Strategy</a><a href="/services/paid-advertising/">Paid Ads</a><a href="/services/search-engine-optimization/">SEO</a><a href="/services/facebook-ads/">Facebook Ads</a><a href="/services/content-marketing/">Content Marketing</a><a href="/services/email-marketing/">Email Marketing</a></div></div>
        <div><div class="footer-title">Start here</div><div class="footer-links"><a href="/contact/?intent=consultation#consultation">Request a Free Consultation</a><span>Contact details and social links will appear here once confirmed.</span></div></div>
      </div>
      <div class="footer-bottom"><span>© <span data-current-year></span> Grow With Sujita. All rights reserved.</span><div class="footer-legal"><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms &amp; Conditions</a></div></div>
    </div>
  </footer>`;
}

function cta() {
  return `<section class="cta-band"><div class="container cta-grid" data-reveal><div><p class="eyebrow">Request a Free Consultation</p><h2>Ready to grow your brand online?</h2><p>Share your goals and current digital challenges so we can identify a useful next step for your business.</p></div><a class="btn btn-light" href="/contact/?intent=consultation#consultation">Request a Free Consultation ${arrow}</a></div></section>`;
}

function layout({ title, description, path, active = '', body, type = 'website' }) {
  const canonical = `${origin}${path === '/' ? '' : path}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Grow With Sujita</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#4c3158">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="${type}">
  <meta property="og:title" content="${title} | Grow With Sujita">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="Grow With Sujita">
  <meta property="og:image" content="${origin}/assets/logo.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/assets/logo.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Kotta+One&amp;family=Sacramento&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/styles.css">
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"ProfessionalService","name":"Grow With Sujita","url":"${origin}","description":"Strategic digital marketing, content, SEO, social media, and Facebook Ads support for small businesses."}</script>
</head>
<body>
  ${nav(active)}
  <main id="main">${body}</main>
  ${footer()}
  <script src="/assets/site.js" defer></script>
</body>
</html>`;
}

function pageHero(eyebrow, title, description, crumb = '') {
  return `<section class="page-hero"><div class="container" data-reveal>${crumb ? `<div class="breadcrumb"><a href="/">Home</a><span>/</span><span>${crumb}</span></div>` : ''}<p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lede">${description}</p></div></section>`;
}

const serviceCards = () => services.map((service) => `<article class="service-card" data-reveal data-service-card data-category="${service.category}">${icon(service.number)}<h3>${service.title}</h3><p>${service.short}</p><a class="text-link" href="/services/${service.slug}/">Explore service</a></article>`).join('');

function articleCards(list = articles, filterable = false) {
  return list.map((article) => {
    const day = articleDates[article.slug].match(/\d+/g)[0].padStart(2, '0');
    const search = `${article.title} ${article.description} ${article.category}`.toLowerCase();
    return `<article class="article-card" data-reveal${filterable ? ` data-blog-card data-category="${blogCategory(article)}" data-search="${search}"` : ''}><a class="article-art" href="/blog/${article.slug}/" tabindex="-1"><img src="/assets/blog/${article.slug}.svg" alt="${article.coverAlt}" loading="lazy" width="720" height="440"></a><div class="article-body"><div class="article-meta"><span>${article.category === 'Social Media' ? 'Social Media Marketing' : article.category}</span><span>·</span><time datetime="2026-11-${day}">${articleDates[article.slug]}</time></div><h3><a href="/blog/${article.slug}/">${article.title}</a></h3><p>${article.description}</p><div class="article-footer"><span>${article.reading}</span><a class="text-link" href="/blog/${article.slug}/">Read More</a></div></div></article>`;
  }).join('');
}

function blogCoverSvg(article) {
  const themes = {
    foundation: ['#eee8f5', '#789c82', '#4c3158'], seo: ['#e4efe7', '#8a6aa0', '#3f294a'], social: ['#f2edf7', '#88a58f', '#4c3158'],
    'content-plan': ['#e7f0e9', '#806196', '#452a50'], branding: ['#f1ebf6', '#86a08d', '#4c3158'], email: ['#e8f1eb', '#74558d', '#3d2847'],
    'facebook-ads': ['#ece6f3', '#72957c', '#45294f'], checklist: ['#e7efe8', '#87679c', '#3f294a'], metrics: ['#efe9f4', '#789b82', '#452a50'], repurpose: ['#e5efe8', '#81609a', '#3d2847']
  };
  const [bg, accent, ink] = themes[article.cover] ?? themes.foundation;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" role="img" aria-label="${article.coverAlt}"><rect width="720" height="440" rx="34" fill="${bg}"/><circle cx="628" cy="62" r="142" fill="${accent}" opacity=".18"/><path d="M70 334C184 186 307 365 440 174S630 83 676 126" fill="none" stroke="${accent}" stroke-width="18" stroke-linecap="round"/><rect x="70" y="72" width="110" height="34" rx="17" fill="${ink}" opacity=".12"/><text x="88" y="95" fill="${ink}" font-family="Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="2">${article.category.toUpperCase()}</text><text x="66" y="278" fill="${ink}" font-family="Georgia,serif" font-size="112" opacity=".92">${article.number}</text><g transform="translate(470 214)" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><rect x="0" y="0" width="150" height="112" rx="18"/><path d="M28 42h94M28 68h64M28 94h80"/><circle cx="124" cy="88" r="24" fill="${accent}" stroke="none"/></g></svg>`;
}

const home = layout({
  title: 'Strategic Digital Marketing for Growing Brands',
  description: 'Grow With Sujita helps businesses with digital strategy, Paid Ads, SEO, Facebook Ads, content, and email marketing.',
  path: '/', active: 'home', body: `
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy" data-reveal><p class="eyebrow">Strategy · creativity · momentum</p><h1>Digital marketing for <em>small</em> businesses.</h1><p class="lede">Clear strategy, useful content, SEO, email marketing, Paid Ads, and Facebook Ads support to help your business build a stronger online presence.</p><div class="button-row"><a class="btn btn-primary" href="/services/">Explore My Services ${arrow}</a><a class="btn btn-outline" href="/contact/?intent=consultation#consultation">Request a Free Consultation</a></div></div>
      <div class="hero-visual" aria-label="A conceptual digital marketing dashboard" data-reveal><div class="float-card float-one"><b>Clear direction</b><span>before more activity</span></div><div class="dashboard"><div class="dash-top"><div class="dash-dots"><i></i><i></i><i></i></div><span class="dash-pill">Growth workspace</span></div><div class="dash-grid"><div class="dash-panel"><small>Audience growth</small><div class="dash-number">↗ steady</div><div class="spark"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="dash-panel"><small>Priority actions</small><div class="strategy-list"><div class="strategy-item"><span class="strategy-icon">01</span><b>Clarify the message</b><span>Strategy</span></div><div class="strategy-item"><span class="strategy-icon">02</span><b>Create useful content</b><span>Creative</span></div><div class="strategy-item"><span class="strategy-icon">03</span><b>Learn and improve</b><span>Insights</span></div></div></div></div></div><div class="float-card float-two"><span>● Connected strategy</span><b>One clear system</b></div><div class="orbit-label"><span>Plan<br>create<br>grow</span></div></div>
    </div>
  </section>
  <section class="section"><div class="container about-grid"><div class="editorial-visual has-logo" data-reveal><img class="editorial-logo-image" src="/assets/logo.png" alt="Grow With Sujita digital marketer logo"></div><div class="prose-stack" data-reveal><p class="eyebrow">A thoughtful growth partner</p><h2>Make your online presence feel as strong as your ideas.</h2><p class="lede">Grow With Sujita brings strategy and creativity together to help brands communicate clearly, show up consistently, and build meaningful connections online.</p><p>Every business has different goals, audiences, and constraints. The work starts by understanding yours—then shaping a focused digital direction that fits where you are and where you want to go.</p><div class="principles"><div class="principle"><span>01</span>Business-first thinking</div><div class="principle"><span>02</span>Clear creative direction</div><div class="principle"><span>03</span>Audience understanding</div><div class="principle"><span>04</span>Practical next steps</div></div><a class="text-link" href="/about/">Learn more about the approach</a></div></div></section>
  <section class="section surface"><div class="container"><div class="section-head" data-reveal><div><p class="eyebrow">What we can build together</p><h2>Digital marketing that connects the pieces.</h2></div><p class="lede">From the first strategic question to the details people see and experience, each service is designed to support a more coherent online presence.</p></div><div class="card-grid">${serviceCards()}</div><div class="button-row services-cta"><a class="btn btn-primary" href="/contact/#consultation">Let’s Talk About Your Marketing ${arrow}</a></div></div></section>
  <section class="section"><div class="container why-grid"><div class="sticky-copy" data-reveal><p class="eyebrow">Why Grow With Sujita</p><h2>Clear thinking behind every creative move.</h2><p class="lede">Good marketing is not about doing everything. It is about choosing what matters and improving it with intention.</p><a class="btn btn-outline" href="/contact/?intent=consultation#consultation">Request a Free Consultation</a></div><div class="value-list"><article class="value-item" data-reveal><span class="value-number">01</span><div><h3>Strategy-driven approach</h3><p>Decisions connect back to your business goals, audience, and the role each channel needs to play.</p></div></article><article class="value-item" data-reveal><span class="value-number">02</span><div><h3>Creative thinking</h3><p>Distinctive ideas and thoughtful presentation help your brand feel recognizable—not interchangeable.</p></div></article><article class="value-item" data-reveal><span class="value-number">03</span><div><h3>Audience-focused marketing</h3><p>Content and experiences are shaped around the questions, context, and needs of the people you want to reach.</p></div></article><article class="value-item" data-reveal><span class="value-number">04</span><div><h3>Transparent communication</h3><p>Clear priorities, grounded recommendations, and open conversations keep the work aligned.</p></div></article><article class="value-item" data-reveal><span class="value-number">05</span><div><h3>Continuous improvement</h3><p>Marketing becomes stronger through observation, useful feedback, and focused iteration over time.</p></div></article></div></div></section>
  <section class="section surface-dark process"><div class="container"><div class="section-head" data-reveal><div><p class="eyebrow">The working rhythm</p><h2>From questions to confident action.</h2></div><p class="lede">A clear five-part process keeps decisions connected and leaves room to learn along the way.</p></div><div class="process-grid"><article class="step" data-reveal><span>01</span><h3>Discover</h3><p>Understand the business, audience, goals, and current context.</p></article><article class="step" data-reveal><span>02</span><h3>Strategize</h3><p>Build a focused direction and decide what matters most.</p></article><article class="step" data-reveal><span>03</span><h3>Create</h3><p>Develop content, campaigns, and experiences with purpose.</p></article><article class="step" data-reveal><span>04</span><h3>Launch</h3><p>Put the work into motion with a coordinated plan.</p></article><article class="step" data-reveal><span>05</span><h3>Optimize</h3><p>Review useful signals, learn, and improve the next move.</p></article></div></div></section>
  <section class="section"><div class="container"><div class="section-head" data-reveal><div><p class="eyebrow">Ideas for smarter growth</p><h2>Digital Marketing Tips You Can Put to Work</h2></div><p class="lede">Start with three useful reads, then explore the full collection of strategy, SEO, social media, content, email, measurement, and Facebook Ads guides.</p></div><div class="blog-grid">${articleCards(featuredArticles)}</div><div class="button-row"><a class="btn btn-outline" href="/blog/">View all articles</a></div></div></section>
  ${cta()}`
});

const about = layout({
  title: 'About', description: 'Learn about the strategy-led, audience-aware approach behind Grow With Sujita.', path: '/about/', active: 'about',
  body: `${pageHero('About', 'Hi, I’m Sujita.', 'I help businesses decide where to focus their digital marketing and what to work on first.', 'About')}
  <section class="section meet-sujita"><div class="narrow prose-stack description-text" data-reveal><p>I started growwihsujita to help businesses figure out where to focus their digital marketing. Maybe you want more people to find your website, more inquiries for a service, or a better way to keep in touch with customers. I start by asking what you want to achieve, then help you decide what to work on first.</p><p>Depending on your goals, that could mean building a marketing plan, improving your search visibility, planning content and emails, or running paid campaigns, including Facebook ads.</p><div class="button-row"><a class="btn btn-primary" href="/contact/#consultation">Let’s Talk About Your Goals ${arrow}</a></div></div></section>
  <section class="section surface"><div class="container"><div class="section-head"><div><p class="eyebrow">Working principles</p><h2>What guides every engagement.</h2></div><p class="lede">A simple set of principles helps keep the work useful, focused, and collaborative.</p></div><div class="card-grid"><article class="service-card">${icon('01')}<h3>Clarity before complexity</h3><p>Start with the essential questions and build a direction people can understand.</p></article><article class="service-card">${icon('02')}<h3>Creativity with a job</h3><p>Make the work distinctive, but always in service of a message or goal.</p></article><article class="service-card">${icon('03')}<h3>Progress through learning</h3><p>Use useful signals and honest reflection to keep improving the next move.</p></article></div></div></section>
  ${cta()}`
});

const servicesPage = layout({
  title: 'Digital Marketing Services', description: 'Explore strategy, Paid Ads, SEO, Facebook Ads, content, and email marketing services from Grow With Sujita.', path: '/services/', active: 'services',
  body: `${pageHero('Services', 'A connected approach to digital growth.', 'Choose focused support for one priority or bring several services together into a clearer, more coordinated digital presence.', 'Services')}
  <section class="section"><div class="container"><div class="filter-row" aria-label="Filter services"><button class="filter-button is-active" type="button" data-service-filter="all" aria-pressed="true">All services</button><button class="filter-button" type="button" data-service-filter="strategy" aria-pressed="false">Strategy</button><button class="filter-button" type="button" data-service-filter="visibility" aria-pressed="false">Content &amp; email</button><button class="filter-button" type="button" data-service-filter="discovery" aria-pressed="false">SEO</button><button class="filter-button" type="button" data-service-filter="growth" aria-pressed="false">Paid growth</button></div><div class="card-grid">${serviceCards()}</div><div class="button-row services-cta"><a class="btn btn-primary" href="/contact/#consultation">Let’s Talk About Your Marketing ${arrow}</a></div></div></section>
  <section class="section surface"><div class="narrow" data-reveal><p class="eyebrow">Not sure where to begin?</p><h2>Request a Free Consultation.</h2><p class="lede" style="margin-top:22px">You do not need to arrive with a channel already chosen. We can clarify what is most important, what is realistic now, and which kind of support makes sense.</p><div class="button-row"><a class="btn btn-primary" href="/contact/?intent=consultation#consultation">Request a Free Consultation ${arrow}</a></div></div></section>${cta()}`
});

const blog = layout({
  title: 'Digital Marketing Insights', description: 'Beginner-friendly insights on digital strategy, SEO, social media, content marketing, and Facebook Ads.', path: '/blog/', active: 'blog',
  body: `<section class="blog-hero"><div class="container blog-hero-grid"><div data-reveal><div class="breadcrumb"><a href="/">Home</a><span>/</span><span>Blog</span></div><p class="eyebrow">The Grow Journal</p><h1>Insights to Grow Your Business</h1><p class="lede">Clear, practical digital marketing guidance to help you make better decisions, reach the right people, and grow with confidence—one useful step at a time.</p></div><div class="blog-hero-art" aria-hidden="true" data-reveal><span class="hero-art-label">Plan · Create · Improve</span><div class="hero-art-window"><i></i><i></i><i></i><b>Marketing ideas<br>made practical.</b></div></div></div></section>
  <section class="blog-library"><div class="container"><div class="blog-tools" data-reveal><label class="blog-search"><span class="sr-only">Search articles</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path></svg><input type="search" placeholder="Search articles and topics…" data-blog-search></label><div class="blog-categories" aria-label="Filter articles by category"><button class="blog-category is-active" type="button" data-blog-filter="all" aria-pressed="true">All articles</button><button class="blog-category" type="button" data-blog-filter="seo" aria-pressed="false">SEO</button><button class="blog-category" type="button" data-blog-filter="social-media-marketing" aria-pressed="false">Social Media Marketing</button><button class="blog-category" type="button" data-blog-filter="content-marketing" aria-pressed="false">Content Marketing</button><button class="blog-category" type="button" data-blog-filter="digital-marketing-strategy" aria-pressed="false">Digital Marketing Strategy</button><button class="blog-category" type="button" data-blog-filter="facebook-ads" aria-pressed="false">Facebook Ads</button></div></div><div class="blog-results-head"><div><p class="eyebrow">Latest insights</p><h2>Practical ideas, thoughtfully explained.</h2></div><p data-blog-count>${articles.length} articles</p></div><div class="blog-grid blog-grid-premium">${articleCards(articles, true)}</div><div class="blog-empty" data-blog-empty hidden><h3>No articles found</h3><p>Try another topic or clear the search to explore all articles.</p></div></div></section>${cta()}`
});

const contact = layout({
  title: 'Contact', description: 'Start a conversation with Grow With Sujita about your digital marketing goals.', path: '/contact/', active: 'contact',
  body: `${pageHero('Request a Free Consultation', 'Let’s find your clearest next step.', 'Share a little about your business and what you want to improve. The consultation request starts with understanding your goals.', 'Contact')}
  <section class="section" id="consultation"><div class="container contact-grid"><div data-reveal><p class="eyebrow">Request a Free Consultation</p><h2>Bring your goals. We’ll start with clarity.</h2><p class="lede" style="margin-top:22px">Use the form to outline what you are working on. No call length or reply time is shown because those details have not yet been confirmed.</p><div class="next-step-card"><span>What happens after you submit</span><p>Your request can be delivered once a real form service or delivery address is connected. Sujita can then review the goals and contact details you provide before replying.</p></div></div><form class="contact-form" action="#" method="post" data-contact-form data-reveal><div class="field"><label for="name">Name *</label><input id="name" name="name" autocomplete="name" required minlength="2"></div><div class="field"><label for="email">Email *</label><input id="email" name="email" type="email" autocomplete="email" required></div><div class="field full"><label for="interest">How can I help? *</label><select id="interest" name="interest" required><option value="">Choose an option</option><option value="consultation">Free consultation</option><option value="strategy">Digital Marketing Strategy</option><option value="paid-ads">Paid Ads</option><option value="seo">SEO</option><option value="facebook-ads">Facebook Ads</option><option value="content">Content Marketing</option><option value="email-marketing">Email Marketing</option><option value="other">Something else</option></select></div><div class="field full"><label for="subject">Subject *</label><input id="subject" name="subject" required minlength="3"></div><div class="field full"><label for="message">Message *</label><textarea id="message" name="message" required minlength="20" placeholder="Tell me about your business, goals, and what you would like help with."></textarea></div><div class="form-actions"><button class="btn btn-primary" type="submit">Request a Free Consultation ${arrow}</button><p class="form-status" role="status" aria-live="polite" data-form-status>Fields marked * are required.</p></div></form></div></section>`
});

function serviceDetail(service) {
  const sidebar = services.map((item) => `<li><a href="/services/${item.slug}/"${item.slug === service.slug ? ' aria-current="page"' : ''}>${item.title}</a></li>`).join('');
  const deliverables = service.deliverables.map(([title, copy]) => `<div class="deliverable"><b>${title}</b><span>${copy}</span></div>`).join('');
  return layout({
    title: service.title, description: `${service.title} support from Grow With Sujita. ${service.short}`, path: `/services/${service.slug}/`, active: 'services',
    body: `${pageHero(`Service ${service.number}`, service.title, service.intro, `Services / ${service.title}`)}
    <section class="section"><div class="container service-detail-grid"><aside class="service-sidebar"><p class="eyebrow">Explore services</p><ul>${sidebar}</ul></aside><div class="detail-prose" data-reveal><h2>A focused approach, shaped around your business.</h2><p class="lede">${service.focus}</p><div class="audience-card"><span>Who this is for</span><p>${service.forWho}</p></div><p>The exact scope should reflect your starting point, internal capacity, and priorities. A free consultation helps define what is useful now and what can follow later.</p><h2>What clients can receive</h2><div class="deliverable-grid">${deliverables}</div><p class="scope-note">Pricing, timing, and final deliverables are confirmed only after the scope is understood.</p><h2>How the work moves</h2><p>We begin by clarifying the goal and audience context, shape a practical direction, develop the agreed work, and create a rhythm for review and improvement. Recommendations stay connected to the wider brand experience—not isolated as one-off tactics.</p><div class="button-row"><a class="btn btn-primary" href="/contact/?intent=consultation#consultation">Request a Free Consultation ${arrow}</a><a class="btn btn-outline" href="/services/">View all services</a></div></div></div></section>${cta()}`
  });
}

function articlePage(article) {
  return layout({
    title: article.title, description: article.description, path: `/blog/${article.slug}/`, active: 'blog', type: 'article',
    body: `${pageHero(article.category, article.title, article.description, `Blog / ${article.category}`)}
    <div class="container article-cover" data-reveal><img src="/assets/blog/${article.slug}.svg" alt="${article.coverAlt}" width="720" height="440"></div><article class="section"><div class="container article-layout"><aside class="article-aside"><span>Reading time</span><div>${article.reading}</div><span style="display:block;margin-top:26px">Article</span><div>Practical guide</div></aside><div class="article-content">${article.body}<div class="button-row"><a class="btn btn-outline" href="/blog/">← Back to all insights</a></div></div></div></article>${cta()}`
  });
}

const privacy = layout({
  title: 'Privacy Policy', description: 'Privacy policy placeholder for the Grow With Sujita website.', path: '/privacy/',
  body: `${pageHero('Legal', 'Privacy Policy', 'A practical placeholder policy to review and adapt with qualified legal guidance before public launch.', 'Privacy Policy')}
  <section class="section"><div class="narrow legal"><p><strong>Last updated:</strong> November 28, 2026</p><p>This page is a general website privacy template and does not constitute legal advice. Update it to reflect the business location, tools, form provider, analytics setup, and legal obligations that apply to Grow With Sujita.</p><h2>Information collected</h2><p>When a visitor submits a contact form, the site may collect the information they provide, such as name, email address, subject, and message. The current demonstration form does not transmit or store submissions.</p><h2>How information may be used</h2><p>Information submitted through a future connected form service may be used to respond to inquiries, understand service needs, maintain business records, and improve the website and services.</p><h2>Cookies and analytics</h2><p>This version does not include analytics or advertising cookies. If these tools are added, update this policy and implement any consent controls required by applicable law.</p><h2>Third-party services</h2><p>A form provider, hosting provider, analytics service, or social platform may process data under its own terms. List each live service here before launch.</p><h2>Your choices</h2><p>Add the appropriate process and confirmed contact details for access, correction, deletion, or other privacy requests available under applicable law.</p></div></section>`
});

const terms = layout({
  title: 'Terms and Conditions', description: 'Terms and conditions placeholder for the Grow With Sujita website.', path: '/terms/',
  body: `${pageHero('Legal', 'Terms & Conditions', 'A general website terms template to review and adapt with qualified legal guidance before public launch.', 'Terms & Conditions')}
  <section class="section"><div class="narrow legal"><p><strong>Last updated:</strong> November 28, 2026</p><p>These terms are a starting template and do not constitute legal advice. They should be reviewed and customized for the business jurisdiction, services, contracting process, and website functionality.</p><h2>Using this website</h2><p>Visitors may use this site for lawful informational purposes. They should not attempt to disrupt the site, access restricted systems, introduce harmful code, or use the content in a misleading way.</p><h2>Information and availability</h2><p>Website content is provided for general information. Service descriptions do not create a client relationship or guarantee availability, scope, timing, or outcomes. Specific work should be governed by a separate written agreement.</p><h2>Intellectual property</h2><p>Unless otherwise stated, the website design, copy, and original materials are intended to belong to Grow With Sujita. Add the correct ownership and permitted-use language before launch.</p><h2>External links</h2><p>Future links to third-party websites or social platforms are provided for convenience. Grow With Sujita is not responsible for third-party content, availability, or privacy practices.</p><h2>Limitation and governing law</h2><p>Add legally reviewed limitation, jurisdiction, governing law, and dispute-resolution terms suitable for the business location before publishing publicly.</p></div></section>`
});

const pages = [
  ['index.html', home],
  ['about/index.html', about],
  ['services/index.html', servicesPage],
  ['blog/index.html', blog],
  ['contact/index.html', contact],
  ['privacy/index.html', privacy],
  ['terms/index.html', terms],
  ...services.map((service) => [`services/${service.slug}/index.html`, serviceDetail(service)]),
  ...articles.map((article) => [`blog/${article.slug}/index.html`, articlePage(article)])
];

await mkdir(join(dist, 'assets'), { recursive: true });
await copyFile(join(root, 'src', 'styles.css'), join(dist, 'assets', 'styles.css'));
await copyFile(join(root, 'src', 'site.js'), join(dist, 'assets', 'site.js'));
await copyFile(join(root, 'src', 'logo.png'), join(dist, 'assets', 'logo.png'));
await mkdir(join(dist, 'assets', 'blog'), { recursive: true });
for (const article of articles) {
  await writeFile(join(dist, 'assets', 'blog', `${article.slug}.svg`), blogCoverSvg(article), 'utf8');
}

for (const [file, content] of pages) {
  const output = join(dist, file);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, content, 'utf8');
}

console.log(`Built ${pages.length} pages in ${dist}`);
