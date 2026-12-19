import React from 'react';
import {ExternalLink} from 'lucide-react';
import {Card, Chip, PageHeader} from './ui/index.jsx';
import {websiteSections} from './site-catalogue.js';

export default function SitePages({section}) {
  const current = websiteSections[section];
  if (!current) return <div className="fa-page"><PageHeader title="Website pages" subtitle="That section is not on the website."/></div>;
  return <div className="fa-page">
    <PageHeader title={current.title} subtitle={current.blurb}/>
    <Card>
      <div className="fa-tablewrap">
        <table className="fa-table">
          <thead><tr><th>Page</th><th>On the website</th><th className="is-actions"><span className="fa-sr">Open</span></th></tr></thead>
          <tbody>{current.items.map(item => <tr key={item.id}>
            <td><div className="fa-title-cell">{item.image ? <img className="fa-thumb" src={item.image} alt="" loading="lazy"/> : null}
              <div className="fa-title-text"><a href={item.href} target="_blank" rel="noreferrer">{item.title}</a><small>{item.summary}</small></div></div></td>
            <td>{item.closed ? <Chip tone="warning">{item.detail}</Chip> : <span>{item.detail}</span>}</td>
            <td className="is-actions"><a className="fa-btn is-ghost is-sm" href={item.href} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true"/>View</a></td>
          </tr>)}</tbody>
        </table>
      </div>
    </Card>
  </div>;
}
