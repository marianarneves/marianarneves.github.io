/**
 * ============================================================================
 * SITE CONTENT — Mariana R. Neves
 * ============================================================================
 * Edit this file directly (even in GitHub's web editor) to update your bio,
 * publications, projects, teaching experience, CV, or profile photo.
 *
 * To update your headshot photo:
 *   1. Upload your photo into assets/img/ (e.g., assets/img/profile.jpg)
 *   2. Set `profile.photo` below to "assets/img/profile.jpg"
 * ============================================================================
 */

window.SITE_CONTENT = {
  profile: {
    name: "Mariana R. Neves",
    degree: "PhD",
    kicker: "Statistical Modelling · Machine Learning · Decision Science",
    role: "Incoming Postdoctoral Researcher",
    affiliation: "Computational Oncology Group, Imperial College London",
    affiliationUrl:
      "https://www.imperial.ac.uk/department-surgery-cancer/research/cancer/groups/computational-oncology/",
    location: "London, UK",
    office: "London, UK",
    email: "marianaraniere@gmail.com",
    // Compact headshot displayed next to your name in the Hero section.
    photo: "assets/img/profile.jpg",
    photoAlt: "Portrait of Mariana R. Neves",
    cvPdf: "assets/files/CV_marianaraniere_extended.pdf",
    links: {
      scholar: "https://scholar.google.com/citations?hl=en&user=-Qf0K5gAAAAJ",
      researchgate: "https://www.researchgate.net/profile/Mariana-Neves-5",
      github: "https://github.com/marianarneves",
      linkedin: "https://www.linkedin.com/in/marianaraniere/",
      twitter: "https://x.com/mariana_raniere"
    }
  },

  about: {
    paragraphs: [
      "I am a researcher in statistical and computational methods with training in Statistics (BSc, MSc) and Computer Science (PhD). My work centres on statistical modelling, machine learning, and decision science. I develop and evaluate analytical frameworks for prediction, risk stratification, and decision support under uncertainty. While healthcare has been my primary application domain, my research is driven by methodological innovation, interdisciplinary collaboration, and the rigorous application of quantitative methods to complex real-world problems."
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
      topics: ["Machine Learning", "Decision Modelling", "Tuberculosis"],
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
      topics: ["Decision Modelling", "Machine Learning", "Tuberculosis"],
      paperUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12363708/",
      codeUrl: "https://github.com/marianarneves/DR-TB-Modelling",
      citation:
        "Neves, M. R., Franke, M., Mitnick, C., Ciobanu, N., Crudu, V., Furin, J., Cohen, T., & Yaesoubi, R. (2025). Using risk prediction models to inform personalized, cost-effective treatment recommendations. medRxiv. https://doi.org/10.1101/2025.08.07.25333118",
      abstract:
        "Develops probability-based and classification-based methods to integrate disease risk prediction models with decision models maximising population net monetary benefit (NMB). Applied to rifampicin-resistant tuberculosis regimen selection in Moldova, both approaches outperform standard of care and fixed-threshold rules while accounting for training-data and parameter uncertainty."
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
      venue: "Diabetic Medicine, 39(1), e14735",
      topics: ["Gestational Diabetes", "Decision Modelling"],
      paperUrl: "https://doi.org/10.1111/dme.14735",
      codeUrl: "",
      citation:
        "Daley, B. J., Ni'Man, M., Neves, M. R., Huda, M. S. B., Marsh, W., Fenton, N. E., Hitman, G. A., & McLachlan, S. (2022). mHealth apps for gestational diabetes mellitus that provide clinical decision support or artificial intelligence: A scoping review. Diabetic Medicine, 39(1), e14735. https://doi.org/10.1111/dme.14735",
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
      venue: "Artificial Intelligence in Medicine, 117, 102108",
      topics: ["Bayesian Networks"],
      paperUrl: "https://doi.org/10.1016/j.artmed.2021.102108",
      codeUrl: "",
      citation:
        "Kyrimi, E., McLachlan, S., Dube, K., Neves, M. R., Fahmi, A., & Fenton, N. (2021). A comprehensive scoping review of Bayesian networks in healthcare: Past, present and future. Artificial Intelligence in Medicine, 117, 102108.",
      abstract:
        "Synthesises 123 healthcare Bayesian network publications through a unified analytical framework, highlighting methodological gaps, presentation inconsistencies, and the divide between predictive accuracy and clinical utility."
    },
    {
      year: 2021,
      type: "Journal",
      title: "Bayesian networks in healthcare: What is preventing their adoption?",
      authors:
        "Evangelia Kyrimi, Kudakwashe Dube, Norman Fenton, Ali Fahmi, Mariana R. Neves, William Marsh, Scott McLachlan",
      venue: "Artificial Intelligence in Medicine, 116, 102079",
      topics: ["Bayesian Networks", "Decision Modelling"],
      paperUrl: "https://doi.org/10.1016/j.artmed.2021.102079",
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
      paperUrl: "https://doi.org/10.1109/ICHI52183.2021.00018",
      codeUrl: "",
      citation:
        "Neves, M. R., Daley, B. J., Hitman, G. A., Huda, M. S. B., McLachlan, S., Finer, S., & Marsh, W. (2021). Causal dynamic Bayesian networks for the management of glucose control in gestational diabetes. In 2021 IEEE 9th International Conference on Healthcare Informatics (ICHI). https://doi.org/10.1109/ICHI52183.2021.00018",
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
      topics: ["Decision Modelling", "Bayesian Networks"],
      paperUrl: "https://doi.org/10.1007/978-3-030-21642-9_37",
      codeUrl: "",
      citation:
        "Neves, M. R., & Marsh, D. W. R. (2019). Modelling the impact of AI for clinical decision support. In Artificial Intelligence in Medicine (AIME 2019), LNCS (pp. 292–297). Springer.",
      abstract:
        "Argues for modelling the clinical impact of proposed AI decision-support systems during early development—beyond discrimination metrics such as AUC—to better align model design with clinical pathways and justify formal impact studies."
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

  projects: [
    {
      featured: true,
      category: "Explainable AI & Decision Science",
      year: "2026",
      title: "Explaining Machine Learning–Assisted Treatment Recommendations: Beyond Prediction",
      description:
        "A model decomposition framework for faithfully explaining ML-assisted decision-model recommendations by separating how patient characteristics drive predicted disease risk from how they shape treatment cost–consequence trade-offs—outperforming surrogate explanations in capturing underlying decision logic.",
      abstractSections: [
        {
          label: "Objective",
          text: "Surrogate models are commonly used to explain complex machine learning (ML) models, but their ability to faithfully explain recommendations is uncertain when ML predictions are incorporated into decision-analytic models to generate recommendations. We developed and evaluated a model decomposition framework for explaining ML-assisted decision model recommendations that accounts for the underlying decision-analytic structure and compared the resulting explanations with those obtained using surrogate models."
        },
        {
          label: "Methods",
          text: "We first characterised the explainability challenges unique to ML-assisted decision models. We then developed a decomposition-based explanation framework and illustrated it using an ML-assisted decision model developed to support treatment decisions. The framework separates recommendations into two complementary components: (1) the influence of patient characteristics on predicted disease probability and (2) their influence on the cost–consequence trade-offs of each treatment decision. We compared the proposed framework with surrogate-model explanations to assess their ability to faithfully represent the underlying recommendation logic."
        },
        {
          label: "Results",
          text: "The proposed model decomposition framework provided faithful explanations by disentangling predictive and decision-analytic contributions to treatment recommendations. In comparison, the surrogate models reproduced recommendations with high fidelity but did not accurately capture the mechanisms through which recommendations are generated. The factors identified as driving treatment recommendations by the model decomposition framework differed substantially from those identified by the surrogate models."
        },
        {
          label: "Conclusion",
          text: "Model decomposition provides more faithful explanations of ML-assisted decision model recommendations than surrogate models by explicitly accounting for the underlying decision-analytic structure. These findings highlight the importance of developing explainability methods tailored to decision-support systems and demonstrate that high-fidelity surrogate models may still fail to faithfully represent the decision logic underlying ML-assisted decision model recommendations."
        }
      ],
      tags: ["Explainable AI", "Machine Learning", "Decision Science", "Model Decomposition"],
      links: []
    },
    {
      category: "Open-Source Research Code",
      year: "2024 – 2026",
      title: "DR-TB Risk Prediction & Cost-Effectiveness Decision Modelling",
      description:
        "Python and R modelling pipeline integrating machine learning risk prediction models with extended decision trees and net monetary benefit (NMB) optimisation to guide personalised treatment regimens for drug-resistant tuberculosis in Moldova.",
      tags: ["Python", "R", "Machine Learning", "Decision Trees", "Calibration"],
      links: [
        { label: "GitHub Repository", url: "https://github.com/marianarneves/DR-TB-Modelling" },
        { label: "Preprint (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12363708/" }
      ]
    },
    {
      category: "Doctoral Research · QMUL",
      year: "2017 – 2021",
      title: "Causal Dynamic Bayesian Networks for Gestational Diabetes",
      description:
        "Probabilistic graphical models developed with clinicians as part of the PAMBAYESIAN research programme to model longitudinal blood glucose control, treatment decisions, and maternal outcomes in gestational diabetes care.",
      tags: ["Bayesian Networks", "Causal Inference", "Probabilistic Modelling"],
      links: [
        { label: "IEEE ICHI Paper", url: "https://doi.org/10.1109/ICHI52183.2021.00018" }
      ]
    }
  ],

  teaching: [
    {
      role: "Teaching Fellow (Part-time)",
      institution: "Queen Mary University of London (QMUL)",
      location: "London, UK",
      period: "Feb 2021 – Jul 2023",
      description:
        "Served as an academic adviser for Level 7 apprentices on the Master's Digital and Technology Solutions Specialist programme, supporting academic and professional development."
    },
    {
      role: "Teaching Assistant",
      institution: "Queen Mary University of London (QMUL)",
      location: "London, UK",
      period: "Jan 2018 – Jun 2022",
      description:
        "Supported postgraduate and undergraduate teaching across Risk and Decision-Making for Data Science and AI, Statistics for AI and Data Science, Bayesian Decision and Risk Analysis, Applied Statistics, and Probability and Matrices."
    },
    {
      role: "Lecturer",
      institution: "Federal University of Rio de Janeiro (UFRJ)",
      location: "Rio de Janeiro, Brazil",
      period: "Mar 2015 – Jan 2017",
      description:
        "Delivered undergraduate statistics courses for BSc students across Psychology, Business, and Accounting."
    },
    {
      role: "Teaching Assistant",
      institution: "Federal University of Rio de Janeiro (UFRJ)",
      location: "Rio de Janeiro, Brazil",
      period: "Mar 2013 – Dec 2013",
      description:
        "Supported undergraduate teaching in Statistical Inference and Regression Analysis."
    }
  ],

  cv: {
    experience: [
      {
        period: "Incoming",
        role: "Incoming Postdoctoral Researcher",
        organization: "Computational Oncology Group, Imperial College London",
        location: "London, UK",
        detail:
          "Joining the Computational Oncology Group to develop statistical, machine learning, and computational methods for clinical decision-making in oncology."
      },
      {
        period: "Nov 2025 – Oct 2026",
        role: "Postdoctoral Associate",
        organization: "University of California, San Francisco (UCSF)",
        location: "San Francisco, USA",
        detail:
          "Developed statistical and machine learning models integrating predictive analytics with decision-analytic frameworks, focusing on interpretable and explainable methods for clinical and public health decisions."
      },
      {
        period: "Jan 2024 – Oct 2025",
        role: "Postdoctoral Associate",
        organization: "Yale School of Public Health",
        location: "New Haven, USA",
        detail:
          "Designed decision-analytic frameworks combining machine learning and cost-effectiveness analysis to optimise personalised treatment strategies for rifampicin-resistant tuberculosis under diagnostic uncertainty."
      },
      {
        period: "Jan 2023 – Oct 2025",
        role: "Senior Mathematical Modeller",
        organization: "Department of Health and Social Care (OHID)",
        location: "London, UK",
        detail:
          "Developed predictive models, Bayesian hierarchical models, and non-communicable disease simulation frameworks to evaluate health policies and inequalities in Healthy Life Expectancy across England."
      },
      {
        period: "Dec 2021 – Jan 2023",
        role: "Higher Statistical Officer & Statistical Officer",
        organization: "Ministry of Justice",
        location: "London, UK",
        detail:
          "Supported large-scale court demand modelling for capacity planning, led automated R publication pipelines, supported the transition from SAS to R, and quality-assured official statistics."
      },
      {
        period: "Feb 2021 – Jul 2023",
        role: "Teaching Fellow (Part-time)",
        organization: "Queen Mary University of London (QMUL)",
        location: "London, UK",
        detail:
          "Academic adviser for Level 7 apprentices on the Master's Digital and Technology Solutions Specialist programme."
      },
      {
        period: "Mar 2015 – Sep 2017",
        role: "Research Assistant",
        organization: "Institute for Applied Economic Research (Ipea)",
        location: "Rio de Janeiro, Brazil",
        detail:
          "Quantitative research and statistical modelling informing public policy on education, crime reduction, and demographic analysis."
      },
      {
        period: "Mar 2015 – Jan 2017",
        role: "Lecturer",
        organization: "Federal University of Rio de Janeiro (UFRJ)",
        location: "Rio de Janeiro, Brazil",
        detail: "Delivered undergraduate statistics courses across Psychology, Business, and Accounting."
      }
    ],
    education: [
      {
        period: "2017 – 2021",
        degree: "PhD in Computer Science",
        institution: "Queen Mary University of London (QMUL)",
        location: "London, UK",
        detail:
          "Thesis: Decision Support for the Diagnosis and Management of Chronic Conditions using Bayesian Networks: Gestational Diabetes. Supervisors: Dr William Marsh, Prof Norman Fenton."
      },
      {
        period: "2013 – 2015",
        degree: "MSc in Statistics",
        institution: "Federal University of Rio de Janeiro (UFRJ)",
        location: "Rio de Janeiro, Brazil",
        detail:
          "Dissertation: Models for Temporal Series of Circular Data. Supervisor: Dr Mariane Branco Alves."
      },
      {
        period: "2007 – 2014",
        degree: "BSc in Statistics",
        institution: "Federal University of Rio de Janeiro (UFRJ)",
        location: "Rio de Janeiro, Brazil",
        detail:
          "Project: Computational Methods in Bayesian Inference Applied to Dynamic Generalised Linear Models. Supervisor: Dr Mariane Branco Alves."
      }
    ],
    skills: [
      {
        group: "Modelling & Methods",
        items: [
          "Probabilistic Modelling & Bayesian Networks",
          "Machine Learning & Risk Stratification",
          "Decision Science & Cost-Effectiveness",
          "Causal Inference & Uncertainty Analysis",
          "Bayesian Hierarchical & Time Series Models"
        ]
      },
      {
        group: "Programming & Tools",
        items: [
          "R (statistical modelling & automated pipelines)",
          "Python (ML & decision simulations)",
          "SQL (analytical databases)",
          "SAS",
          "Git & GitHub"
        ]
      },
      {
        group: "Application Domains",
        items: [
          "Decision Support under Uncertainty",
          "Computational Oncology & Clinical Analytics",
          "Infectious Disease Modelling",
          "Public Health & Policy Analysis",
          "Interdisciplinary Quantitative Research"
        ]
      }
    ]
  }
};
