import { ProjectDetailsData, KeyUpdateItem } from '../types';

export const BASE_PROJECT_DETAILS: Omit<ProjectDetailsData, 'id' | 'name' | 'description'> = {
  projectManager: 'Adrian Hayes',
  businessOwner: 'Dr. Alistair Finch',
  startDate: 'Jun 01, 2025',
  finishDate: 'Mar 31, 2026',
  stage: 'Architectural Planning',
  percentComplete: 10,
  overallHealth: 'Green',
  ragHistory: [
    { period: 'Jul 2024', overall: 'Green', scope: 'Green', schedule: 'Green', budget: 'Green', resources: 'Green', risks: 'Green', issues: 'Green' },
    { period: 'Jun 2024', overall: 'Green', scope: 'Green', schedule: 'Green', budget: 'Green', resources: 'Green', risks: 'Green', issues: 'Green' },
  ],
  quickLinks: [
    { name: 'FIA 2026 Technical Regulations', url: '#' },
    { name: 'CFD Simulation Portal', url: '#' },
    { name: 'Wind Tunnel Schedule', url: '#' },
  ],
  announcements: [
    { title: '2026 Power Unit Supplier Confirmed', date: 'Jul 15, 2024', content: 'Partnership confirmed with power unit supplier for the 2026 season and beyond.' },
    { title: 'Project Kick-off Meeting', date: 'Jun 05, 2024', content: 'Official project kick-off held with all engineering department heads.' },
  ],
  projectAssets: [
    {
      id: 'planning-management',
      title: 'Planning Management',
      links: [
        { id: 'key-updates', name: 'Key Updates', status: 'Not Started' },
        { id: 'deliverables-tracker', name: 'Deliverables Tracker', status: 'Not Started' },
        { id: 'engagement-comms-plan', name: 'Engagement & Comms Plan', status: 'Not Started' },
        { id: 'project-weekly-report', name: 'Project Weekly Report', status: 'Not Started' },
      ],
    },
    {
      id: 'document-management',
      title: 'Document Management',
      links: [
        { id: 'inception', name: 'Inception', status: 'Not Started' },
        { id: 'discovery', name: 'Discovery', status: 'Not Started' },
        { id: 'delivery', name: 'Delivery', status: 'In Progress' },
        { id: 'completed', name: 'Completed', status: 'Completed' },
        { id: 'benefits-realisation', name: 'Benefits and Realisation', status: 'Not Required' },
      ],
    },
    {
      id: 'log-management',
      title: 'Log Management',
      links: [
        { id: 'risks', name: 'Risks', status: 'Not Started' },
        { id: 'issues', name: 'Issues', status: 'Not Started' },
        { id: 'dependencies', name: 'Dependencies', status: 'Not Started' },
        { id: 'actions', name: 'Actions', status: 'Not Started' },
        { id: 'assumptions', name: 'Assumptions', status: 'Not Started' },
      ],
    },
    {
      id: 'reports-management',
      title: 'Reports Management',
      links: [
        { id: 'raid-logs-report', name: 'RAID Log Report', url: 'https://app.powerbi.com/view?r=eyJrIjoiMzI1YTU2MjItYzIxOC00ODk1LWE3M2ItMjk3YmUyOGJjNTM3IiwidCI6IjFiZTNhNTYzLTcyMDctNDg3YS1hMWJmLTRjNjllM2U0OTMwZSJ9', status: 'Not Started' },
        { id: 'stakeholder-impact-analysis-report', name: 'Stakeholder Impact Analysis Report', url: 'https://app.powerbi.com/view?r=eyJrIjoiODJkNzExZDQtNzExOC00ODg4LTg1NjMtOTljMmNiNWY2NjNlIiwidCI6IjFiZTNhNTYzLTcyMDctNDg3YS1hMWJmLTRjNjllM2U0OTMwZSJ9', status: 'Not Started' },
        { id: 'project-plan-report', name: 'Project Plan Report', url: 'https://app.powerbi.com/view?r=eyJrIjoiMmNiYTVhZjgtYTBmZi00MTA2LWEwZjAtNDBlOTc2YWE1ZDdkIiwidCI6IjFiZTNhNTYzLTcyMDctNDg3YS1hMWJmLTRjNjllM2U0OTMwZSJ9', status: 'Not Started' },
        { id: 'project-status-report', name: 'Project Status Report', url: 'https://app.powerbi.com/view?r=eyJrIjoiMmNiYTVhZjgtYTBmZi00MTA2LWEwZjAtNDBlOTc2YWE1ZDdkIiwidCI6IjFiZTNhNTYzLTcyMDctNDg3YS1hMWJmLTRjNjllM2U0OTMwZSJ9', status: 'Not Started' },
        { id: 'raid-logs-overall-status-report', name: 'RAID Logs Overall Status Report', status: 'Not Started' },
        { id: 'risk-logs-report', name: 'Risk Logs Report', status: 'Not Started' },
        { id: 'issue-logs-report', name: 'Issue Logs Report', status: 'Not Started' },
        { id: 'dependencies-logs-report', name: 'Dependencies Logs Report', status: 'Not Started' },
      ],
    },
    {
      id: 'project-plan',
      title: 'Project Plan',
      links: [
        { id: 'key-milestone', name: 'Key Milestone', status: 'Not Started' },
      ],
    },
  ],
  documents: [
    { name: '2026 Technical Directive TD018 Compliance', type: 'Compliance Doc', version: '1.0', lastModified: 'Jul 28, 2024', modifiedBy: 'Adrian Hayes', url: '#' },
    { name: 'FW48-PU-001 Powertrain Layout', type: 'CAD Drawing', version: '0.1', lastModified: 'Jul 20, 2024', modifiedBy: 'Design Office', url: '#' },
    { name: 'Cooling System Spec Sheet (Preliminary)', type: 'Specification', version: '0.5', lastModified: 'Aug 01, 2024', modifiedBy: 'Aero Dept', url: '#' },
    { name: 'Monthly Progress Report - Jul 2024', type: 'Report', version: '1.0', lastModified: 'Aug 05, 2024', modifiedBy: 'Adrian Hayes', url: '#' },
  ],
  risks: [
    { id: 'risk1', description: 'Unexpected aerodynamic instability from new sidepod design', impact: 'High', likelihood: 'Medium', owner: 'Head of Aero', mitigationPlan: 'Increased CFD runs, dedicated wind tunnel test time', status: 'Open' },
    { id: 'risk2', description: 'Supply chain delays for critical carbon fibre composite', impact: 'Medium', likelihood: 'Low', owner: 'Procurement', mitigationPlan: 'Identify and validate alternative suppliers', status: 'Mitigated' },
    { id: 'risk3', description: 'Exceeding budget cap due to unforeseen R&D costs', impact: 'High', likelihood: 'Low', owner: 'Adrian Hayes', mitigationPlan: 'Weekly budget review, re-allocate resources from non-critical projects', status: 'Open' },
  ],
  issues: [
    { id: 'issue1', description: 'CFD correlation mismatch with wind tunnel data on front wing outwash', priority: 'High', assignedTo: 'Aero Team', reported: 'Nov 22, 2023', due: 'Dec 08, 2023', status: 'In Progress' },
    { id: 'issue2', description: 'MGU-K cooling simulation shows temps exceeding threshold by 5%', priority: 'Medium', assignedTo: 'Powertrain Team', reported: 'Dec 01, 2023', due: 'Dec 15, 2023', status: 'In Progress' },
  ],
  actions: [
    { id: 'action1', description: 'Schedule follow-up meeting with PU supplier re: final specs', owner: 'Adrian Hayes', dueDate: 'Aug 15, 2024', status: 'Open' },
    { id: 'action2', description: 'Finalize aero surface for sidepods based on latest CFD', owner: 'Head of Aero', dueDate: 'Aug 08, 2024', status: 'Completed' },
  ],
  dependencies: [
    { id: 'dep1', description: 'PU supplier to provide final weight and dimension specs for integration.', dependencyOn: 'External Supplier', impactIfFails: 'High', status: 'On Track' },
    { id: 'dep2', description: 'Chassis team to sign-off monocoque hardpoints.', dependencyOn: 'Chassis Team', impactIfFails: 'High', status: 'At Risk' },
  ],
  lessonsLearned: [
    { title: 'Early Cooling System Integration is Critical', date: 'Oct 15, 2023', category: 'FW46 Post-Mortem', description: 'Late changes to the cooling layout on the FW46 caused significant rework for the aero and chassis teams.', impact: '3-week delay in finalizing bodywork design.', recommendation: 'Lock in primary cooling architecture before commencing detailed aerodynamic surfacing.' },
    { title: 'Simulator Model Fidelity', date: 'Nov 10, 2023', category: 'Data & Simulation', description: 'The tire degradation model in the simulator was overly optimistic compared to track data.', impact: 'Led to sub-optimal strategy calls in 3 races.', recommendation: 'Allocate dedicated sessions for tire model validation with on-track data after every 5 events.' },
  ],
  statusUpdates: [
    { date: 'Jul 31, 2024', status: 'Green', accomplishments: 'Finalized high-level packaging concept. Initial CFD runs on baseline model complete.', plannedNextPeriod: 'Begin detailed analysis of cooling options.', blockers: 'Awaiting final weight and dimension specs from PU supplier.' },
    { date: 'Jun 30, 2024', status: 'Green', accomplishments: 'Team assembled and roles defined. High-level project plan established.', plannedNextPeriod: 'Finalize high-level packaging concept.', blockers: 'None.' },
  ],
  budget: {
    totalBudget: 140000000,
    actualSpend: 55000000,
    breakdown: [
      { category: 'Aerodynamics R&D (Wind Tunnel/CFD)', budgeted: 40000000, spent: 25000000 },
      { category: 'Chassis Design & Manufacturing', budgeted: 35000000, spent: 15000000 },
      { category: 'Power Unit Leasing & Support', budgeted: 20000000, spent: 10000000 },
      { category: 'Personnel', budgeted: 30000000, spent: 5000000 },
      { category: 'Trackside Operations & Logistics', budgeted: 15000000, spent: 0 },
    ],
  },
  resources: [
    { role: 'Lead Aerodynamicist', assignedTo: 'Dr. Chloe Moreau', allocation: 100, startDate: 'Jun 01, 2023', endDate: 'Mar 31, 2024', notes: 'N/A' },
    { role: 'CFD Engineer', assignedTo: 'Ben Miller', allocation: 100, startDate: 'Jun 01, 2023', endDate: 'Mar 31, 2024', notes: 'N/A' },
    { role: 'Composites Technician', assignedTo: 'Raj Patel', allocation: 75, startDate: 'Oct 01, 2023', endDate: 'Mar 31, 2024', notes: 'N/A' },
    { role: 'Race Engineer', assignedTo: 'Sophia Loren', allocation: 25, startDate: 'Nov 01, 2023', endDate: 'Mar 31, 2024', notes: 'Consultant' },
    { role: 'Head of Powertrain', assignedTo: 'Dr. Alistair Finch', allocation: 50, startDate: 'Jun 01, 2023', endDate: 'Mar 31, 2024', notes: 'Project Sponsor' },
  ],
};

export const PROJECT_DATA_MAP: { [key: string]: ProjectDetailsData } = {
  'wb1': {
    ...BASE_PROJECT_DETAILS,
    id: 'wb1',
    name: 'FW47 - Front Wing Upgrade (Miami GP)',
    description: 'A focused program to cultivate top-tier driver capabilities through structured learning and on-track mentoring.',
    percentComplete: 85,
    stage: 'Validation & Manufacturing',
    overallHealth: 'Green',
    keyUpdates: {
      'key-updates': [
        {
          id: 32,
          portfolio: 'Aero Development',
          pillar: 'Performance',
          programme: 'FW47 Mid-Season Upgrades',
          project: 'Front Wing Redesign (Spain GP)',
          previousRag: '02. Amber',
          currentRag: '02. Amber',
          commentary: 'CFD results promising for new front wing endplate design. Wind tunnel correlation is on track. Budget confirmed for full rollout for both cars. Manufacturing pipeline needs to be cleared to ensure timely delivery.',
          owner: 'James Vowles',
        },
        {
          id: 34,
          portfolio: 'Aero Development',
          pillar: 'Performance',
          programme: 'FW47 Mid-Season Upgrades',
          project: 'Bargeboard Update (Austria GP)',
          previousRag: '01. Red',
          currentRag: '01. Red',
          commentary: 'Initial manufacturing run showed delamination issues. Root cause analysis underway. This puts the Austria GP target at high risk. Backup plan is to run with existing spec.',
          owner: 'Pat Fry',
        },
        {
          id: 35,
          portfolio: 'Mechanical Systems',
          pillar: 'Reliability',
          programme: 'Brake System Improvements',
          project: 'Brake Duct Revision (Canada GP)',
          previousRag: '02. Amber',
          currentRag: '01. Red',
          commentary: 'New carbon fiber supplier delivered material that failed quality checks. Team is sourcing from alternate supplier, but this has impacted production timeline. Red status due to potential for missing the Canada GP deadline.',
          owner: 'Sven Smeets',
        },
        {
          id: 39,
          portfolio: 'Aero Development',
          pillar: 'Performance',
          programme: 'FW47 Mid-Season Upgrades',
          project: 'Floor Edge Wing Update',
          previousRag: '03. Green',
          currentRag: '01. Red',
          commentary: 'Simulator correlation for the new floor edge is showing unexpected porpoising at high speed. This requires more CFD cycles to resolve. Red status until a fix is validated.',
          owner: 'Alex Albon'
        }
      ]
    },
    assetDocuments: {
      'inception': [
        { name: 'Initial Project Proposal - FW47 Upgrade', type: 'Proposal', version: '1.0', lastModified: 'May 15, 2024', modifiedBy: 'James Vowles', url: '#' },
        { name: 'Stakeholder Identification & Matrix', type: 'Analysis Document', version: '1.1', lastModified: 'May 20, 2024', modifiedBy: 'Strategy Group', url: '#' },
        { name: 'High-Level Requirements Spec', type: 'Specification', version: '0.8', lastModified: 'Jun 01, 2024', modifiedBy: 'Adrian Hayes', url: '#' },
      ],
      'key-updates': [
          { name: 'Key Update - Commentary Guidelines', type: 'Guidance', version: '1.0', lastModified: 'Jul 10, 2024', modifiedBy: 'Comms Team', url: '#' },
          { name: 'RAG Status Definitions', type: 'Reference', version: '2.1', lastModified: 'Jan 05, 2024', modifiedBy: 'PMO', url: '#' },
      ]
    }
  },
  'wb2': {
    ...BASE_PROJECT_DETAILS,
    id: 'wb2',
    name: 'FW47 - Suspension Redesign (Monza)',
    description: 'Reworking rear suspension geometry for better mechanical grip on low-downforce tracks.',
    percentComplete: 40,
    stage: 'Design & Simulation',
    overallHealth: 'Amber',
  },
  'wb3': {
    ...BASE_PROJECT_DETAILS,
    id: 'wb3',
    name: 'FW47 - Brake Duct Revision',
    description: 'Improving brake cooling efficiency for high-temperature race events.',
    percentComplete: 95,
    stage: 'Deployed',
    overallHealth: 'Green',
  },
  'wb4': {
    ...BASE_PROJECT_DETAILS,
    id: 'wb4',
    name: 'FW48 - Chassis Monocoque Design',
    description: 'Initial design and stress analysis for the next-generation chassis for the 2026 regulations.',
    percentComplete: 25,
    stage: 'Concept & Feasibility',
    overallHealth: 'Green',
  },
  'wb5': {
    ...BASE_PROJECT_DETAILS,
    id: 'wb5',
    name: 'FW48 - Gearbox Casing Material Study',
    description: 'Investigating new composite materials for a lighter, more rigid gearbox.',
    percentComplete: 15,
    stage: 'R&D',
    overallHealth: 'Green',
  },
  'wb6': {
    ...BASE_PROJECT_DETAILS,
    id: 'wb6',
    name: 'ERS-K Heat Management',
    description: 'Developing a more efficient cooling solution for the Kinetic Energy Recovery System.',
    percentComplete: 60,
    stage: 'Prototyping & Testing',
    overallHealth: 'Red',
  },
  'wb7': {
    ...BASE_PROJECT_DETAILS,
    id: 'wb7',
    name: 'FW48 - Power Unit Integration',
    description: 'Architectural planning for the integration of the 2026-spec power unit into the FW48 chassis.',
    percentComplete: 10,
    stage: 'Architectural Planning',
    overallHealth: 'Green',
  },
  'wb8': {
    ...BASE_PROJECT_DETAILS,
    id: 'wb8',
    name: 'Simulator Correlation Project',
    description: 'Improving the vehicle dynamics model to better correlate with on-track performance data.',
    percentComplete: 70,
    stage: 'Ongoing',
    overallHealth: 'Amber',
  },
};