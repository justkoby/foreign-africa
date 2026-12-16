import cohort from '../../public/content/news/6227.json' with {type: 'json'};
import xenophobia from '../../public/content/news/6231.json' with {type: 'json'};
import europe from '../../public/content/news/6184.json' with {type: 'json'};

const bodies = [cohort, xenophobia, europe];
export function newsBody(key) {
  return bodies.find(item => item.slug === key || item.id === String(key)) ?? null;
}
