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
      {item.image && <div className={`fa-inner-hero-photo${item.imageFit === 'contain' ? ' fa-inner-hero-photo--contain' : ''}`}><img src={item.image} alt={item.imageAlt || ''} fetchPriority="high"/></div>}
    </section>
    <div id="page-content">
      {item.blocks.map(block => {
        const paper = Boolean(block.cover);
        const pdf = block.links?.find(link => link.href.endsWith('.pdf'))?.href;
        return <section className={`fa-editorial container${paper ? ' fa-editorial--paper' : ''}${block.image ? ' fa-editorial--banner' : ''}`} key={block.heading}>
          {block.image && <figure className="fa-session-banner"><img src={block.image} alt={block.imageAlt || ''} width="1800" height="497"/></figure>}
          {paper
            ? <a className="fa-paper-cover" href={pdf || block.cover} aria-label={block.coverAlt || block.heading}>
                <img src={block.cover} alt={block.coverAlt || ''} width={block.coverWidth} height={block.coverHeight}/>
              </a>
            : <div>{block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}<h2>{block.heading}</h2></div>}
          <div>
            {paper && <>{block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}<h2>{block.heading}</h2></>}
            {block.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {block.links?.map(link => <p key={link.href}><a className="text-link" href={link.href} {...(/^https?:/.test(link.href) ? {target: '_blank', rel: 'noreferrer'} : {})}>{link.label} <ArrowUpRight size={16} aria-hidden="true"/></a></p>)}
          </div>
        </section>;
      })}
    </div>
  </div>;
}
