import {programmes} from '../pages/programmes-content.js';
import {policyBriefs} from '../pages/policy-content.js';
import {opportunityPathways, internshipProgramme} from '../pages/opportunities-content.js';
import {partners} from '../partners.js';

const slugOf = path => path.split('/').filter(Boolean).at(-1) || '';

export const programmePages = programmes.map(item => ({
  id: item.id,
  title: item.label,
  summary: item.summary,
  href: item.path,
  slug: slugOf(item.path),
  kind: item.kind,
  image: item.image || item.blocks.find(block => block.cover)?.cover || '',
  detail: item.blocks[0]?.heading || item.eyebrow,
}));

export const policyPages = policyBriefs.map(brief => ({
  id: brief.id,
  title: brief.title,
  summary: brief.summary,
  href: brief.url,
  detail: `Issue ${brief.issue} · ${brief.date}`,
  image: `${brief.base}/cover.webp`,
}));

export const opportunityPages = [...opportunityPathways, internshipProgramme].map(item => ({
  id: item.id,
  title: item.title,
  summary: item.summary,
  href: item.path,
  detail: item.status,
  closed: /closed|no current|no specific|not announced|not listed/i.test(`${item.status} ${item.statusDetail}`),
}));

export const partnerPages = partners.map(partner => ({
  id: partner.id,
  title: partner.name,
  summary: partner.caption || '',
  href: `/partners/#${partner.id}`,
  detail: 'Listed on the partners page',
  image: partner.logo,
}));

export const websiteSections = {
  programmes: {title: 'Programmes', blurb: 'Programme and research pages currently on the website.', items: programmePages},
  policy: {title: 'Policy briefs', blurb: 'Published policy briefs and their current summaries.', items: policyPages},
  opportunities: {title: 'Opportunities', blurb: 'Pathway pages and the status shown to visitors. Closed intakes stay marked closed.', items: opportunityPages},
  partners: {title: 'Partners', blurb: 'Organisations currently listed on the partners page.', items: partnerPages},
};

export function programmeDocument(item) {
  const content = [];
  for (const block of item.blocks ?? []) {
    if (block.heading) content.push({type: 'heading', attrs: {level: 2}, content: [{type: 'text', text: block.heading}]});
    if (block.cover) content.push({type: 'image', attrs: {src: block.cover, alt: block.coverAlt || block.heading || ''}});
    for (const paragraph of block.paragraphs ?? []) content.push({type: 'paragraph', content: [{type: 'text', text: paragraph}]});
    for (const link of block.links ?? []) {
      if (!link?.label || !link?.href) continue;
      content.push({type: 'paragraph', content: [{type: 'text', text: link.label, marks: [{type: 'link', attrs: {href: link.href}}]}]});
    }
  }
  return {type: 'doc', content};
}
