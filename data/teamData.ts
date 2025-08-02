import { TeamMember } from '../types';

export const teamData: { [departmentId: string]: TeamMember[] } = {
  'design-development': [
    {
      id: 'dd-member-1',
      name: 'Pat Fry',
      role: 'Chief Technical Officer',
      avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80',
      email: 'p.fry@williamsf1.com',
      phone: '+44 1235 777 700',
      previousRole: {
        title: 'Chief Technical Officer',
        company: 'Alpine F1 Team',
      },
      funFact: "A veteran F1 engineer who has worked for Benetton, McLaren, Ferrari, and Renault/Alpine. He enjoys cycling long distances to stay sharp.",
    },
    {
        id: 'dd-member-2',
        name: 'Adam Kenyon',
        role: 'Head of Aerodynamics',
        avatarUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
        email: 'a.kenyon@williamsf1.com',
        phone: '+44 1235 777 701',
        previousRole: {
          title: 'Aerodynamics Team Leader',
          company: 'Mercedes-AMG Petronas F1 Team',
        },
        funFact: "An avid sailor, I find the principles of fluid dynamics in sailing are fascinatingly similar to F1 aerodynamics.",
      }
  ],
  'finance': [
    {
      id: 'fin-member-1',
      name: 'Jennifer Horsey',
      role: 'Chief Financial Officer',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
      email: 'j.horsey@williamsf1.com',
      phone: '+44 1235 777 702',
      previousRole: {
        title: 'Finance Director',
        company: 'Aston Martin Lagonda',
      },
      funFact: "I ran the London Marathon last year to raise money for charity. The discipline of training is very similar to financial planning!",
    }
  ],
  'human-resources': [
    {
      id: 'hr-member-1',
      name: 'Frederica Stevenson',
      role: 'Chief People Officer',
      avatarUrl: 'https://images.unsplash.com/photo-1521146764736-56c929d59c83?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
      email: 'f.stevenson@williamsf1.com',
      phone: '+44 1235 777 703',
      previousRole: {
        title: 'HR Director, F1',
        company: 'McLaren Racing',
      },
      funFact: "I'm an amateur landscape painter. Capturing the scenery around Grove helps me unwind from the fast pace of F1.",
    }
  ],
  'manufacturing': [
    {
        id: 'man-member-1',
        name: 'Paul Spencer',
        role: 'Head of Manufacturing',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
        email: 'p.spencer@williamsf1.com',
        phone: '+44 1235 777 704',
        previousRole: {
          title: 'Production Director',
          company: 'Prodrive',
        },
        funFact: 'I build custom furniture from reclaimed materials. There is something satisfying about giving old materials a new purpose.',
    },
    {
        id: 'man-member-2',
        name: 'Maria Costa',
        role: 'Senior Composites Technician',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=928&q=80',
        email: 'm.costa@williamsf1.com',
        phone: '+44 1235 777 705',
        previousRole: {
          title: 'Laminator',
          company: 'Sunseeker Yachts',
        },
        funFact: "Precision is my passion. I'm also a trained watchmaker, and I enjoy the intricate work on both large and small scales.",
    }
  ],
  'testing': [
    {
      id: 'test-member-1',
      name: "Dave Robson",
      role: 'Head of Vehicle Performance',
      avatarUrl: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1590&q=80',
      email: 'd.robson@williamsf1.com',
      phone: '+44 1235 777 706',
      previousRole: {
        title: 'Senior Race Engineer',
        company: 'Williams Racing',
      },
      funFact: "I play lead guitar in a local cover band. We mostly play classic rock from the 70s and 80s.",
    }
  ],
  'team-operations': [
    {
      id: 'ops-member-1',
      name: 'Sven Smeets',
      role: 'Sporting Director',
      avatarUrl: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1160&q=80',
      email: 's.smeets@williamsf1.com',
      phone: '+44 1235 777 707',
      previousRole: {
        title: 'Motorsport Director',
        company: 'Volkswagen Motorsport',
      },
      funFact: "Before moving into management, I was a professional rally co-driver and competed in the World Rally Championship.",
    }
  ],
  'media-and-marketing': [
    {
      id: 'media-member-1',
      name: 'Sophie Ogg',
      role: 'Head of Communications',
      avatarUrl: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
      email: 's.ogg@williamsf1.com',
      phone: '+44 1235 777 708',
      previousRole: {
        title: 'Senior Communications Manager',
        company: 'Formula 1',
      },
      funFact: "I have a collection of over 100 vintage F1 race programmes, with the oldest one being from the 1955 British Grand Prix.",
    }
  ],
  'safety': [
    {
      id: 'safety-member-1',
      name: 'Andrew Murdoch',
      role: 'Head of Safety',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80',
      email: 'a.murdoch@williamsf1.com',
      phone: '+44 1235 777 709',
      previousRole: {
        title: 'Senior Race Engineer',
        company: 'Williams Racing',
      },
      funFact: "On weekends, I volunteer as a certified track marshal at local club racing events at Silverstone.",
    }
  ],
  'regulatory': [
    {
      id: 'reg-member-1',
      name: 'Tony O\'Neill',
      role: 'Head of Sporting Regulations',
      avatarUrl: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1674&q=80',
      email: 't.oneill@williamsf1.com',
      phone: '+44 1235 777 710',
      previousRole: {
        title: 'Sporting Delegate',
        company: 'FIA',
      },
      funFact: "I am a qualified pilot and enjoy flying small aircraft over the English countryside when I'm not dissecting the F1 rulebook.",
    }
  ],
  'portfolio-office': [
    {
        id: 'po-member-1',
        name: 'James Vowles',
        role: 'Team Principal',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
        email: 'j.vowles@williamsf1.com',
        phone: '+44 1235 777 711',
        previousRole: {
          title: 'Motorsport Strategy Director',
          company: 'Mercedes-AMG Petronas F1 Team',
        },
        funFact: 'I am an accomplished endurance runner and often participate in marathons to clear my head and test my own limits.',
    },
    {
        id: 'po-member-2',
        name: 'Jane Atherton',
        role: 'Head of Programme Management',
        avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=761&q=80',
        email: 'j.atherton@williamsf1.com',
        phone: '+44 1235 777 712',
        previousRole: {
          title: 'Senior Project Manager',
          company: 'Babcock International',
        },
        funFact: "I speak five languages fluently and I'm currently learning my sixth: Japanese.",
    }
  ],
};