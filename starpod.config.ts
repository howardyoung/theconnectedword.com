import { defineStarpodConfig } from 'starpod/config';

// Until the show is live on Transistor, the site reads the local preview feed
// that the production repo builds (`uv run tcw preview-feed`, served on :4500).
// Set STARPOD_RSS_FEED to the Transistor feed URL to switch.
const rssFeed =
  process.env.STARPOD_RSS_FEED ?? 'http://localhost:4500/preview/feed.xml';

export default defineStarpodConfig({
  blurb: 'Daily Scripture, anchored in the church year.',
  description:
    'The Connected Word: Daily Scripture and Faith is a short daily reading and reflection from the Berean Standard Bible. Each week follows Sunday’s ELCA lectionary Gospel through seven connected episodes: the Old Testament root, the Psalm, the apostolic echo, a cross-reference, everyday vocation, and a bridge to the next Sunday. Christ-centered, grounded in grace, and about five minutes a day.',
  hosts: [
    {
      name: 'Howard',
      bio: 'Host of The Connected Word.',
      img: 'howard-young.jpg',
      website: 'https://howardyoung.co',
      twitter: 'https://x.com/howard_o_young',
      github: 'https://github.com/howardyoung/'
    }
  ],
  platforms: {},
  rssFeed,
  links: [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61584949984432',
      icon: 'external'
    }
  ]
});
