// "The receipts" on Home: every case study, with the same post screenshots as the decks.
// SOURCES: numbers from Louis's "Website Feedback: Homepage Round 2" (2026-12-02).
// Artisan screenshots: decks/standard-campaigns (posts.py ARTISAN). Higgsfield, OpenAI and
// Abacus: the Growth page results (decks/standard-campaigns RESULTS). Lotus, Decart and
// Magic Patterns: decks/launch-amplification case slides.
import { escapeHtml as e } from './social-meta.mjs';

const ig = (code, alt) => ({ img: `/assets/v2/growth/posts/${code}.jpg`, url: `https://www.instagram.com/p/${code}/`, platform: 'Instagram', alt, w: 720, h: 900 });
const shot = (img, url, platform, alt) => ({ img: `/assets/v2/launch/${img}`, url, platform, alt, w: 568, h: 620 });

export const receiptCases = [
  { id: 'artisan', service: 'growth', client: 'Artisan', context: '“Stop Hiring Humans” campaign', big: '1B+', label: 'impressions',
    details: ['$2M+ new ARR', 'Brand recognition in San Francisco up from 5% to 70%'],
    shots: [ig('DD6x4v4xHyn', 'Post about Artisan’s “Stop Hiring Humans” campaign on @chatgptricks'), ig('DDjBmpLJBlq', 'Artisan campaign post'), ig('DIWJYSwSl2J', 'Artisan campaign post')] },
  { id: 'higgsfield', service: 'growth', client: 'Higgsfield', big: '150M+', label: 'views', details: [],
    shots: [ig('DWl7nJhjZgh', 'Higgsfield campaign post'), ig('DeZ7YfHJsoC', 'Higgsfield campaign post'), ig('DdZz14knWs5', 'Higgsfield campaign post')] },
  { id: 'abacus', service: 'growth', client: 'Abacus', big: '50M+', label: 'views', details: [],
    shots: [ig('DJWvGUITmGI', 'Abacus campaign post'), ig('DG3NY12vVW8', 'Abacus campaign post'), ig('DVh2jCkgHFC', 'Abacus campaign post')] },
  { id: 'openai', service: 'growth', client: 'OpenAI', context: 'Partnerships', big: '15M+', label: 'views through partnerships', details: [],
    shots: [ig('DJ_sxdnAa40', 'OpenAI partnership post'), ig('DNlYktOp8R3', 'OpenAI partnership post'), ig('DMI1FPEvsps', 'OpenAI partnership post')] },
  { id: 'lotus', service: 'launch', client: 'Lotus AI', context: 'Funding announcement', big: '8.4M', label: 'views across X and LinkedIn', details: ['50,000+ sign-ups'],
    shots: [shot('kj.png', 'https://x.com/kjdhaliwal/status/2018731342113247533', 'X', 'KJ Dhaliwal announcing Lotus AI’s round on X'), shot('li_kj.png', 'https://www.linkedin.com/posts/kjdhaliwal_today-were-announcing-that-lotus-health-ugcPost-7424499279899324433-TmVA/', 'LinkedIn', 'The same announcement on LinkedIn')] },
  { id: 'decart', service: 'launch', client: 'Decart', context: 'Lucy 2.5 launch', big: '6.6M', label: 'views across X and LinkedIn', details: ['5,000+ sign-ups'],
    shots: [shot('decart.png', 'https://x.com/DecartAI/status/2077801728213156044', 'X', 'Decart introducing Lucy 2.5 on X'), shot('li_decart.png', 'https://www.linkedin.com/posts/kfir-aberman-502703131_today-at-decart-were-introducing-lucy-ugcPost-7483894835591004160-rlkk/', 'LinkedIn', 'The Lucy launch on LinkedIn')] },
  { id: 'magic-patterns', service: 'launch', client: 'Magic Patterns', context: 'MagicOS launch', big: '1.3M+', label: 'views on X', details: ['390x the founder’s usual post views'],
    shots: [shot('alex.png', 'https://x.com/alexdanilowicz/status/2110030443466940671', 'X', 'Alex Danilowicz launching MagicOS on X'), shot('li_alex.png', 'https://www.linkedin.com/feed/update/urn:li:activity:7515795582733672448/', 'LinkedIn', 'The MagicOS launch on LinkedIn')] },
];

// Which service each case was: Growth = Instagram creator campaigns (standard-campaigns deck),
// Viral launch = X and LinkedIn launch amplification (launch-amplification deck).
const services = { growth: { label: 'Growth campaign', href: '/growth-campaigns' }, launch: { label: 'Viral launch', href: '/viral-launch-campaigns' } };
const tag = item => { const s = services[item.service]; return `<a class="rx-tag rx-tag--${item.service}" href="${s.href}">${s.label}</a>`; };
const cta = item => `<a class="rx-cta" href="#contact" data-cta-case="${e(item.id)}">Get results like ${e(item.client)} <span aria-hidden="true">→</span></a>`;

const media = item => `<div class="rx-media rx-media--${item.shots.length}">${item.shots.map(s => `<a class="rx-shot" href="${e(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open the ${e(item.client)} post on ${s.platform}"><img src="${e(s.img)}" alt="${e(s.alt)}" width="${s.w}" height="${s.h}" loading="lazy"><span>${s.platform}</span></a>`).join('')}</div>`;
const card = item => `<article class="rx-case rx-case--${item.id}"><div class="rx-copy">${tag(item)}<p class="rx-client"><b>${e(item.client)}</b>${item.context ? `<span>${e(item.context)}</span>` : ''}</p><p class="rx-figure"><strong>${e(item.big)}</strong><span>${e(item.label)}</span></p>${item.details.length ? `<ul class="rx-details">${item.details.map(d => `<li>${e(d)}</li>`).join('')}</ul>` : ''}${cta(item)}</div>${media(item)}</article>`;

export const receiptsWall = () => `<section class="rx-wall shell" id="work" aria-labelledby="rx-title"><h2 id="rx-title" data-reveal>The <em class="type-accent">receipts.</em></h2><div class="rx-grid">${receiptCases.map(card).join('')}</div></section>`;
