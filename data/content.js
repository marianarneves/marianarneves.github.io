/**
 * ============================================================================
 * SITE CONTENT — Mariana R. Neves
 * ============================================================================
 * Edit this file directly (even in GitHub's web editor) to update your bio,
 * publications, projects, teaching experience, CV, or profile photo.
 *
 * To add your headshot photo:
 *   1. Upload your photo into assets/img/ (e.g., assets/img/profile.jpg)
 *   2. Set `profile.photo` below to "assets/img/profile.jpg"
 * ============================================================================
 */

window.SITE_CONTENT = {
  profile: {
    name: "Mariana R. Neves",
    degree: "PhD",
    kicker: "Health Policy · Decision Modeling · Causal AI",
    role: "Postdoctoral Researcher",
    affiliation: "Philip R. Lee Institute for Health Policy Studies, University of California, San Francisco",
    affiliationUrl: "https://healthpolicy.ucsf.edu/profile/mariana-neves",
    location: "San Francisco, CA",
    office: "490 Illinois Street, Floor 7 · San Francisco, CA 94158",
    email: "mariana.raniereneves@ucsf.edu",
    // Leave blank to display the interactive research framework diagram in the hero.
    // Set to e.g. "assets/img/profile.jpg" when you add your headshot.
    photo: "",
    photoAlt: "Portrait of Mariana R. Neves",
    photoCaption: "Mariana R. Neves, PhD — San Francisco, CA",
    summary:
      "I develop Bayesian networks, risk prediction models, and cost-effectiveness decision frameworks to support personalized, equitable clinical and public health decision-making.",
    links: {
      scholar: "https://scholar.google.com/citations?hl=en&user=-Qf0K5gAAAAJ",
      researchgate: "https://www.researchgate.net/profile/Mariana-Neves-5",
      github: "https://github.com/marianarneves",
      linkedin: "https://www.linkedin.com/in/marianaraniere/",
      ucsf: "https://healthpolicy.ucsf.edu/profile/mariana-neves",
      twitter: "https://x.com/mariana_raniere"
    }
  },

  about: {
    paragraphs: [
      "I am a Postdoctoral Researcher at the Philip R. Lee Institute for Health Policy Studies at the University of California, San Francisco (UCSF), working at the intersection of statistical modelling, causal inference, and medical decision-making.",
      "Before joining UCSF, I was a Postdoctoral Associate at the Yale School of Public Health and worked as a Senior Mathematical Modeller at the Office for Health Improvement and Disparities (OHID) within the UK Department of Health and Social Care, alongside serving as a Teaching Fellow at Queen Mary University of London (QMUL).",
      "I hold a PhD in Computer Science from Queen Mary University of London and both a BSc and MSc in Statistics from the Federal University of Rio de Janeiro (UFRJ). During my doctoral research, I developed causal dynamic Bayesian networks for managing glucose control in gestational diabetes and studied how clinical AI systems can be built and evaluated for real-world adoption."
    ],
    pillars: [
      {
        num: "01",
        title: "Risk-Informed Clinical Decision Modeling",
        description:
          "Integrating machine learning risk predictions with economic and health-outcome decision models to guide personalized, value-based treatment choices under diagnostic uncertainty."
      },
      {
        num: "02",
        title: "Bayesian Networks & Causal Inference",
        description:
          "Designing transparent, expert-informed probabilistic graphical models and reusable medical idioms that support interventional reasoning and clinical trustworthiness."
      },
      {
        num: "03",
        title: "Public Health & Data Science for Social Good",
        description:
          "Applying mathematical modelling and statistical analysis to high-stakes policy questions—from drug-resistant tuberculosis and maternal health to public health disparities."
      }
    ]
  },

  publications: [
    {
      year: 2026,
      type: "Journal",
      title:
        "Predicting resistance to fluoroquinolones among patients with rifampicin-resistant tuberculosis: A cross-country validation study",
      authors:
        "Tianfang Shao, Mariana R. Neves, Molly Franke, Carole Mitnick, Jennifer Furin, Ted Cohen, Reza Yaesoubi",
      venue: "PLOS Medicine",
      topics: ["Tuberculosis", "Decision Modeling"],
      paperUrl: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1004965",
      codeUrl: "",
      citation:
        "Shao, T., Neves, M. R., Franke, M., Mitnick, C., Furin, J., Cohen, T., & Yaesoubi, R. (2026). Predicting resistance to fluoroquinolones among patients with rifampicin-resistant tuberculosis: A cross-country validation study. PLOS Medicine.",
      abstract:
        "Evaluates whether machine learning models using readily observable patient demographic and clinical characteristics can predict fluoroquinolone resistance across geographic settings in patients with RR/MDR-TB. Demonstrates substantial cross-country variation in performance and predictor patterns, underscoring the importance of external validation and locally adapted models."
    },
    {
      year: 2025,
      type: "Preprint",
      title:
        "Using risk prediction models to inform personalized, cost-effective treatment recommendations",
      authors:
        "Mariana R. Neves, Molly Franke, Carole Mitnick, Nelly Ciobanu, Valeriu Crudu, Jennifer Furin, Ted Cohen, Reza Yaesoubi",
      venue: "medRxiv / PubMed Central (PMC12363708)",
      topics: ["Decision Modeling", "Tuberculosis"],
      paperUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12363708/",
      codeUrl: "https://github.com/marianarneves/DR-TB-Modelling",
      citation:
        "Neves, M. R., Franke, M., Mitnick, C., Ciobanu, N., Crudu, V., Furin, J., Cohen, T., & Yaesoubi, R. (2025). Using risk prediction models to inform personalized, cost-effective treatment recommendations. medRxiv. https://doi.org/10.1101/2025.08.07.25333118",
      abstract:
        "Develops probability-based and classification-based methods to integrate disease risk prediction models with decision models maximizing population net monetary benefit (NMB). Applied to rifampicin-resistant tuberculosis regimen selection in Moldova, both approaches outperform standard of care and fixed-threshold rules while accounting for training-data and parameter uncertainty."
    },
    {
      year: 2025,
      type: "Journal",
      title: "A Bayesian Network model of pregnancy outcomes for England and Wales",
      authors:
        "Scott McLachlan, Bridget J. Daley, Samira Saidi, Evangelia Kyrimi, Kudakwashe Dube, Crina Grosan, Martin Neil, Louise Rose, Mariana R. Neves, Norman E. Fenton",
      venue: "Computers in Biology and Medicine, 189(1), 110026",
      topics: ["Bayesian Networks", "Gestational Diabetes"],
      paperUrl:
        "https://www.researchgate.net/publication/389906560_A_Bayesian_Network_model_of_pregnancy_outcomes_for_England_and_Wales",
      codeUrl: "",
      citation:
        "McLachlan, S., Daley, B. J., Saidi, S., Kyrimi, E., Dube, K., Grosan, C., Neil, M., Rose, L., Neves, M. R., & Fenton, N. E. (2025). A Bayesian Network model of pregnancy outcomes for England and Wales. Computers in Biology and Medicine, 189(1), 110026.",
      abstract:
        "Presents a structured approach combining clinical expertise with national privacy-preserving population statistics (ONS, MBRRACE-UK, NCARDRS) to build a validated Bayesian network capable of reasoning across pregnancy risk factors, complications, and outcomes."
    },
    {
      year: 2022,
      type: "Journal",
      title:
        "mHealth apps for gestational diabetes mellitus that provide clinical decision support or artificial intelligence: A scoping review",
      authors:
        "Bridget J. Daley, M. Ni'Man, Mariana R. Neves, M. S. Bobby Huda, William Marsh, Norman E. Fenton, Graham A. Hitman, Scott McLachlan",
      venue: "Diabetic Medicine",
      topics: ["Gestational Diabetes", "Decision Modeling"],
      paperUrl:
        "https://www.researchgate.net/publication/355866523_mHealth_Apps_for_Gestational_Diabetes_Mellitus_that_provide_Clinical_Decision_Support_or_Artificial_Intelligence_A_Scoping_Review",
      codeUrl: "",
      citation:
        "Daley, B. J., Ni'Man, M., Neves, M. R., Huda, M. S. B., Marsh, W., Fenton, N. E., Hitman, G. A., & McLachlan, S. (2022). mHealth apps for gestational diabetes mellitus that provide clinical decision support or artificial intelligence: A scoping review. Diabetic Medicine. https://doi.org/10.1111/dme.14735",
      abstract:
        "Reviews mHealth applications designed for gestational diabetes management that incorporate AI or clinical decision support, mapping maturity, clinical pathway coverage, and key barriers limiting routine clinical adoption."
    },
    {
      year: 2021,
      type: "Journal",
      title:
        "A comprehensive scoping review of Bayesian networks in healthcare: Past, present and future",
      authors:
        "Evangelia Kyrimi, Scott McLachlan, Kudakwashe Dube, Mariana R. Neves, Ali Fahmi, Norman Fenton",
      venue: "Artificial Intelligence in Medicine",
      topics: ["Bayesian Networks"],
      paperUrl: "https://pubmed.ncbi.nlm.nih.gov/34127238/",
      codeUrl: "",
      citation:
        "Kyrimi, E., McLachlan, S., Dube, K., Neves, M. R., Fahmi, A., & Fenton, N. (2021). A comprehensive scoping review of Bayesian networks in healthcare: Past, present and future. Artificial Intelligence in Medicine, 117, 102108.",
      abstract:
        "Synthesizes 123 healthcare Bayesian network publications through a unified analytical framework, highlighting methodological gaps, presentation inconsistencies, and the divide between predictive accuracy and clinical utility."
    },
    {
      year: 2021,
      type: "Journal",
      title: "Bayesian networks in healthcare: What is preventing their adoption?",
      authors:
        "Evangelia Kyrimi, Kudakwashe Dube, Norman Fenton, Ali Fahmi, Mariana R. Neves, William Marsh, Scott McLachlan",
      venue: "Artificial Intelligence in Medicine",
      topics: ["Bayesian Networks", "Decision Modeling"],
      paperUrl: "https://pubmed.ncbi.nlm.nih.gov/34020755/",
      codeUrl: "",
      citation:
        "Kyrimi, E., Dube, K., Fenton, N., Fahmi, A., Neves, M. R., Marsh, W., & McLachlan, S. (2021). Bayesian networks in healthcare: What is preventing their adoption? Artificial Intelligence in Medicine, 116, 102079.",
      abstract:
        "Identifies core barriers and facilitating factors influencing real-world adoption of Bayesian network clinical decision-support systems, proposing a structured framework for translating probabilistic models into frontline clinical practice."
    },
    {
      year: 2021,
      type: "Conference",
      title:
        "Causal dynamic Bayesian networks for the management of glucose control in gestational diabetes",
      authors:
        "Mariana R. Neves, Bridget J. Daley, Graham A. Hitman, M. S. Bobby Huda, Scott McLachlan, Sarah Finer, William Marsh",
      venue: "IEEE 9th International Conference on Healthcare Informatics (ICHI)",
      topics: ["Bayesian Networks", "Gestational Diabetes"],
      paperUrl: "https://scholar.google.com/citations?hl=en&user=-Qf0K5gAAAAJ",
      codeUrl: "",
      citation:
        "Neves, M. R., Daley, B. J., Hitman, G. A., Huda, M. S. B., McLachlan, S., Finer, S., & Marsh, W. (2021). Causal dynamic Bayesian networks for the management of glucose control in gestational diabetes. In 2021 IEEE 9th International Conference on Healthcare Informatics (ICHI).",
      abstract:
        "Introduces a causal dynamic Bayesian network designed to model longitudinal blood glucose control and treatment adjustments during gestational diabetes care, supporting transparent clinical decision-making over time."
    },
    {
      year: 2020,
      type: "Journal",
      title: "Medical idioms for clinical Bayesian network development",
      authors:
        "Evangelia Kyrimi, Mariana R. Neves, Scott McLachlan, Martin Neil, William Marsh, Norman Fenton",
      venue: "Journal of Biomedical Informatics, 108, 103495",
      topics: ["Bayesian Networks"],
      paperUrl: "https://doi.org/10.1016/j.jbi.2020.103495",
      codeUrl: "",
      citation:
        "Kyrimi, E., Neves, M. R., McLachlan, S., Neil, M., Marsh, W., & Fenton, N. (2020). Medical idioms for clinical Bayesian network development. Journal of Biomedical Informatics, 108, 103495.",
      abstract:
        "Proposes reusable causal reasoning patterns ('medical idioms') extending idiom-based Bayesian network construction to clinical domains, including interventional and counterfactual reasoning."
    },
    {
      year: 2019,
      type: "Conference",
      title: "Modelling the impact of AI for clinical decision support",
      authors: "Mariana R. Neves, D. W. R. Marsh",
      venue:
        "Conference on Artificial Intelligence in Medicine in Europe (AIME), Lecture Notes in Computer Science, pp. 292–297",
      topics: ["Decision Modeling", "Bayesian Networks"],
      paperUrl: "https://doi.org/10.1007/978-3-030-21642-9_37",
      codeUrl: "",
      citation:
        "Neves, M. R., & Marsh, D. W. R. (2019). Modelling the impact of AI for clinical decision support. In Artificial Intelligence in Medicine (AIME 2019), LNCS (pp. 292–297). Springer.",
      abstract:
        "Argues for modelling the clinical impact of proposed AI decision-support systems during early development—beyond discrimination metrics like AUC—to better align model design with clinical pathways and justify formal impact studies."
    },
    {
      year: 2016,
      type: "Report",
      title:
        "Indicadores multidimensionais de educação e homicídios nos territórios focalizados pelo Pacto Nacional pela Redução de Homicídios",
      authors:
        "Daniel R. C. Cerqueira, Mariana Raniere, Erivelton P. Guedes, Joana S. M. Costa, Filipe Batista, Patricia Nicolato",
      venue: "Instituto de Pesquisa Econômica Aplicada (Ipea), Nota Técnica",
      topics: ["Public Policy"],
      paperUrl: "https://repositorio.ipea.gov.br/items/781d92be-c98a-47f8-9e14-4f916e00353d",
      codeUrl: "",
      citation:
        "Cerqueira, D. R. C., Raniere, M., Guedes, E. P., Costa, J. S. M., Batista, F., & Nicolato, P. (2016). Indicadores multidimensionais de educação e homicídios nos territórios focalizados pelo Pacto Nacional pela Redução de Homicídios. Nota Técnica, Ipea.",
      abstract:
        "Constructs multidimensional indicators linking educational vulnerability and homicide rates across Brazilian territories targeted by the National Pact for Homicide Reduction to inform evidence-based public policy."
    }
  ],

  theses: [
    {
      year: 2022,
      degree: "PhD Thesis",
      title: "Bayesian Networks with a case study in Gestational Diabetes",
      institution: "Queen Mary University of London (QMUL)"
    },
    {
      year: 2015,
      degree: "MSc Dissertation",
      title: "Modelos para séries temporais de dados circulares",
      institution: "Instituto de Matemática, Universidade Federal do Rio de Janeiro (UFRJ)"
    }
  ],

  projects: [
    {
      category: "Open-Source Research Code",
      year: "2025 – 2026",
      title: "DR-TB Risk Prediction & Cost-Effectiveness Decision Modelling",
      description:
        "Python and R modelling pipeline integrating machine learning risk prediction models with extended decision trees and net monetary benefit (NMB) optimization to guide personalized treatment regimens for drug-resistant tuberculosis in Moldova.",
      tags: ["Python", "R", "Decision Trees", "Cost-Effectiveness", "Calibration"],
      links: [
        { label: "GitHub Repository", url: "https://github.com/marianarneves/DR-TB-Modelling" },
        { label: "Preprint (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12363708/" }
      ]
    },
    {
      category: "Doctoral Research · QMUL",
      year: "2018 – 2022",
      title: "Causal Dynamic Bayesian Networks for Gestational Diabetes",
      description:
        "Probabilistic graphical models developed with clinicians as part of the PAMBAYESIAN research programme to model longitudinal blood glucose control, treatment decisions, and maternal outcomes in gestational diabetes care.",
      tags: ["Bayesian Networks", "Causal Inference", "Clinical AI", "Gestational Diabetes"],
      links: [
        { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=-Qf0K5gAAAAJ" }
      ]
    },
    {
      category: "Methodology",
      year: "2019 – 2021",
      title: "Medical Idioms & Clinical AI Adoption Frameworks",
      description:
        "Systematic methodology for constructing structured, explainable clinical Bayesian networks using reusable causal patterns ('medical idioms'), paired with a scoping analysis of barriers to frontline clinical adoption.",
      tags: ["Probabilistic Models", "Expert Elicitation", "Explainable AI"],
      links: [
        { label: "JBI Paper", url: "https://doi.org/10.1016/j.jbi.2020.103495" },
        { label: "AIIM Review", url: "https://pubmed.ncbi.nlm.nih.gov/34127238/" }
      ]
    },
    {
      category: "Public Health & Policy",
      year: "2015 – Present",
      title: "Population Health Modelling & Policy Analytics",
      description:
        "Applied statistical and mathematical modelling for national public health decision-making at the UK Office for Health Improvement and Disparities (OHID / DHSC) and multidimensional socioeconomic indicator research at Ipea.",
      tags: ["R", "SQL", "SAS", "Public Health", "Policy Analytics"],
      links: [
        {
          label: "Ipea Technical Note",
          url: "https://repositorio.ipea.gov.br/items/781d92be-c98a-47f8-9e14-4f916e00353d"
        }
      ]
    }
  ],

  teaching: [
    {
      role: "Teaching Fellow",
      institution: "Queen Mary University of London (QMUL)",
      location: "London, UK",
      period: "Feb 2021 – Present (Part-time)",
      description:
        "Delivering university-level teaching, tutorials, and student supervision across computer science, statistics, and quantitative data modelling topics.",
      topics: ["Statistics & Probability", "Data Science", "Quantitative Modelling", "Student Supervision"]
    },
    {
      role: "Lecturer",
      institution: "Federal University of Rio de Janeiro (UFRJ)",
      location: "Rio de Janeiro, Brazil",
      period: "Mar 2015 – Jan 2017",
      description:
        "Taught undergraduate courses in probability and statistics within the Institute of Mathematics, supporting students in statistical reasoning and applied data analysis.",
      topics: ["Undergraduate Statistics", "Probability Theory", "Applied Data Analysis"]
    }
  ],

  cv: {
    experience: [
      {
        period: "2025 – Present",
        role: "Postdoctoral Researcher",
        organization: "Philip R. Lee Institute for Health Policy Studies, UCSF",
        location: "San Francisco, CA",
        detail:
          "Research on risk prediction, health economic decision modeling, and data-driven methods for personalized clinical and health policy recommendations."
      },
      {
        period: "2024 – 2025",
        role: "Postdoctoral Associate",
        organization: "Yale School of Public Health",
        location: "New Haven, CT",
        detail:
          "Department of Health Policy and Management. Developed risk-informed decision modeling frameworks and cross-country validation studies for drug-resistant tuberculosis treatment."
      },
      {
        period: "Jan 2023 – Career Break",
        role: "Senior Mathematical Modeller",
        organization: "Office for Health Improvement and Disparities (OHID), DHSC",
        location: "London, UK",
        detail:
          "Applied statistical and mathematical modelling to investigate population health challenges and inform national UK public health policy."
      },
      {
        period: "Feb 2021 – Present",
        role: "Teaching Fellow",
        organization: "Queen Mary University of London (QMUL)",
        location: "London, UK",
        detail:
          "Part-time academic teaching, seminars, and mentorship in quantitative methods and computer science."
      },
      {
        period: "Mar 2015 – Sep 2017",
        role: "Research Assistant",
        organization: "Institute for Applied Economic Research (Ipea)",
        location: "Rio de Janeiro, Brazil",
        detail:
          "Statistical modelling and multidimensional indicator construction supporting national public security and education policy analysis."
      },
      {
        period: "Mar 2015 – Jan 2017",
        role: "Lecturer",
        organization: "Federal University of Rio de Janeiro (UFRJ)",
        location: "Rio de Janeiro, Brazil",
        detail: "Undergraduate instruction in statistics and probability."
      }
    ],
    education: [
      {
        period: "2021",
        degree: "PhD in Computer Science",
        institution: "Queen Mary University of London (QMUL)",
        location: "London, UK",
        detail: "Thesis: Bayesian Networks with a case study in Gestational Diabetes."
      },
      {
        period: "2015",
        degree: "MSc in Statistics",
        institution: "Federal University of Rio de Janeiro (UFRJ)",
        location: "Rio de Janeiro, Brazil",
        detail: "Dissertation: Modelos para séries temporais de dados circulares."
      },
      {
        period: "2012",
        degree: "BSc in Statistics",
        institution: "Federal University of Rio de Janeiro (UFRJ)",
        location: "Rio de Janeiro, Brazil",
        detail: "Foundations in mathematical statistics, probability, and stochastic processes."
      }
    ],
    skills: [
      {
        group: "Modelling & Methods",
        items: [
          "Bayesian Networks & Causal Inference",
          "Clinical Risk Prediction & Calibration",
          "Cost-Effectiveness & Decision Modeling",
          "Mathematical & Statistical Modelling",
          "Time Series & Longitudinal Data"
        ]
      },
      {
        group: "Programming & Tools",
        items: [
          "R (statistical modelling & analysis)",
          "Python (ML & decision simulations)",
          "SQL (healthcare & policy databases)",
          "SAS",
          "Git & GitHub"
        ]
      },
      {
        group: "Application Domains",
        items: [
          "Clinical Decision Support Systems",
          "Infectious Disease (DR-TB)",
          "Maternal Health & Gestational Diabetes",
          "Health Policy & Population Health",
          "Data Science for Social Good"
        ]
      }
    ]
  }
};
