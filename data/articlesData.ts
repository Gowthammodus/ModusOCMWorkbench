import { Article, FilterCategory } from '../types';
import { documentLibraryData } from './documentLibraryData';

export const filterCategories: FilterCategory[] = [
    {
        id: 'programmes',
        title: 'Programmes',
        items: documentLibraryData.map(d => ({ id: d.id, name: d.name }))
    },
    {
        id: 'pillars',
        title: 'Strategic Pillar',
        items: [
            { id: 'customer', name: 'Customer' },
            { id: 'international', name: 'International' },
            { id: 'multi-channel', name: 'Multi-Channel' },
            { id: 'operational-effectiveness', name: 'Operational Effectiveness' },
            { id: 'uk-retail', name: 'UK Retail' }
        ]
    },
    {
        id: 'divisions',
        title: 'Division',
        items: [
            { id: 'bangladesh', name: 'Bangladesh' },
            { id: 'buying-merchandising', name: 'Buying & Merchandising' },
            { id: 'company-wide', name: 'Company-wide' },
            { id: 'concessions', name: 'Concessions' },
            { id: 'distribution', name: 'Distribution' },
            { id: 'e-commerce', name: 'E-Commerce' },
            { id: 'facilities', name: 'Facilities' },
            { id: 'finance', name: 'Finance' },
            { id: 'food-services', name: 'Food Services' },
            { id: 'franchise-partners', name: 'Franchise Partners' },
            { id: 'human-resources', name: 'Human Resources' },
        ]
    }
];

export const articles: Article[] = [
    {
        id: 'article-1',
        title: 'Oliver Bearman: A Race In My Words',
        description: "Oliver Bearman's certainly been keeping himself busy during the break before the final round, getting his first taste of Formula 1 machinery and preparing to make his debut for...",
        imageUrl: 'https://www.total-motorsport.com/wp-content/uploads/2024/05/1020178027-SUT-20240516-GP2407_080648DSC_3407-701-scaled.jpg',
        tags: {
            programmes: ['design-development', 'testing'],
            pillars: ['customer'],
            divisions: ['e-commerce']
        }
    },
    {
        id: 'article-2',
        title: 'Texas artist Bode Robinson brings her magic to F1 Academy for the Grand Finale in Austin this weekend.',
        description: 'At its heart, F1 Academy aims to bring inspiring young girls and women through the power of motorsport....',
        imageUrl: 'https://res.cloudinary.com/prod-f2f3/ar_16:9,c_fill,dpr_1.0,f_auto,g_auto,h_563,w_1000/v1/FA/Global/articles/2023/10_October/MicrosoftTeams-image_4',
        tags: {
            programmes: ['media-and-marketing'],
            pillars: ['international'],
            divisions: ['franchise-partners']
        }
    },
    {
        id: 'article-3',
        title: "will.i.am releases new F1-inspired single 'LET'S GO'",
        description: "Hot on the heels of his single THE FORMULA – released earlier this year – multi-platinum GRAMMY Award-winning artist will.i.am has unveiled LET’S GO, his new F1-inspired single...",
        imageUrl: 'https://static.wikia.nocookie.net/f1wikia/images/4/4d/Williams.webp/revision/latest?cb=20220216091556',
        tags: {
            programmes: ['media-and-marketing'],
            pillars: ['multi-channel'],
            divisions: ['company-wide']
        }
    },
    {
        id: 'article-4',
        title: 'Sainz Comments on Williams Outqualifying Ferrari Again at Imola',
        description: 'Sainz Comments on Williams Outqualifying Ferrari Again at Imola...',
        imageUrl: 'https://i0.wp.com/thejudge13.com/wp-content/uploads/2024/06/sainz-in-williams-outfit.jpeg?resize=470%2C313&ssl=1',
        tags: {
            programmes: ['team-operations'],
            pillars: ['operational-effectiveness'],
            divisions: ['finance']
        }
    },
    {
        id: 'article-5',
        title: 'Gabriel Bortoleto: The road to Formula 3 title glory',
        description: 'Gabriel Bortoleto grasped the lead of the 2023 Drivers’ Championship at the opening round and refused to relinquish it for a second....',
        imageUrl: 'https://www.the-race.com/content/images/size/w1000/2024/11/XPB_1277806_HiRes--1-.jpg',
        tags: {
            programmes: ['regulatory', 'safety'],
            pillars: ['uk-retail'],
            divisions: ['human-resources']
        }
    }
];
