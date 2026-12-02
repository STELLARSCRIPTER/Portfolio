import { ExperienceItem, SkillCategory, ProjectItem } from './types';

export const statsData = [
  { value: 2.5, label: '$2.5M+', suffix: 'Credit records', desc: 'Large-scale LendingClub analysis' },
  { value: 1.5, label: '1.5M+', suffix: 'Research records', desc: 'NEXUS synthetic financial dataset' },
  { value: 10, label: '10K', suffix: 'Monte Carlo simulations', desc: 'NEXUS portfolio risk analysis' },
  { value: 3, label: '03+', suffix: 'Featured research projects', desc: 'Markets, credit risk and financial analytics' }
];
 
export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-frost',
    company: 'Frost & Sullivan',
    location: 'Chennai, India',
    position: 'Executive — Customer Experience (CRM Analytics)',
    duration: 'December 2025 – Present',
    responsibilities: [
      'Develop analytical data pipelines and reporting systems across large, multi-source commercial datasets using Microsoft Fabric, SQL and Python.',
      'Build structured analytical datasets and Power BI semantic models to examine revenue movements, business segments, service performance and quarterly trends.',
      'Design DAX measures and analytical metrics for revenue movement, enquiry-to-lead conversion and lead-source attribution.',
      'Integrate and transform data from Dynamics 365, HubSpot, SQL Server, SharePoint and Excel into consolidated analytical datasets.',
      'Automate high-volume data extraction and processing workflows, including pagination-based exports beyond standard Dynamics 365 record limits.',
      'Perform data validation, deduplication, classification and enrichment across thousands of records to improve analytical data quality.',
      'Develop reporting solutions supporting commercial performance analysis and senior management decision-making.'
    ],
    tech: ['SQL', 'Python', 'Microsoft Fabric',  'PySpark', 'Power Query', 'Power BI', 'Dynamics 365', 'HubSpot'],
    logoType: 'consulting'
  },
  {
    id: 'exp-onwords',
    company: 'Onwords Smart Solutions',
    location: 'Coimbatore, India',
    position: 'Digital Marketing Executive',
    duration: 'May 2025 – Sep 2025',
    responsibilities: [
      'Delivered daily, weekly and monthly commercial reports across four client accounts — giving account managers visibility into sales trend, visit volume, and campaign performance.',
      'Designed and maintained a marketing performance dashboard integrating campaign activity, customer engagement, and revenue data — the primary view used in weekly client reviews.',
      'Managed Meta Ads and Google Ads campaigns with daily performance monitoring, audience targeting, and multi-layered segmentation.',
      'Generated granular ROI analysis and custom Power BI dashboards bound to live Excel reports, delivering instant marketing insights.',
      'Coordinated across sales, creative, and analytics teams to define reporting requirements, standardise metric definitions, and remove ambiguity in performance discussions.'
    ],
    tech: ['Meta Ads', 'Google Ads', 'Power BI', 'Excel', 'Campaign Analytics', 'ROI Analysis', 'Marketing Performance Dashboards'],
    logoType: 'digital'
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'QUANTITATIVE & TECHNICAL SKILLS',
    icon: 'MATHEMATICS & STATISTICS',
    skills: [
      'Probability Theory',
      'Statistical Inference',
      'Regression Analysis',
      'Hypothesis Testing',
      'Time-Series Analysis',
      'Optimization',
      'Survival Analysis',
      'Econometrics fundamentals'
    ]
  },
  {
    title: 'FINANCIAL & RISK ANALYTICS',
    icon: 'BarChart3',
    skills: [
      'Financial Time-Series Modelling',
      'Portfolio Risk Analysis',
      'Credit Risk Modelling',
      'Volatility Modelling',
      'Monte Carlo Simulation',
      'Value at Risk (VaR)',
      'Risk Classification',
      'Investment Analytics'
    ]
  },
  {
    title: 'Machine Learning',
    icon: 'BrainCircuit',
    skills: [
      'Logistic Regression',
      'XGBoost',
      'Cox Proportional Hazards',
      'Random Forest',
      'Model Evaluation',
      'Quantile Risk Tiers',
      'Causal Uplift Modelling',
      'Customer Lifetime Value'
    ]
  },
  {
    title: 'COMPUTATIONAL & DATA TOOLS',
    icon: 'Hub',
    skills: [
      'Python (Pandas, NumPy, SciPy)',
      'SQL & PostgreSQL',
      'PySpark & Spark SQL',
      'Scikit-learn',
      'Microsoft Fabric',
      'Git & GitHub',
      'Stream lit',
      'Power BI'
    ]
  }
];

export const projectData: ProjectItem[] = [
    {
  id: 'project-marketlab',
  title: 'MARKETLAB - FINANCIAL TIME-SERIES & VOLATILITY RESEARCH',
  githubUrl: 'https://github.com/STELLARSCRIPTER/MARKETLAB',
  description: 'An independent quantitative research project investigating financial market behaviour through statistical diagnostics, volatility modelling, and empirical evaluation across SPY, QQQ, IWM, TLT, and GLD.',
  longDescription: 'A Python-based quantitative research framework combining financial time-series analysis, statistical hypothesis testing, and volatility modelling. The project examines return distributions, autocorrelation, conditional heteroskedasticity, and volatility dynamics using Jarque–Bera, Ljung–Box, and ARCH LM diagnostics, alongside EWMA and GARCH models. Emphasises empirical validation, out-of-sample evaluation, and understanding the limitations of statistical models in financial markets.',
  category: 'Quantitative Research',
  tech: ['Python', 'Pandas', 'NumPy', 'SciPy', 'Statsmodels', 'GARCH', 'EWMA', 'Financial Time Series'],
  imageType: 'candlestick',
  caseStudyMetrics: [
    { label: 'Financial Instruments', value: '5' },
    { label: 'Volatility Frameworks', value: '2' },
    { label: 'Statistical Diagnostics', value: '3' }
  ],
  keyOutcomes: [
    'Conducted financial return analysis across SPY, QQQ, IWM, TLT, and GLD to investigate distribution characteristics and market behaviour.',
    'Applied Jarque–Bera, Ljung–Box, and ARCH LM tests to examine normality, autocorrelation, and conditional heteroskedasticity.',
    'Implemented EWMA and GARCH volatility modelling to analyse changing market risk dynamics.',
    'Evaluated model performance using out-of-sample testing to assess forecasting behaviour beyond the estimation period.',
    'Examined the assumptions and limitations of statistical volatility models when applied to financial market data.'
  ]
},

{
  id: 'project-nexus',
  title: 'NEXUS - INSTITUTIONAL FINANCIAL DATA & RISK ANALYTICS',
  description: 'A large-scale financial analytics platform built around 1.5 million synthetic institutional and private-equity records, combining predictive modelling, survival analysis, network analytics, and portfolio risk simulation.',
  longDescription: 'An end-to-end financial data analytics platform built using a Bronze–Silver–Gold medallion architecture. NEXUS integrates large-scale data processing, entity resolution, machine learning, survival analysis, financial network modelling, and Monte Carlo risk simulation. The analytical framework includes XGBoost-based 90-day inactivity prediction, Kaplan–Meier survival estimation, Cox Proportional Hazards modelling, NetworkX relationship analysis, ARIMA time-series modelling, Isolation Forest anomaly detection, and HHI-based concentration analysis. The project demonstrates how interconnected financial datasets can be transformed into structured predictive and risk-oriented insights.',
  category: 'Quantitative Analytics',
  tech: ['Python', 'SQL', 'PySpark', 'XGBoost', 'Scikit-learn', 'Lifelines', 'NetworkX', 'Statsmodels', 'Monte Carlo Simulation'],
  imageType: 'financial-network',
  caseStudyMetrics: [
    { label: 'Financial Records', value: '1.5M+' },
    { label: 'Relationships Analysed', value: '48K+' },
    { label: 'Duplicates Identified', value: '2,300+' },
    { label: 'Monte Carlo Simulations', value: '10,000' }
  ],
  keyOutcomes: [
    'Designed a Bronze–Silver–Gold data architecture to process and organise approximately 1.5 million synthetic institutional and private-equity records.',
    'Implemented entity resolution using RapidFuzz, identifying approximately 2,300 duplicate records across financial datasets.',
    'Developed XGBoost-based predictive modelling to identify entities at risk of 90-day inactivity.',
    'Applied Kaplan–Meier survival estimation and Cox Proportional Hazards modelling to investigate time-to-event behaviour.',
    'Built NetworkX-based relationship analytics covering more than 48,000 financial connections.',
    'Implemented 10,000 Monte Carlo simulations for portfolio risk analysis.',
    'Integrated ARIMA time-series modelling, Isolation Forest anomaly detection, and HHI-based concentration analysis into the analytical framework.'
  ]
},

  {
    id: 'project-creditpulse',
    title: 'CreditPulse — CRM & RevOps Analytics Platform',
    subtitle: 'End-to-End Medallion Pipeline + ML + Dashboard',
    liveDemo: 'https://creditpulse-analytics.streamlit.app',
    githubUrl: 'https://github.com/STELLARSCRIPTER/Credit-Risk',
    description: 'A production-style analytics platform spanning raw CRM data through a Bronze → Silver → Gold medallion warehouse, four production ML models, and an 11-page executive dashboard. Deployed publicly on Streamlit Community Cloud with cloud PostgreSQL (Supabase).',
    longDescription: 'Built end-to-end on PostgreSQL, Python, scikit-learn, XGBoost, lifelines, Plotly, Streamlit, and Prefect — with a fully idempotent pipeline orchestrated as 8 dependent tasks with retry policies and per-task timeouts. Diagnosed and resolved a 20-minute runtime bottleneck by vectorising a survival prediction call (~40× speedup).',
    category: 'Marketing / RevOps Analytics Engineering',
    tech: ['PostgreSQL', 'Python', 'scikit-learn', 'XGBoost', 'lifelines', 'Prefect', 'Streamlit', 'Supabase'],
    imageType: 'dashboard',
    caseStudyMetrics: [
      { label: 'Lead Scoring AUC', value: '0.77' },
      { label: 'Cox PH C-index', value: '0.675' },
      { label: 'Portfolio CLV', value: '$170M' },
      { label: 'Do Not Disturb Leads', value: '2,612' }
    ],
    keyOutcomes: [
      'Built a 50,871-lead medallion pipeline (Bronze → Silver → Gold) with deliberate data-quality issues and full idempotency.',
      'Trained and calibrated a Random Forest lead-scoring model at AUC 0.77 with a full calibration check.',
      'Developed a Cox Proportional Hazards survival model (C-index 0.675) forecasting per-lead time-to-conversion.',
      'Modelled survival-integrated Customer Lifetime Value — $170M discounted portfolio CLV across the book.',
      'Built a T-learner causal uplift model distinguishing 10,730 Persuadable leads from 2,612 Do-Not-Disturb leads — an insight A/B testing alone cannot produce.',
      'Orchestrated the full pipeline with Prefect 3.x — 8 dependent tasks with retry policies, timeouts, and a verified 5m 11s run.'
    ]
  },
  {
    id: 'project-churn',
    title: 'Customer Churn Performance Analysis',
    subtitle: 'Retention Analytics & Segmentation',
    liveDemo: 'https://public.tableau.com/views/churn_modelling_17838472688850/Churn_Analysis',
    description: 'A customer-focused analytics solution evaluating churn behaviour and supporting retention-driven marketing strategies across demographics, geography, and activity levels.',
    longDescription: 'Analyses segmentation across customer demographics, geography, and activity status to identify high-risk groups and engagement gaps. Supports CRM and marketing teams in optimising targeting, retention campaigns, and lifecycle management.',
    category: 'Customer Analytics',
    tech: ['PostgreSQL', 'Python', 'Tableau', 'Excel', 'Customer Segmentation'],
    imageType: 'campaign',
    caseStudyMetrics: [
      { label: 'Churn Rate Identified', value: '20.5%' },
      { label: 'High-Risk Segment', value: 'Age 40–55' },
      { label: 'Active Customers', value: '51.5%' }
    ],
    keyOutcomes: [
      'Identified high churn concentration across specific age groups and regions.',
      'Built customer segmentation model based on demographics and activity status.',
      'Enabled comparison between active and exited customers for behavioural insights.',
      'Designed interactive Tableau dashboard for real-time KPI tracking and filtering.',
      'Improved visibility into customer retention patterns for CRM decision-making.',
      'Performed exploratory analysis to detect patterns influencing customer churn.'
    ]
  },
  {
    id: 'project-lendingclub',
    title: 'LENDINGCLUB - CREDIT RISK & PREDICTION',
    subtitle: 'Credit Risk Modelling & Data Engineering',
    liveDemo: 'https://fabric-credit-risk-lending-club.streamlit.app/',
    description: 'An end-to-end credit risk project using PySpark for Bronze → Silver → Gold data processing, XGBoost for loan default prediction, and a 7-page Power BI dashboard covering portfolio risk, model performance, and high-risk loan identification. Achieved a ROC-AUC of 0.7031.',
    longDescription: 'Built a credit risk analytics pipeline using LendingClub loan data, transforming raw records into structured datasets for machine learning. Trained and evaluated an XGBoost model to predict loan defaults and developed an interactive Power BI dashboard to explore portfolio characteristics, risk patterns, and model performance.',
    category: 'CREDIT RISK ANALYTICS',
    tech: ['PySpark', 'Python', 'XGBoost', 'Power BI', 'scikit-learn'],
    imageType: 'crm',
    caseStudyMetrics: [
      { label: 'Loans Scored', value: '~269K' },
      { label: 'ROC-AUC', value: '0.7031' },
      { label: 'Default Recall', value: '5.62%' }
    ],
    keyOutcomes: [
      'Built a Bronze → Silver → Gold data processing pipeline to prepare loan data for analysis and modelling.',
      'Trained and evaluated an XGBoost model for loan default prediction using historical LendingClub data.',
      'Developed a 7-page Power BI dashboard to explore portfolio risk, loan characteristics, and model performance.'
    ]
  },
  
];

