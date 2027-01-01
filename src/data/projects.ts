import animeAwardsImg from '../../images/projects/anime-awards.webp';
import sandroneImg from '../../images/projects/sandrone.webp';
import swapCalculatorImg from '../../images/projects/swap-calculator.webp';
import arlecchinoImg from '../../images/projects/arlecchino.webp';
import lyneyImg from '../../images/projects/lyney.webp';
import morsImg from '../../images/projects/mors.webp';
import zibaiImg from '../../images/projects/zibai.webp';

export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  websiteUrl?: string;
  github: {
    owner: string;
    repo: string;
  };
  showcaseImage?: string;
}

export const projects: Project[] = [
  {
    id: 'zibai',
    name: 'Zibai',
    description:
      'Zibai allows users to draw pixel art on a 32 by 32 grid and submit the sprite to Supabase for an admin to download and load into the Horse Race Tests engine, made for NUSCAS\' activity space at EOY 2026.',
    tags: ['React', 'Supabase'],
    websiteUrl: "https://zibai.vercel.app/",
    github: {
      owner: 'nuscas-official',
      repo: 'Zibai',
    },
    showcaseImage: zibaiImg
  },
  {
    id: 'mors',
    name: 'Mors',
    description:
      'Mors is a companion web app for NUSCAS\' Halloween Event. It mainly supports the werewolf gameplay during the event, and its design motif came from Genshin\'s 7.0 archon quest, where eliminated players have a cross over their faces, done by having an admin placing a marker on every user\'s face initially.',
    tags: ['React', 'Supabase'],
    websiteUrl: "https://mors-zeta.vercel.app/",
    github: {
      owner: 'nuscas-official',
      repo: 'Mors',
    },
    showcaseImage: morsImg
  },
  {
    id: 'lyney',
    name: 'Lyney',
    description:
      'Lyney is a card companion app to run a board game for NUSCAS\' orientation event. It supported approximately 100 participants across 9 groups and saved the club a hefty sum of money from printing out physical cards.',
    tags: ['React', 'Supabase'],
    websiteUrl: "https://lyney.vercel.app/",
    github: {
      owner: 'nuscas-official',
      repo: 'Lyney',
    },
    showcaseImage: lyneyImg
  },
  {
    id: 'arlecchino',
    name: 'Arlecchino',
    description:
      'Arlecchino is a Kahoot clone built for NUSCAS\' welcome tea event. We wanted to hold an ACG quiz to give out some sponsored prizes, but Kahoot free only supports 10 users and we had 150+ people coming to our event.',
    tags: ['React', 'Neon Postgres', 'Cloudflare'],
    websiteUrl: "https://arlecchino-quiz.pages.dev/",
    github: {
      owner: 'nuscas-official',
      repo: 'Arlecchino',
    },
    showcaseImage: arlecchinoImg
  },
  {
    id: 'swap-calculator',
    name: 'Swap Calculator',
    description:
      'A web app for building swap curves and calculating financial data like deltas and projected cashflow.',
    tags: ['Python', 'JavaScript', 'Render'],
    websiteUrl: 'https://interest-rate-calculator-dgu1.onrender.com/',
    github: {
      owner: 'podledges',
      repo: 'Swap-Calculator',
    },
    showcaseImage: swapCalculatorImg
  },
  {
    id: 'nuscas-anime-awards',
    name: 'NUSCAS Anime Awards',
    description:
      'A site for club members to vote for their favorite series and showcases the final winners in an interactive format.',
    tags: ['JavaScript', 'Google Apps Script'],
    websiteUrl: "https://nuscas-official.github.io/NUSCAS-Anime-Awards/",
    github: {
      owner: 'nuscas-official',
      repo: 'NUSCAS-Anime-Awards',
    },
    showcaseImage: animeAwardsImg
  },
  {
    id: 'sandrone',
    name: 'Sandrone',
    description:
      'A task management chatbot inspired by the epoynomous character from Genshin Impact.',
    tags: ['Java', 'Gradle'],
    websiteUrl: 'https://iota113.github.io/Sandrone/',
    github: {
      owner: 'Iota113',
      repo: 'Sandrone',
    },
    showcaseImage: sandroneImg
  },
];
