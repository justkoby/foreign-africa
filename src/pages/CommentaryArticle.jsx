import React, {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, ArrowUpRight, Clock3} from 'lucide-react';
import {commentaries, commentaryUrl} from './commentaries-content.js';
import {commentaryDate} from './commentaries-search.js';
import {useArticle, usePublished} from './use-published.js';
import './commentary-article.css';

function asCommentary(item) {
  return {id: item.slug, slug: item.slug, title: item.title, summary: item.summary, topic: item.category || 'Commentary', authors: item.authorName ? item.authorName.split(' · ') : [], date: String(item.publishedAt || '').slice(0, 10), image: item.image || '', imageAlt: item.imageAlt || '', readMinutes: item.readMinutes || 1, html: item.html || ''};
}

const allowed = new Set(['p', 'em', 'strong', 'sup', 'blockquote', 'figure', 'h3']);

function renderNode(node, key) {
  if (typeof node === 'string') return node.trim() ? node : null;
  if (!node?.tag) return null;
  const kids = (node.children || []).map((child, index) => renderNode(child, index));
  if (node.tag === 'br') return <br key={key}/>;
  if (node.tag === 'img') {
    if (!String(node.src || '').startsWith('/images/')) return null;
    return <img key={key} src={node.src} alt={node.alt || ''} width={node.width} height={node.height} loading="lazy"/>;
  }
  if (node.tag === 'a') {
    const href = node.href || '';
    if (!/^(https?:\/\/|mailto:|\/|#)/.test(href)) return <span key={key}>{kids}</span>;
    return <a key={key} href={href} {...(href.startsWith('http') ? {target: '_blank', rel: 'noreferrer'} : {})}>{kids}</a>;
  }
  const Tag = node.tag === 'h6' ? 'p' : node.tag;
  if (!allowed.has(Tag) && Tag !== 'p') return <span key={key}>{kids}</span>;
  return <Tag key={key}>{kids}</Tag>;
}

export default function CommentaryArticle({slug, id}) {
  const article = useArticle('commentary', slug || id);
  const archive = usePublished('commentary');
  const local = commentaries.find(item => item.slug === slug || item.id === id || item.id === slug) || null;
  const [localBody, setLocalBody] = useState(null);
  useEffect(() => {
    if (article.status !== 'error' || !local) return undefined;
    let cancel = false;
    fetch(`/content/commentaries/${local.id}.json`)
      .then(response => response.ok ? response.json() : Promise.reject())
      .then(data => { if (!cancel) setLocalBody(data.content || []); })
      .catch(() => { if (!cancel) setLocalBody(false); });
    return () => { cancel = true; };
  }, [article.status, local]);
  const item = article.item ? asCommentary(article.item) : (article.status === 'error' && local && localBody ? local : null);
  const catalogue = (archive.status === 'error' ? commentaries : archive.items.map(asCommentary)).filter(entry => entry.date);
  const sorted = catalogue.slice().sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  const currentIndex = sorted.findIndex(other => other.slug === item?.slug);
  const nextArticle = currentIndex > 0 ? sorted[currentIndex - 1] : null;
  const prevArticle = (currentIndex >= 0 && currentIndex < sorted.length - 1) ? sorted[currentIndex + 1] : null;
  const related = catalogue.filter(other => other.slug !== item?.slug).slice(0, 3);
  useEffect(() => { if (item?.title) document.title = `${item.title} — Foreign Africa`; }, [item?.title]);
  if (article.status === 'loading' || (article.status === 'error' && local && localBody === null)) return <article className="fa-inner-page commentary-reader"><p className="container" role="status">Loading commentary…</p></article>;
  if (!item) return <article className="fa-inner-page commentary-reader"><div className="container" role="alert"><h2>This commentary is not available.</h2><p>{article.error || 'It may be unpublished.'}</p><a className="button gold" href="/blog/">Back to commentaries</a></div></article>;
  return <article className="fa-inner-page commentary-reader"><header className="article-heading"><div className="container"><a className="text-link article-back" href="/blog/"><ArrowLeft size={16} aria-hidden="true"/>All commentaries</a><p className="eyebrow">{item.topic} / COMMENTARY</p><h1>{item.title}</h1><p className="article-deck">{item.summary}</p><div className="article-byline"><p>By <strong>{item.authors.join(' · ')}</strong></p><div><time dateTime={item.date}>{item.date ? commentaryDate(item.date) : ''}</time><span><Clock3 size={15} aria-hidden="true"/>About {item.readMinutes} min read</span></div></div></div></header>{item.image && <div className="container"><figure className="article-cover"><img src={item.image} alt={item.imageAlt || ''} fetchPriority="high"/></figure></div>}<div className="article-reading-layout container"><aside className="article-reading-aside"><p className="eyebrow">FOREIGN AFRICA</p><p>African perspectives.<br/>Global conversations.</p><a className="text-link" href="/policy-briefs/">Explore policy briefs <ArrowUpRight size={15} aria-hidden="true"/></a></aside><div className="article-prose">{item.html ? <div dangerouslySetInnerHTML={{__html: item.html}}/> : (localBody || []).map((node, index) => renderNode(node, index))}<div className="article-end"><span aria-hidden="true"/><a className="text-link" href="/blog/"><ArrowLeft size={16} aria-hidden="true"/>Back to commentaries</a></div></div></div>{(prevArticle || nextArticle) && (<nav className="container article-nav" aria-label="Commentary pagination"><div className="article-nav-prev">{prevArticle && (<a href={commentaryUrl(prevArticle)} className="article-nav-card"><span className="article-nav-direction"><ArrowLeft size={14} aria-hidden="true"/> Previous commentary</span><strong className="article-nav-title">{prevArticle.title}</strong></a>)}</div><div className="article-nav-next">{nextArticle && (<a href={commentaryUrl(nextArticle)} className="article-nav-card"><span className="article-nav-direction">Next commentary <ArrowRight size={14} aria-hidden="true"/></span><strong className="article-nav-title">{nextArticle.title}</strong></a>)}</div></nav>)}<section className="article-related container"><p className="eyebrow">CONTINUE THE CONVERSATION</p><h2>More perspectives.</h2><div>{related.map(other => <a key={other.slug} href={commentaryUrl(other)}><span className="eyebrow">{other.topic}</span><h3>{other.title}</h3><span className="text-link">Read commentary <ArrowUpRight size={17} aria-hidden="true"/></span></a>)}</div></section></article>;
}
