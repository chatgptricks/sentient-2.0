// "The receipts" on Home: every case study, with the same post screenshots as the decks.
// SOURCES: numbers from Louis's "Website Feedback: Homepage Round 2" (2026-12-02).
// Artisan: three @chatgptricks posts (Sergio, 2026-12-11); likes from SentientDash 2026-12-11. Higgsfield, OpenAI and
// Abacus: the Growth page results (decks/standard-campaigns RESULTS). Lotus, Decart and
// Magic Patterns: decks/launch-amplification case slides.
import { escapeHtml as e } from './social-meta.mjs';

// Each post: who published it, and its public likes where we have them (SentientDash, 2026-11-13,
// same numbers as the Growth page). The first post of every case is its top post.
const U = '/assets/universe/avatar-', W = '/assets/v2/launch/wall/';
const ig = (code, handle, alt, likes) => ({ img: `/assets/v2/growth/posts/${code}.jpg`, url: `https://www.instagram.com/p/${code}/`, platform: 'Instagram', name: handle, avatar: ['chatgptricks', 'ingenia.ai'].includes(handle) ? `${U}${handle}.jpg` : '', alt, likes, w: 720, h: 900 });
const shot = (img, url, platform, name, avatar, alt) => ({ img: `/assets/v2/launch/${img}`, url, platform, name, avatar: `${W}${avatar}`, alt, w: 568, h: 620 });

const cover = (img, url, platform, name, avatar, alt) => ({ img: `/assets/v2/launch/${img}`, url, platform, name, avatar, alt, w: 720, h: 900 });

export const receiptCases = [
  { id: 'artisan', service: 'growth', client: 'Artisan', context: '“Stop Hiring Humans” campaign', big: '1B+', label: 'impressions',
    details: ['$2M+ new ARR', 'Brand recognition in San Francisco up from 5% to 70%'],
    shots: [ig('DD6x4v4xHyn', 'chatgptricks', 'Post about Artisan’s “Stop Hiring Humans” campaign on @chatgptricks', 10921), ig('DZIiYdvHWXh', 'chatgptricks', 'Post about Artisan’s Ava 2.0 on @chatgptricks', 1227), ig('DW4v0-egL6A', 'chatgptricks', 'Post about Artisan’s AI sales agent on @chatgptricks', 1498)] },
  { id: 'higgsfield', service: 'growth', client: 'Higgsfield', big: '150M+', label: 'views', details: [],
    shots: [ig('DWl7nJhjZgh', 'ingenia.ai', 'Higgsfield campaign post', 832416), ig('DeZ7YfHJsoC', 'ingenia.ai', 'Higgsfield campaign post', 557430), ig('DdZz14knWs5', 'chatgptricks', 'Higgsfield campaign post', 18792)] },
  { id: 'abacus', service: 'growth', client: 'Abacus', big: '50M+', label: 'views', details: [],
    shots: [ig('DJWvGUITmGI', 'chatgptricks', 'Abacus campaign post', 10696), ig('DG3NY12vVW8', 'chatgptricks', 'Abacus campaign post', 10319), ig('DVh2jCkgHFC', 'chatgptricks', 'Abacus campaign post', 5714)] },
  { id: 'openai', service: 'growth', client: 'OpenAI', context: 'Partnerships', big: '15M+', label: 'views through partnerships', details: [],
    shots: [ig('DJ_sxdnAa40', 'chatgptricks', 'OpenAI partnership post', 32990), ig('DNlYktOp8R3', 'chatgptricks', 'OpenAI partnership post', 13112), ig('DMI1FPEvsps', 'chatgptricks', 'OpenAI partnership post', 2028)] },
  { id: 'lotus', service: 'launch', client: 'Lotus AI', context: 'Funding announcement', big: '8.4M', label: 'views across X and LinkedIn', details: ['50,000+ sign-ups'],
    shots: [shot('kj.png', 'https://x.com/kjdhaliwal/status/2018731342113247533', 'X', 'KJ Dhaliwal', 'kj-avatar.jpg', 'KJ Dhaliwal announcing Lotus AI’s round on X'), shot('li_kj.png', 'https://www.linkedin.com/posts/kjdhaliwal_today-were-announcing-that-lotus-health-ugcPost-7424499279899324433-TmVA/', 'LinkedIn', 'KJ Dhaliwal', 'li-kj-avatar.jpg', 'The same announcement on LinkedIn')] },
  { id: 'decart', service: 'launch', client: 'Decart', context: 'Lucy 2.5 launch', big: '6.6M', label: 'views across X and LinkedIn', details: ['5,000+ sign-ups'],
    shots: [shot('decart.png', 'https://x.com/DecartAI/status/2077801728213156044', 'X', 'Decart', 'decart-avatar.jpg', 'Decart introducing Lucy 2.5 on X'), shot('li_decart.png', 'https://www.linkedin.com/posts/kfir-aberman-502703131_today-at-decart-were-introducing-lucy-ugcPost-7483894835591004160-rlkk/', 'LinkedIn', 'Kfir Aberman', 'li-decart-avatar.jpg', 'The Lucy launch on LinkedIn')] },
  { id: 'magic-patterns', service: 'launch', client: 'Magic Patterns', context: 'MagicOS launch', big: '1.3M+', label: 'views on X', details: ['390x the founder’s usual post views'],
    shots: [shot('alex.png', 'https://x.com/alexdanilowicz/status/2110030443466940671', 'X', 'Alex Danilowicz', 'alex-avatar.jpg', 'Alex Danilowicz launching MagicOS on X'), shot('li_alex.png', 'https://www.linkedin.com/feed/update/urn:li:activity:7515795582733672448/', 'LinkedIn', 'Alex Danilowicz', 'li-alex-avatar.jpg', 'The MagicOS launch on LinkedIn')] },

  // Louis's "Case Studies for the Website" (2026-12-16). One cover post per case.
  // Only sourced figures. From Louis's document: NL Pearl, Wegic, Wetracked, ImagineArt, the CNN post and LTX's "10+ campaigns".
  // Public counts read on 2026-12-16: Opera 3,988,647 views; ClickUp 3,938,603; Air 619,958; LTX reel 545,467 plays.
  // Sync.so: likes on four posts (9,364 + 3,067 + 1,645 + 316, SentientDash). Polymarket has no figure yet, so it shows none.
  { id: 'opera', service: 'launch', client: 'Opera', context: 'Opera Neon launch', big: '3.9M', label: 'views on the launch post', details: [],
    shots: [cover('opera.jpg', 'https://x.com/nxtopera/status/2055274776013226078', 'X', 'Next Opera', `${W}opera-avatar.jpg`, 'Opera launching Opera Neon on X')] },
  { id: 'clickup', service: 'launch', client: 'ClickUp', context: 'Brain² launch', big: '3.9M', label: 'views on the launch post', details: [],
    shots: [cover('clickup.jpg', 'https://x.com/DJ_CURFEW/status/2069499429292568919', 'X', 'Zeb Evans', `${W}clickup-avatar.jpg`, 'Zeb Evans’ ClickUp launch post on X')] },
  { id: 'wegic', service: 'growth', client: 'Wegic', big: '10x', label: 'ROI from a single post', details: ['1M+ impressions'],
    shots: [ig('DEuYlr2ATV8', 'chatgptricks', 'Wegic campaign post on @chatgptricks', 23263)] },
  { id: 'nlpearl', service: 'growth', client: 'NL Pearl', big: '700%', label: 'ROI from a single campaign', details: ['1,000+ sign-ups'],
    shots: [{ ...ig('DR3DngDjIDQ', 'artificialntellligence', 'NL Pearl campaign post on @artificialntellligence', 2682), avatar: `${U}artificialntellligence.jpg` }] },
  { id: 'wetracked', service: 'growth', client: 'Wetracked', big: '5M+', label: 'revenue', details: [],
    shots: [cover('wetracked.jpg', 'https://www.wetracked.io/', 'wetracked.io', 'Wetracked', '', 'The Wetracked website')] },
  { id: 'ltx', service: 'growth', client: 'LTX Studio', context: '10+ campaigns', big: '545K+', label: 'plays on one reel', details: [],
    shots: [ig('DEcky4ngHFt', 'chatgptricks', 'LTX Studio reel on @chatgptricks', 21706)] },
  { id: 'air', service: 'launch', client: 'Air', context: 'Air Canvas launch', big: '620K', label: 'views on the launch post', details: [],
    shots: [cover('air.jpg', 'https://x.com/airHQ/status/2036442988226945492', 'X', 'Air', `${W}air-avatar.jpg`, 'Air introducing Air Canvas on X')] },
  { id: 'cnn', service: 'launch', client: 'CNN stock-picking post', cta: 'Get a post like this', context: 'Viral LinkedIn post', big: '1M', label: 'impressions', details: [],
    shots: [{ ...cover('cnn.jpg', 'https://www.linkedin.com/posts/louis-gleeson-a86144211_cnn-just-said-that-ai-can-pick-stocks-better-activity-7289529261370028033-Swtz', 'LinkedIn', 'Louis Gleeson', `${U}aigleeson.jpg`, 'Louis Gleeson’s LinkedIn post about AI picking stocks'), likes: 1386 }] },
  { id: 'imagineart', service: 'growth', client: 'ImagineArt', context: '3 launches', big: '57', label: 'posts across 19+ network pages', details: [],
    shots: [{ ...ig('DYm6gGLjuXb', 'artificialntellligence', 'ImagineArt Film Studio post on @artificialntellligence', 624), avatar: `${U}artificialntellligence.jpg` }] },
  { id: 'sync', service: 'growth', client: 'Sync.so', context: 'Lipsync-2-Pro launch', big: '14K+', label: 'likes across 4 posts', details: [],
    shots: [ig('DN3W66hwLkb', 'chatgptricks', 'Sync.so campaign post on @chatgptricks', 9262)] },
  { id: 'polymarket', service: 'growth', client: 'Polymarket', context: 'Posts on @chatgptricks', details: [],
    shots: [ig('DRveEmqjR6U', 'chatgptricks', 'Polymarket post on @chatgptricks', 1475)] },
];

// Which service each case was: Growth = Instagram creator campaigns (standard-campaigns deck),
// Viral launch = X and LinkedIn launch amplification (launch-amplification deck).
const services = { growth: { label: 'Growth campaign', href: '/growth-campaigns' }, launch: { label: 'Viral launch', href: '/viral-launch-campaigns' } };
const tag = item => { const s = services[item.service]; return `<a class="rx-tag rx-tag--${item.service}" href="${s.href}">${s.label}</a>`; };
const cta = item => `<a class="rx-cta" href="#contact" data-cta-case="${e(item.id)}">${e(item.cta || `Get results like ${item.client}`)} <span aria-hidden="true">→</span></a>`;

const n = v => v.toLocaleString('en-US');
const head = (s, top) => `<span class="rx-post-top">${s.avatar ? `<img src="${e(s.avatar)}" alt="" width="30" height="30" loading="lazy">` : `<i aria-hidden="true">${e(s.name[0].toUpperCase())}</i>`}<span><b>${e(s.name)}</b><small>${s.platform}</small></span>${top ? '<em class="rx-badge">✦ Top post</em>' : ''}</span>`;
const slide = (item, s, i) => `<a class="rx-slide${s.platform === 'Instagram' ? '' : ' rx-slide--light'}" href="${e(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open the ${e(item.client)} post by ${e(s.name)} on ${s.platform}">${head(s, i === 0 && item.shots.length > 1)}<span class="rx-post-media"><img src="${e(s.img)}" alt="${e(s.alt)}" width="${s.w}" height="${s.h}" loading="lazy"></span><span class="rx-post-foot">${s.likes ? `<b>${n(s.likes)}</b> likes` : `See it on ${s.platform}`}<span aria-hidden="true">↗</span></span></a>`;
const art = item => `<div class="rx-art"><div class="rx-post"><div class="rx-track" data-rx-track tabindex="0" aria-label="${e(item.client)} posts">${item.shots.map((s, i) => slide(item, s, i)).join('')}</div><span class="rx-shine" aria-hidden="true"></span></div>${item.shots.length > 1 ? `<div class="rx-nav"><button type="button" class="rx-arrow" data-rx-prev aria-label="Previous ${e(item.client)} post">←</button><span class="rx-dots">${item.shots.map((_, i) => `<i${i ? '' : ' class="is-on"'}></i>`).join('')}</span><button type="button" class="rx-arrow" data-rx-next aria-label="Next ${e(item.client)} post">→</button></div>` : ''}</div>`;
// The full-width lead case (Artisan) shows all its posts side by side on desktop, top post in front;
// on phones it falls back to the same carousel as the other cases.
const fan = item => `<div class="rx-fan" aria-hidden="false">${item.shots.map((s, i) => `<div class="rx-post rx-fan-card${i ? '' : ' is-top'}"><div class="rx-track">${slide(item, s, i)}</div>${i ? '' : '<span class="rx-shine" aria-hidden="true"></span>'}</div>`).join('')}</div>`;
const card = item => `<article class="rx-case rx-case--${item.id} rx-case--svc-${item.service}"><div class="rx-copy">${tag(item)}<p class="rx-client"><b>${e(item.client)}</b>${item.context ? `<span>${e(item.context)}</span>` : ''}</p>${item.big ? `<p class="rx-figure"><strong>${e(item.big)}</strong><span>${e(item.label)}</span></p>` : ''}${item.details.length ? `<ul class="rx-details">${item.details.map(d => `<li>${e(d)}</li>`).join('')}</ul>` : ''}${cta(item)}</div>${item.id === 'artisan' ? `<div class="rx-art rx-art--lead">${fan(item)}${art(item).replace(/^<div class="rx-art">/, '<div class="rx-art rx-art--carousel">')}</div>` : art(item)}</article>`;

// Fills the last slot of the two-column wall.
const next = `<article class="rx-case rx-case--next"><p><span>Your brand</span> <span>could be <em>next.</em></span></p><a class="rx-cta" href="#contact">Work with us <span aria-hidden="true">→</span></a></article>`;
// Phones show the first nine cases; v2-interactions.js folds the rest behind this button.
const seeMore = `<button type="button" class="rx-see-more" data-rx-more="9" aria-expanded="false" aria-controls="rx-grid" hidden>See more case studies <span aria-hidden="true">↓</span></button>`;

export const receiptsWall = () => `<section class="rx-wall shell" id="work" aria-labelledby="rx-title"><h2 id="rx-title" data-reveal>The <em class="type-accent">receipts.</em></h2><div class="rx-grid" id="rx-grid">${receiptCases.map(card).join('')}${next}</div>${seeMore}</section>`;
