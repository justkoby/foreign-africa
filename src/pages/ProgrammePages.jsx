import React from 'react';
import {ArrowUpRight} from 'lucide-react';
import {getProgramme} from './programmes-content.js';

export default function ProgrammePage({id}) {
  const item = getProgramme(id);
  if (!item) return null;
  return <div className="fa-inner-page">
    <section className={`fa-inner-hero ${item.image ? '' : 'fa-inner-hero--compact'}`}>
      <div className="container">
        <a className="fa-breadcrumb" href="/">Home <span>/</span> {item.eyebrow}</a>
        <div className="fa-inner-hero-copy">
          <p className="eyebrow">{item.eyebrow}</p>
          <h1>{item.title.map((line, i) => <span key={line}>{i === item.title.length - 1 ? <em>{line}</em> : line}</span>)}</h1>
          <p>{item.summary}</p>
        </div>
      </div>
      {item.image && <div className="fa-inner-hero-photo"><img src={item.image} alt={item.imageAlt || ''} fetchPriority="high"/></div>}
    </section>
    <div id="page-content">
      {item.blocks.map(block => <section className="fa-editorial container" key={block.heading}>
        <div>{block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}<h2>{block.heading}</h2></div>
        <div>
          {block.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {block.links?.map(link => <p key={link.href}><a className="text-link" href={link.href} {...(/^https?:/.test(link.href) ? {target: '_blank', rel: 'noreferrer'} : {})}>{link.label} <ArrowUpRight size={16} aria-hidden="true"/></a></p>)}
        </div>
      </section>)}
    </div>
  </div>;
}
