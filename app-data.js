window.VRC_DATA = {
  "title": "VRC Tier 0 Low-Burden Screening Tool",
  "sourceWorkbook": "VRC_Tier0_Low_Burden_Hybrid_Tool.xlsx",
  "screeningTypes": [
    "Single project",
    "Project cluster",
    "Whole bond/programme",
    "Other"
  ],
  "basisOptions": [
    "Applicant declaration",
    "Public document evidence",
    "Assessor inference",
    "Not known"
  ],
  "responseSets": {
    "Confidence": [
      {
        "label": "Yes, already known",
        "score": 4
      },
      {
        "label": "Confident yes, evidence can be provided later",
        "score": 3
      },
      {
        "label": "Probably yes, evidence likely findable",
        "score": 2
      },
      {
        "label": "Unsure",
        "score": 1
      },
      {
        "label": "No",
        "score": 0
      }
    ],
    "Geo": [
      {
        "label": "Asset-specific or GIS-delimited",
        "score": 4
      },
      {
        "label": "Local area / jurisdiction",
        "score": 3
      },
      {
        "label": "Regional or national only",
        "score": 2
      },
      {
        "label": "Unsure",
        "score": 1
      },
      {
        "label": "No defined geography",
        "score": 0
      }
    ],
    "Economics": [
      {
        "label": "Monetized avoided loss or saved wealth",
        "score": 4
      },
      {
        "label": "Project-area economic value",
        "score": 3
      },
      {
        "label": "Sector or regional value evidence",
        "score": 2
      },
      {
        "label": "General economic relevance only",
        "score": 1
      },
      {
        "label": "No economic basis / unsure",
        "score": 0
      }
    ],
    "Impact": [
      {
        "label": "Monetized impact / avoided loss",
        "score": 4
      },
      {
        "label": "Quantified physical or service impact",
        "score": 3
      },
      {
        "label": "Qualitative impact only",
        "score": 2
      },
      {
        "label": "Unsure",
        "score": 1
      },
      {
        "label": "No impact description",
        "score": 0
      }
    ],
    "Provenance": [
      {
        "label": "Yes",
        "score": 0
      },
      {
        "label": "No",
        "score": 0
      },
      {
        "label": "Unsure",
        "score": 0
      }
    ]
  },
  "blankQuestions": [
    {
      "section": "Boundary",
      "id": "F1",
      "question": "Does the screening unit contain one coherent benefit pathway or project cluster?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "If screening a whole bond/programme with multiple materially different benefit pathways, answer No and screen clusters separately.",
      "scoreGroup": "Tier0",
      "gateType": "Split",
      "responseSet": "Confidence"
    },
    {
      "section": "Boundary",
      "id": "F2",
      "question": "Can the activity or cluster be separated from other investments or activities sufficiently for VRC screening?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "The applicant only needs to be confident that later allocation, design, or project information can distinguish the activity.",
      "scoreGroup": "Tier0",
      "gateType": "Fatal",
      "responseSet": "Confidence"
    },
    {
      "section": "Core gates",
      "id": "F3",
      "question": "Is adaptation or climate resilience a material purpose of the activity?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "This can be a primary purpose or a material purpose, not merely incidental branding.",
      "scoreGroup": "Tier0",
      "gateType": "Fatal",
      "responseSet": "Confidence"
    },
    {
      "section": "Core gates",
      "id": "F4",
      "question": "Is at least one specific climate hazard or climate stressor identified?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Examples: heat, drought, heavy rainfall, flood, storm surge, sea-level rise, typhoon, wildfire, landslide, salinity.",
      "scoreGroup": "Tier0",
      "gateType": "Fatal",
      "responseSet": "Confidence"
    },
    {
      "section": "Core gates",
      "id": "F5",
      "question": "Is there a defined intervention or measure?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Examples: storage, drainage, coastal defence, resilient crops, cooling, early warning, infrastructure hardening.",
      "scoreGroup": "Tier0",
      "gateType": "Fatal",
      "responseSet": "Confidence"
    },
    {
      "section": "Core gates",
      "id": "F6",
      "question": "Is there a plausible causal pathway from the intervention to reduced climate impact?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "The applicant should be able to explain how the measure reduces exposure, vulnerability, loss, disruption, or damage.",
      "scoreGroup": "Tier0",
      "gateType": "Fatal",
      "responseSet": "Confidence"
    },
    {
      "section": "Core gates",
      "id": "F7",
      "question": "Is there a plausible avoided-impact category relevant to VRC logic?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Examples: avoided asset damage, avoided crop loss, avoided service outage, avoided income loss, saved wealth, avoided emergency costs.",
      "scoreGroup": "Tier0",
      "gateType": "Fatal",
      "responseSet": "Confidence"
    },
    {
      "section": "Core gates",
      "id": "F8",
      "question": "Are exposed people, assets, livelihoods, services, or ecosystems identifiable?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Exact numbers are not required at Tier 0, but the protected or affected thing must be identifiable.",
      "scoreGroup": "Tier0",
      "gateType": "Fatal",
      "responseSet": "Confidence"
    },
    {
      "section": "Core gates",
      "id": "F9",
      "question": "Can the applicant describe the current baseline or vulnerability condition at least in outline?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "A full counterfactual is not required, but the applicant must know the starting condition or problem being reduced.",
      "scoreGroup": "Tier0",
      "gateType": "Fatal",
      "responseSet": "Confidence"
    },
    {
      "section": "Core gates",
      "id": "F10",
      "question": "Has obvious maladaptation, risk transfer, or lock-in risk been considered?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Examples: moving flood risk downstream, inducing risky development, increasing emissions, worsening inequity, ecosystem damage.",
      "scoreGroup": "Tier0",
      "gateType": "Fatal",
      "responseSet": "Confidence"
    },
    {
      "section": "Precision",
      "id": "G1",
      "question": "What is the best available level of geographic precision?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Choose the most precise level the applicant is confident can be supported later.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Geo"
    },
    {
      "section": "Precision",
      "id": "G2",
      "question": "What is the best available level of economic specificity?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "This preserves VRC/AIC plausibility without asking for calculations at Tier 0.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Economics"
    },
    {
      "section": "Precision",
      "id": "G3",
      "question": "What is the best available level of impact quantification?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Use the best available description of physical, service, economic, or monetized impact.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Impact"
    },
    {
      "section": "Plausibility",
      "id": "P1",
      "question": "Are beneficiaries or affected groups identifiable?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Named groups are enough at Tier 0; precise counts can come later.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Confidence"
    },
    {
      "section": "Plausibility",
      "id": "P2",
      "question": "Are vulnerable or priority groups relevant and identifiable?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "If vulnerable groups are not relevant, answer based on whether priority groups or differential exposure are identifiable.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Confidence"
    },
    {
      "section": "Plausibility",
      "id": "P3",
      "question": "Are physical or service benefits describable?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Examples: reduced spoilage, fewer outage hours, protected road access, lower flood depth, improved water reliability.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Confidence"
    },
    {
      "section": "Plausibility",
      "id": "P4",
      "question": "Can the expected benefit be linked to a stock or flow?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Examples: crops, assets, income, service continuity, people protected, ecosystem condition, water supply.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Confidence"
    },
    {
      "section": "Plausibility",
      "id": "P5",
      "question": "Is the intervention additional to ordinary maintenance or business-as-usual practice?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "At Tier 0, a confidence declaration is acceptable, but later tiers may require evidence.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Confidence"
    },
    {
      "section": "Plausibility",
      "id": "P6",
      "question": "Can benefits be reasonably separated from other related investments?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "This avoids obvious double-counting where several investments reduce the same risk.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Confidence"
    },
    {
      "section": "Plausibility",
      "id": "P7",
      "question": "Is residual risk after the intervention recognized or describable?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Examples: exceedance events, residual losses, maintenance failure, design limits, future climate thresholds.",
      "scoreGroup": "Tier0",
      "gateType": "Scored",
      "responseSet": "Confidence"
    },
    {
      "section": "Tier 1 readiness",
      "id": "T1",
      "question": "Are hazard or climate data likely available for later quantification?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "This does not affect the Tier 0 pass score.",
      "scoreGroup": "Tier1",
      "gateType": "Readiness",
      "responseSet": "Confidence"
    },
    {
      "section": "Tier 1 readiness",
      "id": "T2",
      "question": "Are exposure or beneficiary data likely available for later quantification?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "This does not affect the Tier 0 pass score.",
      "scoreGroup": "Tier1",
      "gateType": "Readiness",
      "responseSet": "Confidence"
    },
    {
      "section": "Tier 1 readiness",
      "id": "T3",
      "question": "Are damage, loss, vulnerability, or benefit functions available or developable?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "This does not affect the Tier 0 pass score.",
      "scoreGroup": "Tier1",
      "gateType": "Readiness",
      "responseSet": "Confidence"
    },
    {
      "section": "Tier 1 readiness",
      "id": "T4",
      "question": "Are intervention cost data available?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "This does not affect the Tier 0 pass score.",
      "scoreGroup": "Tier1",
      "gateType": "Readiness",
      "responseSet": "Confidence"
    },
    {
      "section": "Tier 1 readiness",
      "id": "T5",
      "question": "Is there a plausible benefit time horizon?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "This does not affect the Tier 0 pass score.",
      "scoreGroup": "Tier1",
      "gateType": "Readiness",
      "responseSet": "Confidence"
    },
    {
      "section": "Tier 1 readiness",
      "id": "T6",
      "question": "Is the project owner willing and able to support later evidence retrieval?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "This does not affect the Tier 0 pass score.",
      "scoreGroup": "Tier1",
      "gateType": "Readiness",
      "responseSet": "Confidence"
    },
    {
      "section": "Provenance",
      "id": "R1",
      "question": "Has the project been certified, validated, or reviewed under another adaptation, resilience, sustainability, or climate finance framework?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Non-scored. This helps HGF target review effort, but does not add points.",
      "scoreGroup": "Provenance",
      "gateType": "Review only",
      "responseSet": "Provenance"
    },
    {
      "section": "Provenance",
      "id": "R2",
      "question": "Has it been approved or proposed under a national, donor, MDB, or public investment programme?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Non-scored. This helps HGF understand institutional context.",
      "scoreGroup": "Provenance",
      "gateType": "Review only",
      "responseSet": "Provenance"
    },
    {
      "section": "Provenance",
      "id": "R3",
      "question": "Is there a project document, design document, feasibility study, bond framework, or similar document?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Non-scored. This helps identify later evidence sources.",
      "scoreGroup": "Provenance",
      "gateType": "Review only",
      "responseSet": "Provenance"
    },
    {
      "section": "Provenance",
      "id": "R4",
      "question": "Has there been external assurance, second-party opinion, validation, or audit?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Non-scored. This helps HGF understand review context.",
      "scoreGroup": "Provenance",
      "gateType": "Review only",
      "responseSet": "Provenance"
    },
    {
      "section": "Provenance",
      "id": "R5",
      "question": "Are there known controversies, safeguard concerns, litigation, or unresolved objections?",
      "response": "",
      "basis": "",
      "note": "",
      "guidance": "Non-scored risk flag. Yes means HGF should review further; it is not a positive provenance signal.",
      "scoreGroup": "Provenance",
      "gateType": "Review only",
      "responseSet": "Provenance"
    }
  ],
  "tokyoExample": {
    "screeningType": "Whole bond/programme",
    "projectName": "Tokyo Metropolitan Government TOKYO Resilience Bond - whole-bond issuance screen",
    "questions": [
      {
        "section": "Boundary",
        "id": "F1",
        "question": "Does the screening unit contain one coherent benefit pathway or project cluster?",
        "response": "No",
        "basis": "Public document evidence",
        "note": "Multiple eligible project categories; should be split into clusters.",
        "guidance": "If screening a whole bond/programme with multiple materially different benefit pathways, answer No and screen clusters separately.",
        "scoreGroup": "Tier0",
        "gateType": "Split",
        "responseSet": "Confidence"
      },
      {
        "section": "Boundary",
        "id": "F2",
        "question": "Can the activity or cluster be separated from other investments or activities sufficiently for VRC screening?",
        "response": "Confident yes, evidence can be provided later",
        "basis": "Assessor inference",
        "note": "Use-of-proceeds categories and reporting process suggest allocation can be separated.",
        "guidance": "The applicant only needs to be confident that later allocation, design, or project information can distinguish the activity.",
        "scoreGroup": "Tier0",
        "gateType": "Fatal",
        "responseSet": "Confidence"
      },
      {
        "section": "Core gates",
        "id": "F3",
        "question": "Is adaptation or climate resilience a material purpose of the activity?",
        "response": "Yes, already known",
        "basis": "Public document evidence",
        "note": "Bond is framed as climate resilience financing.",
        "guidance": "This can be a primary purpose or a material purpose, not merely incidental branding.",
        "scoreGroup": "Tier0",
        "gateType": "Fatal",
        "responseSet": "Confidence"
      },
      {
        "section": "Core gates",
        "id": "F4",
        "question": "Is at least one specific climate hazard or climate stressor identified?",
        "response": "Yes, already known",
        "basis": "Public document evidence",
        "note": "Flooding, heavy rainfall, storm surge, typhoon/storm risks.",
        "guidance": "Examples: heat, drought, heavy rainfall, flood, storm surge, sea-level rise, typhoon, wildfire, landslide, salinity.",
        "scoreGroup": "Tier0",
        "gateType": "Fatal",
        "responseSet": "Confidence"
      },
      {
        "section": "Core gates",
        "id": "F5",
        "question": "Is there a defined intervention or measure?",
        "response": "Yes, already known",
        "basis": "Public document evidence",
        "note": "River upgrades, coastal protection, undergrounding, port works.",
        "guidance": "Examples: storage, drainage, coastal defence, resilient crops, cooling, early warning, infrastructure hardening.",
        "scoreGroup": "Tier0",
        "gateType": "Fatal",
        "responseSet": "Confidence"
      },
      {
        "section": "Core gates",
        "id": "F6",
        "question": "Is there a plausible causal pathway from the intervention to reduced climate impact?",
        "response": "Yes, already known",
        "basis": "Public document evidence",
        "note": "Project logic reduces exposure/vulnerability to flooding, storm surge, typhoon impacts.",
        "guidance": "The applicant should be able to explain how the measure reduces exposure, vulnerability, loss, disruption, or damage.",
        "scoreGroup": "Tier0",
        "gateType": "Fatal",
        "responseSet": "Confidence"
      },
      {
        "section": "Core gates",
        "id": "F7",
        "question": "Is there a plausible avoided-impact category relevant to VRC logic?",
        "response": "Confident yes, evidence can be provided later",
        "basis": "Assessor inference",
        "note": "Avoided flood/coastal damage, service disruption, utility outage, port disruption.",
        "guidance": "Examples: avoided asset damage, avoided crop loss, avoided service outage, avoided income loss, saved wealth, avoided emergency costs.",
        "scoreGroup": "Tier0",
        "gateType": "Fatal",
        "responseSet": "Confidence"
      },
      {
        "section": "Core gates",
        "id": "F8",
        "question": "Are exposed people, assets, livelihoods, services, or ecosystems identifiable?",
        "response": "Confident yes, evidence can be provided later",
        "basis": "Assessor inference",
        "note": "Residents, infrastructure, ports and services are identifiable, but should be quantified by cluster.",
        "guidance": "Exact numbers are not required at Tier 0, but the protected or affected thing must be identifiable.",
        "scoreGroup": "Tier0",
        "gateType": "Fatal",
        "responseSet": "Confidence"
      },
      {
        "section": "Core gates",
        "id": "F9",
        "question": "Can the applicant describe the current baseline or vulnerability condition at least in outline?",
        "response": "Probably yes, evidence likely findable",
        "basis": "Assessor inference",
        "note": "Baseline/design standards likely exist but not fully public.",
        "guidance": "A full counterfactual is not required, but the applicant must know the starting condition or problem being reduced.",
        "scoreGroup": "Tier0",
        "gateType": "Fatal",
        "responseSet": "Confidence"
      },
      {
        "section": "Core gates",
        "id": "F10",
        "question": "Has obvious maladaptation, risk transfer, or lock-in risk been considered?",
        "response": "Confident yes, evidence can be provided later",
        "basis": "Assessor inference",
        "note": "CBI resilience criteria and ESG review imply consideration, but project-level evidence needed.",
        "guidance": "Examples: moving flood risk downstream, inducing risky development, increasing emissions, worsening inequity, ecosystem damage.",
        "scoreGroup": "Tier0",
        "gateType": "Fatal",
        "responseSet": "Confidence"
      },
      {
        "section": "Precision",
        "id": "G1",
        "question": "What is the best available level of geographic precision?",
        "response": "Local area / jurisdiction",
        "basis": "Public document evidence",
        "note": "Named rivers, roads, ports, islands; not full GIS in public docs.",
        "guidance": "Choose the most precise level the applicant is confident can be supported later.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Geo"
      },
      {
        "section": "Precision",
        "id": "G2",
        "question": "What is the best available level of economic specificity?",
        "response": "Sector or regional value evidence",
        "basis": "Assessor inference",
        "note": "Economic relevance clear, monetized avoided losses not shown.",
        "guidance": "This preserves VRC/AIC plausibility without asking for calculations at Tier 0.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Economics"
      },
      {
        "section": "Precision",
        "id": "G3",
        "question": "What is the best available level of impact quantification?",
        "response": "Quantified physical or service impact",
        "basis": "Public document evidence",
        "note": "Output metrics/physical works; avoided impact not monetized.",
        "guidance": "Use the best available description of physical, service, economic, or monetized impact.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Impact"
      },
      {
        "section": "Plausibility",
        "id": "P1",
        "question": "Are beneficiaries or affected groups identifiable?",
        "response": "Confident yes, evidence can be provided later",
        "basis": "Assessor inference",
        "note": "Beneficiaries identifiable by project area.",
        "guidance": "Named groups are enough at Tier 0; precise counts can come later.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Confidence"
      },
      {
        "section": "Plausibility",
        "id": "P2",
        "question": "Are vulnerable or priority groups relevant and identifiable?",
        "response": "Probably yes, evidence likely findable",
        "basis": "Assessor inference",
        "note": "Vulnerable groups likely assessable through local demographic data.",
        "guidance": "If vulnerable groups are not relevant, answer based on whether priority groups or differential exposure are identifiable.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Confidence"
      },
      {
        "section": "Plausibility",
        "id": "P3",
        "question": "Are physical or service benefits describable?",
        "response": "Yes, already known",
        "basis": "Public document evidence",
        "note": "Reduced flood/storm damage and infrastructure disruption.",
        "guidance": "Examples: reduced spoilage, fewer outage hours, protected road access, lower flood depth, improved water reliability.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Confidence"
      },
      {
        "section": "Plausibility",
        "id": "P4",
        "question": "Can the expected benefit be linked to a stock or flow?",
        "response": "Yes, already known",
        "basis": "Public document evidence",
        "note": "Infrastructure stock/service continuity/people protected.",
        "guidance": "Examples: crops, assets, income, service continuity, people protected, ecosystem condition, water supply.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Confidence"
      },
      {
        "section": "Plausibility",
        "id": "P5",
        "question": "Is the intervention additional to ordinary maintenance or business-as-usual practice?",
        "response": "Probably yes, evidence likely findable",
        "basis": "Assessor inference",
        "note": "Need evidence that works go beyond ordinary maintenance.",
        "guidance": "At Tier 0, a confidence declaration is acceptable, but later tiers may require evidence.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Confidence"
      },
      {
        "section": "Plausibility",
        "id": "P6",
        "question": "Can benefits be reasonably separated from other related investments?",
        "response": "Probably yes, evidence likely findable",
        "basis": "Assessor inference",
        "note": "Cluster-level attribution required.",
        "guidance": "This avoids obvious double-counting where several investments reduce the same risk.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Confidence"
      },
      {
        "section": "Plausibility",
        "id": "P7",
        "question": "Is residual risk after the intervention recognized or describable?",
        "response": "Probably yes, evidence likely findable",
        "basis": "Assessor inference",
        "note": "Residual risk likely in design documents.",
        "guidance": "Examples: exceedance events, residual losses, maintenance failure, design limits, future climate thresholds.",
        "scoreGroup": "Tier0",
        "gateType": "Scored",
        "responseSet": "Confidence"
      },
      {
        "section": "Tier 1 readiness",
        "id": "T1",
        "question": "Are hazard or climate data likely available for later quantification?",
        "response": "Confident yes, evidence can be provided later",
        "basis": "Assessor inference",
        "note": "Tokyo/Japan likely have robust hazard data.",
        "guidance": "This does not affect the Tier 0 pass score.",
        "scoreGroup": "Tier1",
        "gateType": "Readiness",
        "responseSet": "Confidence"
      },
      {
        "section": "Tier 1 readiness",
        "id": "T2",
        "question": "Are exposure or beneficiary data likely available for later quantification?",
        "response": "Confident yes, evidence can be provided later",
        "basis": "Assessor inference",
        "note": "Population, asset, infrastructure data likely available.",
        "guidance": "This does not affect the Tier 0 pass score.",
        "scoreGroup": "Tier1",
        "gateType": "Readiness",
        "responseSet": "Confidence"
      },
      {
        "section": "Tier 1 readiness",
        "id": "T3",
        "question": "Are damage, loss, vulnerability, or benefit functions available or developable?",
        "response": "Probably yes, evidence likely findable",
        "basis": "Assessor inference",
        "note": "Damage/loss functions need confirmation.",
        "guidance": "This does not affect the Tier 0 pass score.",
        "scoreGroup": "Tier1",
        "gateType": "Readiness",
        "responseSet": "Confidence"
      },
      {
        "section": "Tier 1 readiness",
        "id": "T4",
        "question": "Are intervention cost data available?",
        "response": "Confident yes, evidence can be provided later",
        "basis": "Assessor inference",
        "note": "Project/bond cost allocations likely available.",
        "guidance": "This does not affect the Tier 0 pass score.",
        "scoreGroup": "Tier1",
        "gateType": "Readiness",
        "responseSet": "Confidence"
      },
      {
        "section": "Tier 1 readiness",
        "id": "T5",
        "question": "Is there a plausible benefit time horizon?",
        "response": "Probably yes, evidence likely findable",
        "basis": "Assessor inference",
        "note": "Design lives likely available by project type.",
        "guidance": "This does not affect the Tier 0 pass score.",
        "scoreGroup": "Tier1",
        "gateType": "Readiness",
        "responseSet": "Confidence"
      },
      {
        "section": "Tier 1 readiness",
        "id": "T6",
        "question": "Is the project owner willing and able to support later evidence retrieval?",
        "response": "Unsure",
        "basis": "Assessor inference",
        "note": "TMG willingness to support VRC assessment not known.",
        "guidance": "This does not affect the Tier 0 pass score.",
        "scoreGroup": "Tier1",
        "gateType": "Readiness",
        "responseSet": "Confidence"
      },
      {
        "section": "Provenance",
        "id": "R1",
        "question": "Has the project been certified, validated, or reviewed under another adaptation, resilience, sustainability, or climate finance framework?",
        "response": "Yes",
        "basis": "Public document evidence",
        "note": "CBI certification.",
        "guidance": "Non-scored. This helps HGF target review effort, but does not add points.",
        "scoreGroup": "Provenance",
        "gateType": "Review only",
        "responseSet": "Provenance"
      },
      {
        "section": "Provenance",
        "id": "R2",
        "question": "Has it been approved or proposed under a national, donor, MDB, or public investment programme?",
        "response": "Yes",
        "basis": "Public document evidence",
        "note": "Tokyo Metropolitan Government public investment/bond framework.",
        "guidance": "Non-scored. This helps HGF understand institutional context.",
        "scoreGroup": "Provenance",
        "gateType": "Review only",
        "responseSet": "Provenance"
      },
      {
        "section": "Provenance",
        "id": "R3",
        "question": "Is there a project document, design document, feasibility study, bond framework, or similar document?",
        "response": "Yes",
        "basis": "Public document evidence",
        "note": "Bond framework and use-of-proceeds document.",
        "guidance": "Non-scored. This helps identify later evidence sources.",
        "scoreGroup": "Provenance",
        "gateType": "Review only",
        "responseSet": "Provenance"
      },
      {
        "section": "Provenance",
        "id": "R4",
        "question": "Has there been external assurance, second-party opinion, validation, or audit?",
        "response": "Yes",
        "basis": "Public document evidence",
        "note": "External review / SPO / verification.",
        "guidance": "Non-scored. This helps HGF understand review context.",
        "scoreGroup": "Provenance",
        "gateType": "Review only",
        "responseSet": "Provenance"
      },
      {
        "section": "Provenance",
        "id": "R5",
        "question": "Are there known controversies, safeguard concerns, litigation, or unresolved objections?",
        "response": "Unsure",
        "basis": "Assessor inference",
        "note": "No systematic controversy search included in this test.",
        "guidance": "Non-scored risk flag. Yes means HGF should review further; it is not a positive provenance signal.",
        "scoreGroup": "Provenance",
        "gateType": "Review only",
        "responseSet": "Provenance"
      }
    ]
  }
};
