(() => {
  // Minimal sample data (add the rest yourself)
  const PUBLISHED = [
    {
      id: 55,
      year: 2027,
      title: "Reply to Paul Bertin: The Problem with Overmatching and Sample Selection Bias",
      authors: "Lluís Danús, William Dinneen, Carolina Torreblanca, Guy Grossman, and Sandra González-Bailón",
      journal: "Proceedings of the National Academy of Sciences",
      volume: "124(1): e2637743123",
      status: "",
      categories: ['Knowledge Production'],
      abstract: "",
      links: {
        webpage: "https://doi.org/10.1073/pnas.2637743123",
        pdf: "/assets/pdf/2026_Danus_PNAS_reply.pdf",
        bibtex: `@article{danus2027reply,
  title={Reply to Paul Bertin: The problem with overmatching and sample selection bias},
  author={Danús, Lluís and Dinneen, William and Torreblanca, Carolina and Grossman, Guy and González-Bailón, Sandra},
  journal={Proceedings of the National Academy of Sciences},
  volume={124},
  number={1},
  pages={e2637743123},
  year={2027},
  doi={10.1073/pnas.2637743123}
}`
      }
    },
    {
      id: 54,
      year: 2027,
      title: "The Credibility Revolution in Political Science",
      authors: "Carolina Torreblanca, William Dinneen, Guy Grossman and Yiqing Xu",
      journal: "American Political Science Review",
      status: "forthcoming",
      categories: ['Knowledge Production'],
      abstract: "How has the credibility revolution reshaped political science? We address this question by using a large language model to classify 91,632 articles published between 2003 and 2023 across 174 political science journals, focusing on causal research designs, transparency practices, and citation patterns. Design-based studies—research strategies that explicitly a research design and the assumptions required for causal identification—have become increasingly common, displacing regression-based analyses that rely primarily on modeling assumptions. Yet as of 2023, studies without an explicit identification strategy still constitute nearly 40% of empirical quantitative work. Within design-based research, survey experiments dominate, while field experiments and quasi-experimental approaches have grown more modestly. Transparency practices such as placebo tests and power analysis remain rare. Design-based studies are concentrated in top journals and among authors at highly ranked institutions, and enjoy a persistent citation premium. The credibility revolution has meaningfully reshaped the discipline, though unevenly and incompletely",
      links: {
        pdf: "https://osf.io/preprints/socarxiv/w2kmc_v4",
        bibtex: `@article{torreblanca2026credibility,
  title={The Credibility Revolution in Political Science},
  author={Torreblanca, Carolina and Dinneen, William and Grossman, Guy and Xu, Yiqing},
  journal={American Political Science Review},
  year={2026}
}`
      }
    },
    {
      id: 52,
      year: 2027,
      title: "Calculation and Conscience: Motivations for the Substantive Representation of Ethnic Minorities",
      authors: "Stephanie Zonszein, Apurav Yash Bhatiya, William Dinneen, and Guy Grossman",
      journal: "British Journal of Political Science",
      status: "FirstView",
      categories: ['Migration'],
      abstract: "A vast body of work shows that minority legislators are more likely to represent their group's interests compared to dominant group legislators. However, it is unclear whether this is due to intrinsic motivations or electoral incentives. We use a regression discontinuity design (RDD) to analyze ethnic minority representation in the UK Parliament. By comparing white MPs who narrowly beat minority candidates to minority MPs who narrowly beat white candidates, the RDD controls for electoral incentives since it holds constant constituency factors correlated with a minority parliamentary win. Analyzing over 1 million parliamentary questions and speeches, we find that minority MPs are more likely than white MPs to discuss issues important to ethnic minorities. Additional evidence supports that narrowly elected MPs face similar electoral incentives, and that minority MPs representing minorities face reelection penalties. Our findings suggest that minority substantive representation is driven at least in part by intrinsic motivations.",
      links: {
        webpage: "https://www.cambridge.org/core/journals/british-journal-of-political-science/article/calculation-and-conscience-motivations-for-the-substantive-representation-of-ethnic-minorities/EF97E64A97BAF7702E5C6308CAAF0CBF",
        pdf: "/assets/pdf/2026_ZBDG_BJoPS.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/ZCMRZM",
        bibtex: `@article{zonszein2026calculation,
  title={Calculation and Conscience: Motivations for the Substantive Representation of Ethnic Minorities},
  author={Zonszein, Stephanie and Bhatiya, Apurav Yash and Dinneen, William and Grossman, Guy},
  journal={British Journal of Political Science},
  year={2026}
}`
      }
    },
	{
      id: 49,
      year: 2027,
      title: "Political Science Under Pressure: Competition and Collaboration in a Growing Discipline, 2003-2023",
      authors: "Guy Grossman, William Dinneen and Carolina Torreblanca",
      journal: "Perspectives on Politics",
      status: "FirstView",
      categories: ['Knowledge Production'],
      abstract: "This study analyzes the evolution of political science (PS) scholarship using 140,000+ articles from 174 journals (2003–2023). We examine how structural changes ---shrinking job markets and increased reliance on publication metrics--- affect what gets studied and how. Growing publication pressures push younger scholars to publish more, yet the tripling of PS publication volume stems from a larger contributor base, not individual output. On a positive note, structural shifts have made PS more collaborative, with efficiency gains from team research outweighing credit diffusion. Contrary to fears of topical narrowing, our text-as-data analysis shows consistent topical diversity, though higher-ranked journals form a distinct ecosystem with unique methodological preferences. We also identify a key tradeoff: topically novel work tends to earn more citations over time but faces hurdles in prestigious journal publication. These findings enhance our understanding of how academic production systems shape the nature of intellectual progress in the discipline.",
      links: {
        webpage: "https://doi.org/10.1017/S1537592725104179",
        pdf: "/assets/pdf/2026_PoP_ms.pdf",
        appendix: "/assets/pdf/2026_PoP_appendix.pdf",
        replication: "https://doi.org/10.7910/DVN/O9SUR0",
        bibtex: `@article{grossman2026political,
  title={Political Science Under Pressure: Competition and Collaboration in a Growing Discipline, 2003-2023},
  author={Grossman, Guy and Dinneen, William and Torreblanca, Carolina},
  journal={Perspectives on Politics},
  year={2026}
}`
      }
    },
    {
      id: 53,
      year: 2026,
      title: "Can Community Policing Improve Police-Community Relations in a Low-Income Country Setting?",
      authors: "Robert A. Blair, Guy Grossman, and Anna M. Wilke",
      journal: "World Development",
      volume: "208: 107502",
      status: "",
      categories: ['Governance', 'Conflict'],
      abstract: "Community-oriented policing (COP) is one of the most widely touted mechanisms for building bridges between police forces and the communities they serve.  But evidence on the effectiveness of COP is surprisingly scant. We present results from one of the first randomized controlled trials to evaluate the impact of COP in the Global South. The COP initiative we study was locally designed and funded by the Ugandan government. Contrary to our expectations, we find no evidence that the program reduced crime, enhanced citizens’ perceptions of safety, improved their attitudes towards the police, increased crime reporting, or strengthened other norms of citizen cooperation with the police.   Nor do we find evidence that the program generated greater empathy or accountability among participating police officers themselves. We explore a variety of potential explanations for these null results, including both supply-side factors (e.g., resource constraints within the Ugandan police force) and demand-side factors (e.g., citizens’ fear of engaging with the police). We find no evidence that overcoming these obstacles would make COP more effective.  Taken together, our findings point to potential limitations of COP in low-income countries.",
      links: {
        webpage: "https://www.sciencedirect.com/science/article/pii/S0305750X26001920",
        pdf: "/assets/pdf/2026_BGW_WD.pdf",
        appendix: "https://ars.els-cdn.com/content/image/1-s2.0-S0305750X26001920-mmc1.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/DK9X4U",
        bibtex: `@article{blair2026community,
  title={Can Community Policing Improve Police-Community Relations in a Low-Income Country Setting?},
  author={Blair, Robert A. and Grossman, Guy and Wilke, Anna M.},
  journal={World Development},
  volume={208},
  pages={107502},
  year={2026}
}`
      }
    },
    {
      id: 48,
      year: 2026,
      title: "The Politics of Climate Change in the Developing World",
      authors: "Guy Grossman, Audrey Sacks and Alice Xu",
      journal: "Annual Review of Political Science",
      volume: "29: 101-126",
      status: "",
      categories: ['Climate Change'],
      abstract: "Climate change politics in the developing world remains understudied, despite the region's acute vulnerability and centrality to climate futures. This review synthesizes emerging research across three domains: public opinion and climate salience, the effects of climate exposure on political accountability, and the institutional production of climate risk. We highlight a core paradox widespread public concern often coexists with limited climate literacy—suggesting that political salience stems from lived experience with environmental disruption rather than scientific attribution.",
      links: {
        webpage: "https://www.annualreviews.org/content/journals/10.1146/annurev-polisci-032624-014810",
        pdf: "/assets/pdf/2026_ARPS_final.pdf",
        bibtex: `@article{grossman2026climate,
  title={The Politics of Climate Change in the Developing World},
  author={Grossman, Guy and Sacks, Audrey and Xu, Alice},
  journal={Annual Review of Political Science},
  year={2026},
  status={forthcoming}
}`
      }
    },
    {
      id: 51,
      year: 2026,
      title: "Informal Connections Outweigh Co-authorship Ties in Academic Impact",
      authors: "Danús Lluís, William Dinneen, Guy Grossman, Carolina Torreblanca, and Sandra González-Bailón",
      journal: "Proceedings of the National Academy of Sciences",
      volume: "123(18): e2511050123",
      status: "",
      categories: ['Knowledge Production'],
      abstract: "Research has documented the importance of teamwork in the form of co-authorship for research productivity and innovation, but we know much less about how informal collaborations relate to academic success. Informal ties allow intangible exchanges like mentoring, guidance, and feedback to flow among scholars: these interactions weave a support structure that improves ideas and encourages project growth. However, these informal exchanges are more difficult to measure because they do not leave as clear a trail as co-authorship ties. Here, we uncover this layer of informal communication around scholarly outputs by parsing the information contained in the acknowledgment sections of published articles. Our data include 130,000 articles authored by 86,000 scholars from the period 2003-2023. We analyze scholars' embeddedness in this informal structure of collaboration and reveal that (1) informal ties create a larger and denser network of support than co-authorship ties; (2) disconnection from informal networks is associated with gaps in productivity and impact; and (3) informal ties are a more relevant predictor of academic success than formal collaborations, even after matching for gender, seniority, methodology, and geographical location. Using coarsened exact matching and random forest regressions we show that informal structures of support are significantly associated with academic impact, creating gaps in who benefits from those connections.",
      links: {
        webpage: "https://www.pnas.org/doi/10.1073/pnas.2511050123",
        pdf: "/assets/pdf/2026_PNAS.pdf",
        appendix: "/assets/pdf/2026_PNAS_appendix.pdf",
        replication: "https://github.com/lluisdanus/informal-connections/",
        scholar: "",
        bibtex: `@article{danus2026informal,
  title={Informal Connections Outweigh Co-authorship Ties in Academic Impact},
  author={Dan{\'u}s, Llu{\'i}s and Dinneen, William and Grossman, Guy and Torreblanca, Carolina and Gonz{\'a}lez-Bail{\'o}n, Sandra},
  journal={Proceedings of the National Academy of Sciences},
  volume={123},
  number={18},
  pages={e2511050123},
  year={2026}
}`
      }
    },
    {
      id: 50,
      year: 2026,
      title: "Expression at the Edge: Free Speech Boundaries Amidst the Gaza Crisis",
      authors: "Guy Grossman, Yphtach Lelkes, Ran Abramitzky, Tamar Mitts, and Hani Mansour",
      journal: "Science Advances",
      volume: "12(16): eaea5427",
      status: "",
      categories: ['Conflict', 'Governance'],
      abstract: "This study examines how college students navigate the tension between free speech and harm prevention, highlighted by recent campus protests around the war in Gaza. Using online survey experiments with 3,065 college students nationwide, we find that the severity of speech and the target's identity strongly influence support for disciplinary actions in response to objectionable speech. Students generally oppose punishing objectionable speech unless it is deemed highly harmful. Hateful rhetoric targeting minority groups, such as Black, Jewish, Muslim, and transgender individuals, elicits stronger punitive responses than identical statements directed at White students. While students, on average, afford greater protections to minority groups, there is notable variation. Exploratory analysis reveals that students' responses are shaped by normative principles: about two-thirds believe minority groups should receive greater protection from harmful speech, while one-third advocate universal, equal treatment regardless of the target's identity. These principles predict responses to speech scenarios, beyond ideology, stance on the Israeli-Palestinian conflict, and other personal characteristics. However, commitment to these principles weakens when individuals have a strong stance on the topic. These findings shed light on how college students balance competing principles of fairness and harm prevention in polarized contexts, offering insights into contemporary campus debates about free speech and inclusion.",
      links: {
        webpage: "https://www.science.org/doi/10.1126/sciadv.aea5427",
        pdf: "/assets/pdf/Abramitzky_SA_2026.pdf",
        appendix: "/assets/pdf/Abramitzky_SA_appendix.pdf",
        replication: "https://osf.io/85hfq/?view_only=c0ed52334dee4f8895c35fa7e53cb5d6",
        bibtex: `@article{abramitzky2026expression,
  title={Expression at the Edge: Free Speech Boundaries Amidst the Gaza Crisis},
  author={Abramitzky, Ran and Grossman, Guy and Lelkes, Yphtach and Mansour, Hani and Mitts, Tamar},
  journal={Science Advances},
  volume={12},
  number={16},
  pages={eaea5427},
  year={2026}
}`
      }
    },
    {
      id: 47,
      year: 2025,
      title: "Ethical Oversight in Impact Evaluations: External Advisory Committees to Assess Programming Risks",
      authors: "Darin Christensen, Allison N. Grossman, Guy Grossman, Jon Kurtz, Jeremy Weinstein, and Jessica Wolff",
      journal: "Proceedings of the National Academy of Sciences",
      volume: "122(47): e2509773122",
      categories: ['Migration'],
      abstract: "Social scientists not only conduct impact evaluations but also participate in the design and implementation of the programs being evaluated. While Institutional Review Boards (IRBs) oversee research activities, they do not assess risks posed by the interventions themselves. We propose establishing External Advisory Committees (EACs) to provide independent, expert oversight of programming risks. EACs complement IRBs by focusing on potential harms to participants and communities, offering dynamic risk assessments, and advising on program adaptations or termination. By providing impartial expertise, EACs help address potential conflicts of interest that may arise when researchers and implementers are invested in a program’s continuation. We illustrate the value of EACs through our experience implementing a cross-border labor migration program in Niger. Our EAC provided crucial guidance on scaling up the intervention after a pilot study and adapting the program following an unexpected military coup. While EACs introduce additional costs and may limit researcher autonomy, they generate accountability and are particularly valuable for novel and politically sensitive interventions in fragile environments.",
      links: {
        pdf: "https://www.pnas.org/doi/epdf/10.1073/pnas.2509773122",
        webpage: "https://www.pnas.org/doi/10.1073/pnas.2509773122",
        appendix: "https://www.pnas.org/doi/suppl/10.1073/pnas.2509773122/suppl_file/pnas.2509773122.sapp.pdf",
        bibtex: `@article{grossman2025ethical,
  title={Ethical Oversight in Impact Evaluations: External Advisory Committees to Assess Programming Risks},
  author={Grossman, Guy and Christensen, Darin and Grossman, Allison N. and Kurtz, Jon and Weinstein, Jeremy and Wolff, Jessica},
  journal={Proceedings of the National Academy of Sciences},
  volume={122},
  number={47},
  pages={e2509773122},
  year={2025}
}`
      }
    },
    {
      id: 46,
      year: 2025,
      title: "Do More Disaggregated Electoral Results Deter Aggregation Fraud?",
      authors: "Miguel Rueda, Guy Grossman and Shuning Ge",
      journal: "British Journal of Political Science",
      volume: "55 (e140): 1-11",
      categories: ['Governance'],
      abstract: "The level of aggregation at which electoral results are published can impact election integrity. Publishing results at a more granular level – such as at the level of the polling station – enables civil society watchdogs to independently verify vote totals, helping to deter aggregation fraud. While this logic undergirds the recommendations of the international organizations monitoring elections to publish more granular electoral results, to date there have not been systematic assessments of how variation in aggregation is linked to electoral miscounting. We address this gap by assembling a novel dataset on the granularity of electoral results in 123 low- and middle-income countries since 2000. Our findings revealed a strong negative relationship between reporting granularity and indicators of vote count irregularities. Importantly, we found no evidence that greater transparency leads to substitution into other forms of electoral manipulation, such as violence or clientelism, as measured by expert-based indicators.",
      links: {
        pdf: "/assets/pdf/2025_do_more_disaggregated_electoral_results_deter_aggregation_fraud.pdf",
        webpage: "https://www.cambridge.org/core/journals/british-journal-of-political-science/article/do-more-disaggregated-electoral-results-deter-aggregation-fraud/08AFBE74047115114DBA17E841DEFDDE",
        appendix: "/assets/pdf/2025_deter_aggregation_S0007123425100665sup001.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/GBR02C",
        bibtex: `@article{Rueda_Grossman_Ge_2025, 
title={Do More Disaggregated Electoral Results Deter Aggregation Fraud?}, 
volume={55}, 
DOI={10.1017/S0007123425100665}, 
journal={British Journal of Political Science}, 
author={Rueda, Miguel R. and Grossman, Guy and Ge, Shuning},
year={2025}, 
pages={e140}
}`
      }
    },
    {
    id: 45,
    year: 2025,
    title: "Voted In, Standing Out: Public Response to Immigrants’ Political Accession",
    authors: "Stephanie Zonszein and Guy Grossman",
    journal: "American Journal of Political Science",
    volume: "69 (2): 718-733",
    status: "",
    award: "Best Article — APSA European Politics & Society",
    categories: ['Migration', 'Conflict'],
    abstract: "How do dominant-group natives react to immigrants' political integration? We argue that ethnic minority immigrants winning political office makes natives feel threatened, triggering animosity. We test this dynamic across the 2010–2019 UK general elections, using hate crime police records, public opinion data, and text data from over 500,000 regional and local newspaper articles. While past work has not established a causal relationship between minorities' political power gains and dominant-group animosity, we identify natives' hostile reactions with a regression discontinuity design that leverages close election results between immigrant-origin ethnic minority and dominant-group candidates. We find that minority victories increase hate crimes by 67%, exclusionary attitudes by 66%, and negative media coverage of immigrant groups by 110%. Consistent with power threat and social identity theories, these findings demonstrate a strong and widespread negative reaction—encompassing a violence-prone fringe and the mass public—against ethnic minority immigrants' integration into majority settings.",
    links: {
      pdf: "/assets/pdf/Voted-in-standing-out-Public-response-to-immigrants-political-accession.pdf",
      webpage: "https://doi.org/10.1111/ajps.12877",
      appendix: "/assets/pdf/ajps12877-sup-0001-suppmat.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/IJ2DW4",
      bibtex: `@article{grossman2025votedin,
  title={Voted In, Standing Out},
  author={Zonszein, Stephanie and Grossman, Guy},
  journal={American Journal of Political Science},
  volume={69},
  number={2},
  pages={718-733},
  year={2025},
  status={published}
}`
    }
  },
  {
    id: 43,
    year: 2024,
    title: "The Effect of Sustained Transparency on Electoral Accountability",
    authors: "Guy Grossman, Kristin Michelitch and Carlo Prato",
    journal: "American Journal of Political Science",
    volume : " 68(3): 1022-1040",
    status: "",
    categories: ["Governance"],
    abstract: "Transparency is expected to strengthen electoral accountability. Yet, initiatives disseminating politician performance information directly prior to elections have reported disappointing results. We argue that to be effective transparency needs to be sustained: the dissemination of politician performance information needs to occur early, regularly, and predictably throughout the term. Using a formal model of electoral accountability under non-programmatic and uneven party competition, we study how sustained transparency impacts a string of decisions by various actors in advance of elections: incumbents' running choices, party nomination strategies, and potential challengers' entry decisions. We show how these effects shape the candidate slate and ultimately electoral outcomes, conditional on incumbent performance and the incumbent party's relative strength. We test our theory using a field experiment involving 354 subnational constituencies in Uganda, and find robust support to the idea that sustained transparency can improve electoral accountability even in weakly institutionalized electoral settings.",
    links: {
      pdf: "/assets/pdf/2023_AJPS_the_effect_of_sustained_transparency.pdf",
      webpage: "https://onlinelibrary.wiley.com/doi/10.1111/ajps.12787",
      appendix :"/assets/pdf/2023_AJPS_the_effect_of_sustained_transparency_appendix.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/2E4MOZ",
      bibtex: `@article{grossman2024transparency,
  title={The Effect of Sustained Transparency on Electoral Accountability},
  author={Michelitch, Kristin and Prato, Carlo and Grossman, Guy},
  journal={American Journal of Political Science},
  volume ={68},
  number={3},
  pages={1022-1040},
  year={2024},
  status={published}
}`
    }
  },
    {
      id: 44,
      year: 2024,
      title: "Turnout Turnaround: Ethnic Minority Victories Mobilize White Voters.",
      authors: "Guy Grossman and Stephanie Zonszein",
      journal: "American Political Science Review",
      status: "",
      volume: "118",
      issue: "3",
      pages: "1556–1562",
      categories: ["Governance", "Migration"],
      abstract: "In Western democracies, like the United States, the United Kingdom, and Germany, the number of ethnic minority representatives has been steadily increasing. How is this trend shaping electoral behavior? Past work has focused on the effects of minority representation on ethnic minorities’ political engagement, with less attention to the electoral behavior of majority-group members. We argue that increased minorities’ representation can be experienced as a threat to a historically white-dominant political context. This, in turn, politically activates white constituents. Using data from four U.K. general elections and a regression discontinuity design, we find that the next election’s turnout in constituencies narrowly won by an ethnic minority candidate is 4.3 percentage points larger than in constituencies narrowly won by a white candidate. Consistent with our argument, this turnout difference is driven by majority-white constituencies. Our findings have implications for intergroup relations and party politics and help explain recent political dynamics.",
      links: {
        webpage: "https://doi.org/10.1017/S000305542300103X",
        pdf: "/assets/pdf/turnout-turnaround-ethnic-minority-victories-mobilize-white-voters.pdf",
        appendix: ["/assets/pdf/PSR2300103_Supplementary_Materials.pdf"],
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/UKVOPE",
        brief: "https://www.acume.org/r/when-minorities-win-elections-how-dominant-group-voters-respond-to-ethnic-minority-political-victories/",
        bibtex: `@article{grossman2024turnoutturnaround,
  title={Turnout Turnaround: Ethnic Minority Victories Mobilize White Voters},
  author={Grossman, Guy and Zonszein, Stephanie},
  journal={American Political Science Review},
  year={2024},
  volume={118},
  number={3},
  pages={1556--1562}
}`
      }
    },
{
    id: 42,
    year: 2023,
    title: "Oil Discoveries and Political Windfalls: Evidence on Presidential Support in Uganda",
    authors: "Laura Paler, Jeremy Springman, Jan Pierskalla, Guy Grossman and Jan Pierskalla",
    journal: "Political Science Research and Methods",
    volume : "11(4): 903-912",
    status: "",
    categories: ["Governance"],
    abstract: "Oil discoveries, paired with delays in production, have created a new phenomenon: sustained post-discovery, pre-production periods. While research on the resource curse has debated the effects of oil on governance and conflict, less is known about the political effects of oil discoveries absent production. Using comprehensive electoral data from Uganda and a difference-in-difference design with heterogeneous effects, we show that oil discoveries increased electoral support for the incumbent chief executive in localities proximate to discoveries, even prior to production. Moreover, the biggest effects occurred in localities that were historically most electorally competitive. Overall, we show that the political effects of oil discoveries vary subnationally depending on local political context and prior to production, with important implications for understanding the roots of the political and conflict curses. ",
    links: {
      pdf: "/assets/pdf/2023_PSRM_Oil_discoveries.pdf",
      webpage : "https://www.cambridge.org/core/journals/political-science-research-and-methods/article/oil-discoveries-and-political-windfalls-evidence-on-presidential-support-in-uganda/815B8BF178DA7BEF7CA186C3AC19A265",
      appendix : "/assets/pdf/2023_PSRM_Oil_discoveries.pdf",
      replication :"https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/LGNJ10",
      bibtex: `@article{grossman2023oil,
  title={Oil Discoveries and Political Windfalls},
  author={Paler, Laura and Springman, Jeremy and Pierskalla, Jan and Grossman, Guy},
  journal={Political Science Research and Methods},
  year={2023},
  volume={11},
  number={4},
  pages={903-912},
  status={published}
}`
    }
  },

  {
    id: 41,
    year: 2023,
    title: "Can Low-Cost, Scalable Online Interventions Increase Youth Informed Political Participation in Electoral Authoritarian Contexts?",
    authors: "Romain Ferrali, Guy Grossman and Horacio Larreguy",
    journal: "Science Advances",
    volume: " 9(26): eadf1222",
    status: "",
    categories: ["Governance"],
    abstract: "Young citizens in many democracies, and more so in electoral autocracies, turn out to vote at relatively low rates. Low youth participation arguably contributes to political parties' tendency to de-prioritize the youth's policy preferences. We analyze the effect of three low-cost, scalable, theoretically-grounded, online interventions designed to encourage young Moroccans to turn out and cast an informed vote ahead of the 2021 parliamentary elections. Those interventions aimed at (1) lowering the cost of participation by providing information about the voting registration process, (2) increasing the expected benefit of voting by providing information about the stakes of the election, and about (3) the distance between respondents’ policy preferences and political parties' policy platforms. We find that while all three interventions failed to increase youth turnout on average, the two treatments designed to increase expected benefits increased turnout intentions for likely 'compliers' those who, prior to treatment assignment, were unsure about whether to vote. Moreover, providing information about parties' policy platforms durably increased their support for the party that best represented their preferences, ultimately leading to better-informed voting. Consistent with probabilistic voting models with voting costs, the effect of the party-platforms treatment is concentrated among those who rated the party that our treatment deemed most congruent from a policy perspective as one of their two favorite parties. Contributing to information processing theories, we also find that party updating followed a form of motivated reasoning even in a context with weak party institutionalization.",
    links: {
      pdf: "/assets/pdf/2023_SciAdv_Lowcost_online_interventions.pdf",
      webpage: "https://www.science.org/doi/10.1126/sciadv.adf1222",
      appendix:"https://guygrossman.com/assets/pdf/41_SA-Supplementary-information.pdf",
      replication:"https://osf.io/m5rwn/",
      bibtex: `@article{grossman2023online,
  title={Low-Cost Online Interventions and Youth Participation},
  author={Ferrali, Romain and Larreguy, Horacio and Grossman, Guy},
  journal={Science Advances},
  volume={9},
  number={26},
  pages={eadf1222},
  year={2023},
  status={published}
}`
    }
  },
  {
    id: 40,
    year: 2023,
    title: "Locked Down, Lashing Out: COVID-19 Effects on Asian Hate Crimes in Italy",
    authors: "Gemma Dipoppa, Guy Grossman and Stephanie Zonszein",
    journal: "Journal of Politics",
    volume: "85(2): pp.389-404",
    status: "",
    categories: ["Conflict", "Migration"],
    abstract: "Covid-19 caused a significant health and economic crisis, a condition identified as conducive to stigmatization and hateful behavior against minority groups. It is however unclear whether the threat of infection triggers violence in addition to stigmatization, and whether a violent reaction can happen at the onset of an unexpected economic shock before social hierarchies can be disrupted. Using a novel database of hate crimes across Italy, we show that (i) hate crimes against Asians increased substantially at the pandemic onset, and that (ii) the increase was concentrated in cities with higher expected unemployment, but not higher mortality. We then examine individual, local and national mobilization as mechanisms. We find that (iii) a xenophobic national discourse and local far-right institutions motivate hate crimes, while we find no support for the role of individual prejudice. Our study identifies new conditions triggering hateful behavior, advancing our understanding of factors hindering migrant integration. ",
    links: {
      pdf: "/assets/pdf/2023_JoP_Migration_locked_down_lashing_out.pdf",
      webpage: "https://www.journals.uchicago.edu/doi/abs/10.1086/722346",
      appendix:"/assets/pdf/2023_JoP_Migration_locked_down_lashing_out_appendix.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/0DCWT7",
      bibtex: `@article{grossman2023covid,
  title={Locked Down, Lashing Out},
  author={Dipoppa, Gemma and Zonszein, Stephanie and Grossman, Guy},
  journal={Journal of Politics},
  volume={85},
  number={2},
  pages={389-404},
  year={2023},
  status={published}
}`
    }
  },

  {
    id: 39,
    year: 2023,
    title: "Inclusive Refugee-Hosting in Uganda Improves Local Development and Prevents Public Backlash",
    authors: "Yang-Yang Zhou, Guy Grossman and Shuning Ge",
    journal: "World Development",
    volume: "166203",
    status: "",
    categories: ["Migration"],
    abstract: "Large arrivals of refugees raise concerns about potential tensions with host communities, particularly if refugees are viewed as an out-group competing for limited material resources and crowding out public services. To address these concerns, calls have increased to allocate humanitarian aid in ways that also benefit host communities. This study tests whether the increased presence of refugees, when coupled with humanitarian aid, improves public service delivery for host communities and dampens potential social conflict. We study this question in Uganda, one of the largest and most inclusive refugee-hosting countries. The data combines geospatial information on refugee settlements with original longitudinal data on primary and secondary schools, road density, health clinics, and health utilization. We report two key findings. First, even after the 2014 arrival of over 1 million South Sudanese refugees, host communities with greater refugee presence experienced substantial improvements in local development. Second, using public opinion data, we find no evidence that refugee presence has been associated with more negative (or positive) attitudes towards migrants or migration policy.",
    links: {
      pdf: "/assets/pdf/2023_WD_Inclusive_refugee_hosting.pdf",
      webpage: "https://doi.org/10.1016/j.worlddev.2023.106203",
      appendix: "/assets/pdf/2022_JoP_PE_how_the_ultrarich_appendix.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/TXSZDC",
      bibtex: `@article{ZHOU2023106203,
title = {Inclusive refugee-hosting can improve local development and prevent public backlash},
journal = {World Development},
author = {Yang-Yang Zhou and Guy Grossman and Shuning Ge},
volume = {166},
pages = {106203},
year = {2023},
status={published}
}`
    }
  },

 {
    id: 38,
    year: 2022,
    title: "How the Ultra-Rich Use Media Ownership as a Political Investment.",
    authors: "Guy Grossman, Yotam Margalit and Tamar Mitts",
    journal: "Journal of Politics",
    status: "",
    volume: "84(4) 1913-1931",
    categories: ["Israel Politics", "Governance"],
    abstract: "Can the ultrarich shape electoral results by controlling media outlets that openly propagate their political interests? Whether consumers discount slanted media coverage is a question gaining urgency as a growing number of billionaires mix ownership of major media outlets with business interests and political agendas. We study this question in the context of Israel, where billionaire Sheldon Adelson launched in 2007 Israel Hayom, a right-leaning newspaper. Handed out for free, it soon became the most widely read newspaper nationally. Using local media exposure data since the launch, our analysis indicates that the newspaper exerted significant electoral influence, primarily benefiting Netanyahu and his Likud party. This shift helped bring about a sea change in the right’s dominance of national politics. The findings highlight the immense impact the ultrarich can exert in shaping politics through media ownership.",
    links: {
      webpage: "https://www.journals.uchicago.edu/doi/10.1086/719415",
      pdf: "/assets/pdf/2022_JoP_PE_how_the_ultrarich.pdf",
      appendix: "/assets/pdf/2022_JoP_PE_how_the_ultrarich_appendix.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/LJMNV9&faces-redirect=true",
      bibtex: `@article{grossman2022ultrarich,
  title={How the Ultra-Rich Use Media Ownership as a Political Investment},
  author={Grossman, Guy and Margalit, Yotam and Mitts, Tamar},
  journal={Journal of Politics},
  year={2022},
  volume={84},
  number={4},
  pages={1913-1931},
  status={published}
}`
    }
  },

  {
    id: 37,
    year: 2022,
    title: "Government Responsiveness in Developing Countries.",
    authors: "Guy Grossman and Tara Slough",
    journal: "Annual Review of Political Science",
    status: "",
    volume: "25:131-153",
    categories: ["Governance"],
    abstract: "When and how do governments deliver public goods and services in response to citizen preferences? We review the current literature on government responsiveness, with a focus on public goods and service delivery in developing countries. We identify three types of actors that are commonly present in these accounts: politicians, bureaucrats, and citizens. Much of this literature examines interactions between dyads of these actors. The study of electoral accountability and constituency services emphasizes relationships between citizens (or voters) and politicians. Studies of bureaucratic incentives and political oversight of bureaucrats emphasize interactions between politicians and bureaucrats. Finally, studies of bureaucratic embeddedness and citizen oversight of bureaucrats elaborate the interactions between bureaucrats and citizens. We argue that an emerging literature that considers interactions between all three types of actors provides rich theoretical and empirical terrain for developing our understanding of responsiveness and accountability in low- and middle-income countries and beyond.",
    links: {
      webpage: "https://www.annualreviews.org/doi/abs/10.1146/annurev-polisci-051120-112501",
      pdf: "/assets/pdf/2022_ARPS_PE_government_responsiveness.pdf",
      bibtex: `@article{grossman2022responsiveness,
  title={Government Responsiveness in Developing Countries},
  author={Grossman, Guy and Slough, Tara},
  journal={Annual Review of Political Science},
  year={2022},
  volume={25},
  pages={131-153},
  status={published}
}`
    }
  },
 {
    id: 36,
    year: 2022,
    title: "Who Registers? Village Networks, Household Dynamics, and Voter Registration in Rural Uganda.",
    authors: "Romain Ferrali, Guy Grossman, Melina R. Platas, and Jonathan Rodden",
    journal: "Comparative Political Studies",
    status: "",
    volume: "55(6)-899-932",
    categories: ["Governance"],
    abstract: "Who registers to vote? Although extensive research has examined the question of who votes, our understanding of the determinants of political participation will be limited until we know who is missing from the voter register. Studying voter registration in lower-income settings is particularly challenging due to data constraints. We link the official voter register with a complete social network census of 16 villages to analyze the correlates of voter registration in rural Uganda, examining the role of individual-level attributes and social ties. We find evidence that social ties are important for explaining registration status within and across households. Village leaders—and through them, household heads—play an important role in explaining the registration status of others in the village, suggesting a diffuse process of social influence. Socioeconomic factors such as income and education do not explain registration in this setting. Together these findings suggest an alternate theory of participation is required.",
    links: {
      webpage: "https://journals.sagepub.com/doi/abs/10.1177/00104140211036048",
      pdf: "/assets/pdf/2022_CPS_PE_who_registers.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/YEFRPC",
      bibtex: `@article{doi:10.1177/00104140211036048,
  title={Who Registers? Village Networks, Household Dynamics, and Voter Registration in Rural Uganda},
  author={Romain Ferrali and Guy Grossman and Melina R. Platas and Jonathan Rodden},
  journal={Comparative Political Studies},
  year={2022},
  volume={55},
  number={6},
  pages={899--932},
  status={published}
}`
    }
  },
  {
    id: 35,
    year: 2022,
    title: "Liberal Displacement Policies Attract Forced Migrants in the Global South.",
    authors: "Christopher W. Blair, Guy Grossman and Jeremy M. Weinstein",
    journal: "American Political Science Review",
    status: "",
    volume: "116(1):351-358",
    categories: ["Migration"],
    abstract: "Most forced migrants around the world are displaced within the Global South. We study whether and how de jure policies on forced displacement affect where forced migrants flee in the developing world. Recent evidence from the Global North suggests migrants gravitate toward liberal policy environments. However, existing analyses expect de jure policies to have little effect in the developing world, given strong presumptions that policy enforcement is poor and policy knowledge is low. Using original data on de jure displacement policies for 92 developing countries and interviews with 126 refugees and policy makers, we document a robust association between liberal de jure policies and forced migrant flows. Gravitation toward liberal environments is conditional on factors that facilitate the diffusion of policy knowledge, such as transnational ethnic kin. Policies for free movement, services, and livelihoods are especially attractive. Utility-maximizing models of migrant decision making must take de jure policy provisions into account.",
    links: {
      webpage: "https://www.cambridge.org/core/journals/american-political-science-review/article/abs/liberal-displacement-policies-attract-forced-migrants-in-the-global-south/F6872E76FBB27F61B96B90193BDE9A1D",
      pdf: "/assets/pdf/2022_JoP_Migration_liberal_displacement_policies.pdf",
      appendix: "/assets/pdf/2022_JoP_Migration_liberal_displacement_policies_appendix.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/AYBXMJ",
      bibtex: `@article{grossman2022liberaldisplacement,
  title={Liberal Displacement Policies Attract Forced Migrants in the Global South},
  author={Grossman, Guy and Blair, Christopher W. and Weinstein, Jeremy M.},
  journal={American Political Science Review},
  year={2022},
  volume={116},
  number={1},
  pages={351-358},
  status={published}
}`
    }
  },
{
    id: 34,
    year: 2022,
    title: "The Majoritarian Threat to Liberal Democracy.",
    authors: "Guy Grossman, Dorothy Kronick, Matthew Levendusky, and Marc Meredith",
    journal: "Journal of Experimental Political Science",
    status: "",
    volume: "9(1) 36-45",
    categories: ["Governance"],
    abstract: "Incumbents often seek to wield power in ways that are formally legal but informally proscribed. Why do voters endorse these power grabs? Prior literature focuses on polarization. We propose instead that many voters are majoritarian, in that they view popularly elected leaders’ actions as inherently democratic – even when those actions undermine liberal democracy. We find support for this claim in two original survey experiments, arguing that majoritarians’ desire to give wide latitude to elected officials is an important but understudied threat to liberal democracy in the United States.",
    links: {
      webpage: "https://www.cambridge.org/core/journals/journal-of-experimental-political-science/article/majoritarian-threat-to-liberal-democracy/67AF389D753F254BDAA72CC761533A85",
      pdf: "/assets/pdf/2022_JEPS_Democratic_the_majoritarian_threat.pdf",
      appendix: "/assets/pdf/2022_JEPS_Democratic_the_majoritarian_threat_appendix.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/X4ECFT",
      bibtex: `@article{grossman2022majoritarian,
  title={The Majoritarian Threat to Liberal Democracy},
  author={Grossman, Guy and Kronick, Dorothy and Levendusky, Matthew and Meredith, Marc},
  journal={Journal of Experimental Political Science},
  year={2022},
  volume={9},
  number={1},
  pages={36-45},
  status={published}
}`
    }
  },
  {
    id: 33,
    year: 2022,
    title: "Forced Displacement and Asylum Policy in the Developing World.",
    authors: "Christopher W. Blair, Guy Grossman and Jeremy M. Weinstein",
    journal: "International Organization",
    status: "",
    volume: "76(2) 337-378",
    categories: ["Migration"],
    abstract: "Little theoretical or empirical work examines migration policy in the developing world. We develop and test a theory that distinguishes the drivers of policy reform and factors influencing the direction of reform. We introduce an original data set of de jure asylum and refugee policies covering more than ninety developing countries that are presently excluded from existing indices of migration policy. Examining descriptive trends in the data, we find that unlike in the global North, forced displacement policies in the global South have become more liberal over time. Empirically, we test the determinants of asylum policymaking, bolstering our quantitative results with qualitative evidence from interviews in Uganda. A number of key findings emerge. Intense, proximate civil wars are the primary impetus for asylum policy change in the global South. Liberalizing changes are made by regimes led by political elites whose ethnic kin confront discrimination or violence in neighboring countries. There is no generalizable evidence that developing countries liberalize asylum policy in exchange for economic assistance from Western actors. Distinct frameworks are needed to understand migration policymaking in developing versus developed countries.",
    links: {
      webpage: "https://www.cambridge.org/core/journals/international-organization/article/abs/forced-displacement-and-asylum-policy-in-the-developing-world/B89E49C17B0C96E9B9F5D234F190E77D",
      pdf: "/assets/pdf/2021_JoP_Migration_forced_displacement_and_asylum_policy.pdf",
      appendix: "/assets/pdf/2021_JoP_Migration_forced_displacement_and_asylum_policy_appendix.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/OB6FHX",
      bibtex: `@article{grossman2022asylumpolicy,
  title={Forced Displacement and Asylum Policy in the Developing World},
  author={Christopher W. Blair, Guy Grossman and Jeremy M. Weinstein},
  journal={International Organization},
  year={2022},
  volume={76},
  number={2},
  pages={337-378},
  status={published}
}`
    }
  },

{
    id: 32,
    year: 2022,
    title: "Public Trust, Policing, and the COVID-19 Pandemic: Evidence from an Electoral Authoritarian Regime.",
    authors: "Robert A. Blair, Travis Curtice, David Dow and Guy Grossman",
    journal: "Social Science and Medicine",
    status: "",
    volume: "305 115045",
    categories: ["Governance"],
    abstract: "We examine how trust shapes compliance with public health restrictions during the COVID- 19 pandemic in Uganda. We use an endorsement experiment embedded in a mobile phone survey to show that messages from government officials generate more support for public health restrictions than messages from religious authorities, traditional leaders, or international NGOs. We further show that compliance with these restrictions is strongly positively correlated with trust in government, but only weakly correlated with trust in local authorities or other citizens. We use measures of trust from both before and during the pandemic to rule out the possibility that trust is a function of the pandemic itself. The relationship between trust and compliance is especially strong for the Ministry of Health and—more surprisingly—the police. We conclude that trust is crucial for encouraging compliance but note that it may be difficult to sustain, particularly in settings where governments and police forces have reputations for repression.",
    links: {
      webpage: "https://www.sciencedirect.com/science/article/pii/S0277953622003513?via%3Dihub",
      pdf: "/assets/pdf/2022_SSM_Public_trust_policing.pdf",
      appendix: "/assets/pdf/2022_SSM_Public_trust_policing_appendix.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/BCG2XH",
      bibtex: `@article{BLAIR2022115045,
  title={Public Trust, Policing, and the COVID-19 Pandemic: Evidence from an Electoral Authoritarian Regime},
  author={Robert A. Blair and Travis Curtice and David Dow and Guy Grossman},
  journal={Social Science and Medicine},
  year={2022},
  volume={305},
  pages={115045},
  status={published}
}`
    }
  },
{
    id: 31,
    year: 2021,
    title: "Viral Voting: Social Networks and Political Participation.",
    authors: "Nicholas Eubank, Guy Grossman, Melina R. Platas and Jonathan Rodden",
    journal: "Quarterly Journal of Political Science",
    status: "",
    volume: "16(3) 265-284",
    award: "Political Ties Best Article — APSA Political Networks",
    categories: ["Governance"],
    abstract: "Social context theory suggests that an important driver of political participation is the behavior of family, friends, co-workers and neighbors. How do social ties between individuals shape equilibrium behavior in larger populations? Despite theoretical inroads into this question, direct empirical tests remain scarce due to data limitations. We fill this gap using full social network data from 15 villages in rural Uganda, where village-level turnout is the outcome of interest. We find that levels of participation predicted by structural features of village networks are strongly associated with actual village-level turnout in low-salience local elections, and weakly associated in high-salience presidential elections. We also find that these features predict other forms of political participation, including attending village meetings and contributing to village projects. In addition to demonstrating that networks help explain political participation, we provide evidence that the mechanism of influence is that proposed by social context theory rather than alternative mechanisms like the presence of central brokers or the ability of networks to diffuse information.",
    links: {
      webpage: "https://www.nowpublishers.com/article/Details/QJPS-19092",
      pdf: "/assets/pdf/2021_QJPS_PE_viral_voting.pdf",
      replication: "https://github.com/nickeubank/EGPR_SocialNetworksAndPoliticalParticipation",
      bibtex: `@article{grossman2021viralvoting,
  title={Viral Voting: Social Networks and Political Participation},
  author={Nicholas Eubank, Guy Grossman, Melina R. Platas and Jonathan Rodden},
  journal={Quarterly Journal of Political Science},
  year={2021},
  volume={16},
  number={3},
  pages={265-284},
  status={published}
}`
    }
  },
 {
    id: 30,
    year: 2021,
    title: "The Americas: When Do Voters Support Power Grabs?",
    authors: "Michael Albertus and Guy Grossman",
    journal: "Journal of Democracy",
    status: "",
    volume: "32(2) 116-131",
    categories: ["Governance"],
    abstract: "This article examines the nature of democratic fragilities in the Americas through survey experiments in Argentina, Brazil, Mexico, and the United States. Encouragingly, strong majorities of citizens recognize violations of democratic principles, laws, and norms. Moreover, how incumbents justify antidemocratic actions has little impact on how citizens view them. Yet there are minorities, ranging from 10 to 35 percent of the population, who support efforts to erode democracy. And partisanship matters: Many individuals are seemingly 'conditional democrats' who support antidemocratic actions if they voted for the incumbent. People are also reluctant to support impeachment for democratic violations, which creates an opening that would-be authoritarians can exploit.",
    links: {
      webpage: "https://muse.jhu.edu/article/787840",
      pdf: "/assets/pdf/2021_JoD_Democratic_the_americas.pdf",
      appendix: "/assets/pdf/2021_JoD_Democratic_the_americas_appendix.pdf",
      bibtex: `@article{grossman2021powergrabs,
  title={The Americas: When Do Voters Support Power Grabs?},
  author={Albertus, Michael and Grossman, Guy},
  journal={Journal of Democracy},
  year={2021},
  volume={32},
  number={2},
  pages={116--131},
  status={published}
}`
    }
  },

 {
    id: 29,
    year: 2021,
    title: "Community policing does not build citizen trust in police or reduce crime in the Global South.",
    authors: "Graeme Blair, Jeremy M. Weinstein, Forini Christia, Eric Arias, Guy Grossman et al.",
    journal: "Science",
    status: "",
    volume: "374(6571) 1046-1047",
    award: "Luebbert Best Article (Hon. Mention) — APSA Comparative Politics",
    categories: ["Conflict", "Governance"],
    abstract: "More than one-fourth of the world’s population lives in conditions of insecurity because of high levels of crime and violence, especially in the Global South. Although the police are central to reducing crime and violence, they are also often perpetrators of unjust harm against citizens. We investigated the effects of community policing, a set of practices designed to build trust between citizens and police, increase the co-production of public safety, and reduce crime. Community policing is meant to improve outcomes by increasing engagement between citizens and police through increased foot patrols, community meetings, and the adoption of problem-oriented policing strategies that address concerns raised by citizens. When cooperation leads to effective police responses, this approach reinforces citizen trust and facilitates further cooperation, creating a virtuous cycle. Community policing has been implemented around the world on every continent. However, although there is evidence for its positive effects in rich countries, there is no systematic evidence about whether community policing effectively generates trust and reduces crime in the Global South",
    links: {
      webpage: "https://www.science.org/doi/10.1126/science.abd3446",
      pdf: "/assets/pdf/2021_Science_Conflict_community_policing.pdf",
      appendix: "/assets/pdf/2021_Science_Conflict_community_policing_appendix.pdf",
      replication: "https://osf.io/2juyz/",
      bibtex: `@article{doi:10.1126/science.abd3446,
  title={Community policing does not build citizen trust in police or reduce crime in the Global South},
  author={Graeme Blair  and Jeremy M. Weinstein  and Fotini Christia  and Eric Arias  and Emile Badran  and Robert A. Blair  and Ali Cheema  and Ahsan Farooqui  and Thiemo Fetzer  and Guy Grossman  and Dotan Haim  and Zulfiqar Hameed  and Rebecca Hanson  and Ali Hasanain  and Dorothy Kronick  and Benjamin S. Morse  and Robert Muggah  and Fatiq Nadeem  and Lily L. Tsai  and Matthew Nanes  and Tara Slough  and Nico Ravanilla  and Jacob N. Shapiro  and Barbara Silva  and Pedro C. L. Souza  and Anna M. Wilke },
  journal={Science},
  year={2021},
  volume={374},
  number={6571},
  pages={1046--1047},
  status={published}
}`
    }
  },
   {
    id: 28,
    year: 2020,
    title: "Information Technology and Political Engagement: Mixed Evidence from Uganda.",
    authors: "Guy Grossman Macartan Humphreys and Gabriella Sacramone-Lutz",
    journal: "Journal of Politics",
    status: "",
    volume: "82(4) 1321-1336 ",
    award: "Best Article — APSA Information Technology & Politics",
    categories: ["Governance"],
    abstract: "This study integrates three related field experiments to learn about how information communications technology (ICT) innovations can affect who communicates with politicians. We implemented a nationwide experiment in Uganda following a smaller-scale framed field experiment that suggested that ICTs can lead to significant “flattening”: marginalized populations used short message service (SMS) based communication at relatively higher rates compared to existing political communication channels. We find no evidence for these effects in the national experiment. Instead, participation rates are extremely low, and marginalized populations engage at especially low rates. We examine possible reasons for these differences between the more controlled and the scaled-up experiments. The evidence suggests that even when citizens have issues they want to raise, technological fixes to communication deficits can be easily undercut by structural weaknesses in political systems.",
    links: {
      webpage: "https://www.journals.uchicago.edu/doi/10.1086/708339",
      pdf: "/assets/pdf/2020_JoP_ICT_information_technology.pdf",
      appendix: "/assets/pdf/2020_JoP_ICT_information_technology_appendix.pdf",
      replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/GBR02C",
      bibtex: `@article{grossman2020ictuganda,
  title={Information Technology and Political Engagement: Mixed Evidence from Uganda},
  author={Grossman, Guy and Humphreys, Macartan and Sacramone-Lutz, Gabriella},
  journal={Journal of Politics},
  year={2020},
  volume={82},
  number={4},
  pages={1321--1336},
  status={published}
}`
    }
  },
  {
      id: 27,
      year: 2020,
      title: "The Effect of Election Proximity on Government Responsiveness and Citizens' Participation: Evidence from English Local Elections",
      authors: "Gemma Dipoppa, Guy Grossman",
      journal: "Comparative Political Studies",
      volume: "53(4): 2183-2212",
      categories: ['Governance'],
      abstract: "Does political engagement depend on government responsiveness? Identifying the drivers of political action is challenging because it requires disentangling instrumental from expressive motives for engagement and because government responsiveness is likely endogenous. We overcome the first challenge by studying citizens’ reporting of street-problems—a form of participation arguably driven by instrumental considerations. We overcome the second challenge by taking advantage of variation in local elections timing in England’s district authorities. We report three key results. First, local governments address requests faster in the months leading to elections. Second, street-problem reporting increases in (pre)electoral periods. Third, the increase in requests sent in preelection periods is driven by districts in which government responsiveness is higher. These findings show that, individuals consider expected benefits when choosing to undertake at least some instrumental forms of participation. Our results also underscore the importance of temporal factors that increase the perceived benefits of one’s political engagement.",
      links: {
        pdf: "/assets/pdf/2020_CPS_ICT_the_effect_of_election_proximity.pdf",
        webpage: "https://journals.sagepub.com/eprint/GV3U7V9SCKVJJJJNZBHP/full",
        appendix: "/assets/pdf/2020_CPS_ICT_the_effect_of_election_proximity_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/YDAS7N",
        bibtex: `@article{grossman2020election,
  title={The Effect of Election Proximity on Government Responsiveness and Citizens' Participation},
  author={Dipoppa, Gemma and Grossman, Guy},
  journal={Comparative Political Studies},
  volume={53},
  number={4},
  pages={2183--2212},
  year={2020}
}`
      }
  },
    {
      id: 26,
      year: 2020,
      title: "Political partisanship influences behavioral responses to governors’ recommendations for COVID-19 prevention in the United States.",
      authors: "Guy Grossman, Soojong Kim, Jonah M. Rexer, and Harsha Thirumurthy",
      journal: "Proceedings of the National Academy of Sciences",
      status: "",
      volume: "117",
      issue: "39",
      pages: "24144–24153",
      categories: ["Governance"],
      abstract: "Voluntary physical distancing is essential for preventing the spread of COVID-19. We assessed the role of political partisanship in individuals’ compliance with physical distancing recommendations of political leaders using data on mobility from a sample of mobile phones in 3,100 counties in the United States during March 2020, county-level partisan preferences, information about the political affiliation of state governors, and the timing of their communications about COVID-19 prevention. Regression analyses examined how political preferences influenced the association between governors’ COVID-19 communications and residents’ mobility patterns. Governors’ recommendations for residents to stay at home preceded stay-at-home orders and led to a significant reduction in mobility that was comparable to the effect of the orders themselves. Effects were larger in Democratic- than in Republican-leaning counties, a pattern more pronounced under Republican governors. Democratic-leaning counties also responded more strongly to recommendations from Republican than from Democratic governors. Political partisanship influences citizens’ decisions to voluntarily engage in physical distancing in response to communications by their governor.",
      links: {
        webpage: "https://www.pnas.org/content/early/2020/09/14/2007835117",
        pdf: "/assets/pdf/2020_NAS_PE_political_partisanship.pdf",
        appendix: ["/assets/pdf/political_partisanship_online_appendix.pdf"],
        replication: "https://dataverse.harvard.edu/dataverse/COVID19governors/",
        bibtex: `@article{grossman2020partisanshipcovid,
  title={Political partisanship influences behavioral responses to governors’ recommendations for COVID-19 prevention in the United States},
  author={Grossman, Guy and Kim, Soojong and Rexer, Jonah M. and Thirumurthy, Harsha},
  journal={Proceedings of the National Academy of Sciences},
  year={2020},
  volume={117},
  number={39},
  pages={24144--24153}
}`
      }
    },
{
      id: 25,
      year: 2019,
      title: "It Takes a Village: Peer Effects and Externalities in Technology Adoption",
      authors: "Romain Ferrali, Guy Grossman, Melina R. Platas, and Jonathan Rodden",
      journal: "American Journal of Political Science",
      volume: "64(3): 536-553",
      categories: ['Governance'],
      abstract: "Do social networks matter for the adoption of new forms of political participation? We develop a formal model showing that the quality of communication that takes place in social networks is central to understanding whether a community will adopt forms of political participation where benefits are uncertain and where there are positive externalities associated with participation. Early adopters may exaggerate benefits, leading others to discount information about the technology's value. Thus, peer effects are likely to emerge only when informal institutions support truthful communication. We collect social network data for 16 Ugandan villages where an innovative mobile-based reporting platform was introduced. Consistent with our model, we find variation across villages in the extent of peer effects on technology adoption, as well as evidence supporting additional observable implications. Impediments to social diffusion may help explain the varied uptake of new and increasingly common political communication technologies around the world.",
      links: {
        pdf: "/assets/pdf/2019_AJPS_ICT_it_takes_a_village.pdf",
        webpage: "https://onlinelibrary.wiley.com/doi/full/10.1111/ajps.12471",
        appendix: "/assets/pdf/2019_AJPS_ICT_it_takes_a_village_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/NOYBCQ",
        bibtex: `@article{doi:10.1073/pnas.2007835117,
  title={It Takes a Village: Peer Effects and Externalities in Technology Adoption},
  author={Guy Grossman  and Soojong Kim  and Jonah M. Rexer  and Harsha Thirumurthy},
  journal={American Journal of Political Science},
  volume={64},
  number={3},
  pages={536--553},
  year={2019}
}`
      }
  },

  {
      id: 24,
      year: 2019,
      title: "Voter information campaigns and political accountability: Cumulative findings from a preregistered meta-analysis of coordinated trials",
      authors: "Thad Dunning, Guy Grossman et al.",
      journal: "Science Advances",
      volume: "5(7): 1188-1192",
      categories: ['Governance'],
      abstract: "Voters may be unable to hold politicians to account if they lack basic information about their representatives’ performance. Civil society groups and international donors therefore advocate using voter information campaigns to improve democratic accountability. Yet, are these campaigns effective? Limited replication, measurement heterogeneity, and publication biases may undermine the reliability of published research. We implemented a new approach to cumulative learning, coordinating the design of seven randomized controlled trials to be fielded in six countries by independent research teams. Uncommon for multisite trials in the social sciences, we jointly preregistered a meta-analysis of results in advance of seeing the data. We find no evidence overall that typical, nonpartisan voter information campaigns shape voter behavior, although exploratory and subgroup analyses suggest conditions under which informational campaigns could be more effective. Such null estimated effects are too seldom published, yet they can be critical for scientific progress and cumulative, policy-relevant learning.",
      links: {
        pdf: "/assets/pdf/2019_Science_PE_voter_information_campaigns.pdf",
        webpage: "https://www.science.org/doi/10.1126/sciadv.aaw2612",
        appendix: "/assets/pdf/2019_Science_PE_voter_information_campaigns_appendix.pdf",
        replication: "https://github.com/egap/metaketa-i",
        bibtex: `@article{doi:10.1126/sciadv.aaw2612,
  title={Voter information campaigns and political accountability},
  author={Thad Dunning  and Guy Grossman  and Macartan Humphreys  and Susan D. Hyde  and Craig McIntosh  and Gareth Nellis  and Claire L. Adida  and Eric Arias  and Clara Bicalho  and Taylor C. Boas  and Mark T. Buntaine  and Simon Chauchard  and Anirvan Chowdhury  and Jessica Gottlieb  and F. Daniel Hidalgo  and Marcus Holmlund  and Ryan Jablonski  and Eric Kramon  and Horacio Larreguy  and Malte Lierl  and John Marshall  and Gwyneth McClendon  and Marcus A. Melo  and Daniel L. Nielson  and Paula M. Pickering  and Melina R. Platas  and Pablo Querubín  and Pia Raffler  and Neelanjan Sircar },
  journal={Science Advances},
  volume={5},
  number={7},
  pages={1188--1192},
  year={2019}
}`
      }
    },
  {
      id: 23,
      year: 2019,
      title: "A Signaling Theory of Distributive Policy Choice: Evidence From Senegal",
      authors: "Jessica Gottlieb, Guy Grossman, Horacio Larreguy, and Benjamin Marx",
      journal: "Journal of Politics",
      volume: "81(2): 631-647",
      categories: ['Governance'],
      abstract: "A recent literature emphasizes political economy factors behind the wave of administrative splits across the developing world. While previous studies have focused on why some groups are more likely to obtain new administrative units, they do not explain why vote-maximizing incumbents use this arguably less efficient policy in the first place. We contribute to this literature by embedding administrative splits within incumbents’ broader electoral strategy of distributive policies. We develop a model in which incumbents target local public goods to groups for whom this is a credible signal of commitment, namely, those with a history of reciprocal relationship. When incumbents face increased electoral competition, however, other groups require a stronger signal, which is emitted by the costly creation of new units that reduces the cost of future transfers to those groups. We test our theory using electoral and public goods data from Senegal and find robust support for its predictions.",
      links: {
        pdf: "/assets/pdf/2019_JoP_Government_a_signaling_theory.pdf",
        webpage: "https://www.journals.uchicago.edu/doi/abs/10.1086/701833",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/QJ9E9M",
        bibtex: `@article{grossman2019signaling,
  title={A Signaling Theory of Distributive Policy Choice: Evidence From Senegal},
  author={Gottlieb, Jessica and Grossman, Guy and Larreguy, Horacio and Marx, Benjamin},
  journal={Journal of Politics},
  volume={81},
  number={2},
  pages={631--647},
  year={2019}
}`
      }
    },
    {
      id: 22,
      year: 2019,
      title: "Contested Ground: Disentangling Material and Symbolic Attachment to Disputed Territory",
      authors: "Devorah Manekin, Guy Grossman and Tamar Mitts",
      journal: "Political Science Research and Methods",
      volume: "7(4): 679-697",
      categories: ['Israel Politics', 'Conflict'],
      abstract: "Territorial disputes are prone to conflict because of the value of territory to publics, whether due to its strategic and material worth, or to its intangible, symbolic value. Yet despite the implications of the distinction for both theory and policy, empirically disentangling the material from the symbolic has posed formidable methodological challenges. We propose a set of tools for assessing the nature of individual territorial attachment, drawing on a series of survey experiments in Israel. Using these tools, we find that a substantial segment of the Jewish population is attached to the disputed West Bank territory for intangible reasons, consisting not only of far-right voters but also of voters of moderate-right and centrist parties. This distribution considerably narrows the bargaining space of leaders regardless of coalitional configurations. Our empirical analysis thus illustrates how the distribution of territorial preferences in the domestic population can have powerful implications for conflict and its resolution.",
      links: {
        pdf: "/assets/pdf/2019_PSRM_Conflict_contested_ground.pdf",
        webpage: "https://www.cambridge.org/core/journals/political-science-research-and-methods/article/abs/contested-ground-disentangling-material-and-symbolic-attachment-to-disputed-territory/51547A284177A0B4E84B76E1929A0C51",
        appendix: "/assets/pdf/2019_PSRM_Conflict_contested_ground_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/INCWQN",
        bibtex: `@article{grossman2019contested,
  title={Contested Ground: Disentangling Material and Symbolic Attachment to Disputed Territory},
  author={Grossman, Guy and Manekin, Devorah and Mitts, Tamar},
  journal={Political Science Research and Methods},
  volume={7},
  number={4},
  pages={679--697},
  year={2019}
}`
      }
    },
    {
      id: 21,
      year: 2019,
      title: "Border Walls and Smuggling Spillovers",
      authors: "Anna Getmansky, Guy Grossman and Austin L. Wright",
      journal: "Quarterly Journal of Political Science",
      volume: "14(3): 329-347",
      categories: ['Israel Politics', 'Conflict'],
      abstract: "A growing number of states are erecting physical barriers along their borders to stem the illicit flow of goods and people. Though border fortification policies are both controversial and politically salient, their distributional consequences remain largely unexplored. We study the impact of a border wall project on smuggling in Israel. We use the initial phase of the wall construction to causally estimate spillover effects on cross-border smuggling, especially vehicle theft. We find a large decrease in smuggling of stolen vehicles in protected towns and a similar substantial increase in not-yet-protected towns. For some protected towns, fortification also arbitrarily increased the length of smuggling routes. These township-level shocks further deterred smuggling (6% per kilometer). Our findings suggest that border fortification may have uneven distributional consequences, creating unintended winners and losers.",
      links: {
        pdf: "/assets/pdf/2019_QJPS_Conflict_border_walls.pdf",
        webpage: "https://www.nowpublishers.com/article/Details/QJPS-18094",
        appendix: "/assets/pdf/2019_QJPS_Conflict_border_walls_appendix.pdf",
        replication: "https://www.nowpublishers.com/article/details/supplementary-info/100.00018094_supp.zip",
        bibtex: `@article{grossman2019border,
  title={Border Walls and Smuggling Spillovers},
  author={Grossman, Guy and Getmansky, Anna and Wright, Austin L.},
  journal={Quarterly Journal of Political Science},
  volume={14},
  number={3},
  pages={329--347},
  year={2019}
}`
      }
    },
    {
      id: 20,
      year: 2018,
      title: "How Sanctions Affect Public Opinion in Target Countries: Experimental Evidence from Israel",
      authors: "Guy Grossman, Devorah Manekin and Yotam Margalit",
      journal: "Comparative Political Studies",
      volume: "51(14): 1823–1857",
      categories: ['Israel Politics', 'Conflict'],
      abstract: "How do economic sanctions affect the political attitudes of individuals in targeted countries? Do they reduce or increase support for policy change? Are targeted, “smart” sanctions more effective in generating public support? Despite the importance of these questions for understanding the effectiveness of sanctions, they have received little systematic attention. We address them drawing on original data from Israel, where the threat of economic sanctions has sparked a contentious policy debate. We first examine the political effects of the European Union’s (EU) 2015 decision to label goods produced in the West Bank, and then expand our analysis by employing a survey experiment that allows us to test the differential impact of sanction type and sender identity. We find that the EU’s decision produced a backlash effect, increasing support for hardline policies and raising hostility toward Europe. Our findings further reveal that individuals are likely to support concessions only in the most extreme and unlikely of circumstances—a comprehensive boycott imposed by a sender perceived as a key strategic ally. These results offer theoretical and policy implications for the study of the effects of economic sanctions.",
      links: {
        pdf: "/assets/pdf/2018_CPS_Conflict_how_sanctions.pdf",
        webpage: "https://journals.sagepub.com/eprint/FNVxKbKXwaPcIKUaPSnt/full",
        replication: "https://journals.sagepub.com/doi/suppl/10.1177/0010414018774370/suppl_file/replication.zip",
        bibtex: `@article{grossman2018sanctions,
  title={How Sanctions Affect Public Opinion in Target Countries: Experimental Evidence from Israel},
  author={Grossman, Guy and Manekin, Devorah and Margalit, Yotam},
  journal={Comparative Political Studies},
  volume={51},
  number={14},
  pages={1823--1857},
  year={2018}
}`
      }
    },
 {
      id: 19,
      year: 2018,
      title: "Do Men and Women Have Different Policy Preferences in Africa? Determinants and Implications of Gender Gaps in Policy Prioritization",
      authors: "Jessica Gottlieb, Guy Grossman and Amanda Lea Robinson",
      journal: "British Journal of Political Science",
      volume: "48(3): 611-638",
      categories: ['Governance'],
      abstract: "Policies designed to increase women’s representation in Africa are often motivated by the assumption that men and women have different policy preferences. This article finds that gender differences in policy priorities are actually quite small on average, but vary significantly across policy domains and countries. The study leverages this variation to show that the economic and social empowerment of women influences the size of gender gaps in the prioritization of two important domains. In particular, women’s participation in the labor force – an indicator of economic empowerment – narrows the gender gap in the prioritization of infrastructure investment and access to clean water, while social vulnerability widens the gap on prioritizing infrastructure investment. Finally, the article shows that the places where women and men have the most divergent policy preferences – and thus where formal representation is most important – are precisely the places where women are currently the most poorly represented and least active in formal politics.",
      links: {
        pdf: "/assets/pdf/2018_BJPS_Identity_do_men_and_women.pdf",
        webpage: "https://www.cambridge.org/core/journals/british-journal-of-political-science/article/abs/do-men-and-women-have-different-policy-preferences-in-africa-determinants-and-implications-of-gender-gaps-in-policy-prioritization/CE824A46AE39D05FC79900C50DCEC0C4",
        appendix: "/assets/pdf/2018_BJPS_Identity_do_men_and_women_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/ZIWLCJ",
        bibtex: `@article{grossman2018gender,
  title={Do Men and Women Have Different Policy Preferences in Africa? Determinants and Implications of Gender Gaps in Policy Prioritization},
  author={Gottlieb, Jessica and Grossman, Guy and Robinson, Amanda Lea},
  journal={British Journal of Political Science},
  volume={48},
  number={3},
  pages={611--638},
  year={2018}
}`
      }
    },
{
      id: 18,
      year: 2018,
      title: "Information Dissemination, Competitive Pressure, and Politician Performance between Elections: A Field Experiment in Uganda",
      authors: "Guy Grossman and Kristin Michelitch",
      journal: "American Political Science Review",
      volume: "112(2): 280-301",
      award: "Best Paper — APSA Experimental Research",
      categories: ['Governance'],
      abstract: "Politicians shirk when their performance is obscure to constituents. We theorize that when politician performance information is disseminated early in the electoral term, politicians will subsequently improve their performance in anticipation of changes in citizens’ evaluative criteria and possible challenger entry in the next election. However, politicians may only respond in constituencies where opposition has previously mounted. We test these predictions in partnership with a Ugandan civil society organization in a multiyear field experiment conducted in 20 district governments between the 2011 and 2016 elections. While the organization published yearly job duty performance scorecards for all incumbents, it disseminated the scorecards to constituents for randomly selected politicians. These dissemination efforts induced politicians to improve performance across a range of measures, but only in competitive constituencies. Service delivery was unaffected. We conclude that, conditional on electoral pressure, transparency can improve politicians’ performance between elections but not outcomes outside of their control.",
      links: {
        pdf: "/assets/pdf/2018_APSR_PE_information_dissemination.pdf",
        webpage: "http://bit.ly/2FTkhR6",
        appendix: "/assets/pdf/2018_APSR_PE_information_dissemination_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/AI3VM8",
        bibtex: `@article{grossman2018information,
  title={Information Dissemination, Competitive Pressure, and Politician Performance between Elections: A Field Experiment in Uganda},
  author={Grossman, Guy and Michelitch, Kristin},
  journal={American Political Science Review},
  volume={112},
  number={2},
  pages={280--301},
  year={2018}
}`
      }
    },

  {
      id: 17,
      year: 2018,
      title: "Crowdsourcing Accountability: ICT for Service Delivery",
      authors: "Guy Grossman, Melina R. Platas and Jonathan Rodden",
      journal: "World Development",
      volume: "112: 74-87",
      categories: ['Governance'],
      abstract: "We examine the effect on service delivery outcomes of a new information communication technology (ICT) platform that allows citizens to send free and anonymous messages to local government officials, thus reducing the cost and increasing the efficiency of communication about public services. In particular, we use a field experiment to assess the extent to which the introduction of this ICT platform improved monitoring by the district, effort by service providers, and inputs at service points in health, education and water in Arua District, Uganda. We find suggestive evidence of a short-term improvement in some education services, but these effects deteriorate by year two of the program, and we find little or no evidence of an effect on health and water services at any period. Despite relatively high levels of system uptake, enthusiasm of district officials, and anecdotal success stories, we find that relatively few messages from citizens provided specific, actionable information about service provision within the purview and resource constraints of district officials, and users were often discouraged by officials’ responses. Our findings suggest that for crowd-sourced ICT programs to move from isolated success stories to long-term accountability enhancement, the quality and specific content of reports and responses provided by users and officials is centrally important.",
      links: {
        pdf: "/assets/pdf/2018_WD_ICT_crowdsourcing_accountability.pdf",
        webpage: "https://www.sciencedirect.com/science/article/pii/S0305750X18302286",
        appendix: "/assets/pdf/2018_WD_ICT_crowdsourcing_accountability_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/FFBNBU",
        bibtex: `@article{grossman2018crowdsourcing,
  title={Crowdsourcing Accountability: ICT for Service Delivery},
  author={Guy Grossman and Melina R. Platas and Jonathan Rodden},
  journal={World Development},
  volume={112},
  pages={74--87},
  year={2018}
}`
      }
    },

{
      id: 16,
      year: 2017,
      title: "Texting Complaints to Politicians: Name Personalization and Politicians' Encouragement in Citizen Mobilization",
      authors: "Guy Grossman, Kristin Michelitch and Marta Santamaria",
      journal: "Comparative Political Studies",
      volume: "50(10): 1325-1357",
      categories: ['Governance'],
      abstract: "Poor public service provision and government accountability is commonplace in low-income countries. Although mobile phone–based platforms have emerged to allow constituents to report service deficiencies to government officials, they have been plagued by low citizen participation. We question whether low participation may root in low political efficacy to politically participate. In the context of a text message–reporting platform in Uganda, we investigate the impact of adding efficacy-boosting language to mobilization texts—(a) citizen name personalization and (b) politician encouragement—on citizens’ willingness to report service deficiencies to politicians via text messages. Both treatments, designed to increase internal and external efficacy, respectively, have a large, positive effect on participation. The results are driven by traditionally less internally efficacious constituents (females) and less externally efficacious constituents (those represented by opposition party members), respectively.",
      links: {
        pdf: "/assets/pdf/2017_CPS_ICT_texting_commplaints.pdf",
        webpage: "https://journals.sagepub.com/doi/abs/10.1177/0010414016666862",
        bibtex: `@article{grossman2017texting,
  title={Texting Complaints to Politicians: Name Personalization and Politicians' Encouragement in Citizen Mobilization},
  author={Grossman, Guy and Michelitch, Kristin and Santamaria, Marta},
  journal={Comparative Political Studies},
  volume={50},
  number={10},
  pages={1325--1357},
  year={2017}
}`
      }
    },
    {
      id: 15,
      year: 2017,
      title: "Government Fragmentation and Public Goods Provision",
      authors: "Guy Grossman, Jan H. Pierskalla and Emma Boswell Dean",
      journal: "Journal of Politics",
      volume: "79(3): 823-840",
      categories: ['Governance'],
      abstract: "We investigate the effects of territorial government fragmentation on the quality of public services. We argue that an increase in the number of regional governments has two effects: (1) it redistributes fiscal and administrative resources to underserved regions and (2) encourages yardstick competition. Extreme government fragmentation, however, limits efficiency gains by reducing administrative capacity, economies of scale, and enabling capture. We test this argument using original data on the number of regional governments in sub-Saharan Africa (1960–2012). Consistent with our theoretical expectations, we find robust evidence for an initial increase in the quality of services provision following regional government splits, which levels off at high levels of regional fragmentation. Three distinct difference-in-difference analyses of microlevel, georeferenced data on health outcomes in Malawi, Nigeria, and Uganda further support our theoretical argument.",
      links: {
        pdf: "/assets/pdf/2017_JoP_Government_government_fragmentation.pdf",
        webpage: "https://www.journals.uchicago.edu/doi/abs/10.1086/690305",
        appendix: "/assets/pdf/2017_JoP_Government_government_fragmentation_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/VS3CG6",
        bibtex: `@article{grossman2017fragmentation,
  title={Government Fragmentation and Public Goods Provision},
  author={Grossman, Guy and Pierskalla, Jan H. and Dean, Emma Boswell},
  journal={Journal of Politics},
  volume={79},
  number={3},
  pages={823--840},
  year={2017}
}`
      }
    },
     {
      id: 14,
      year: 2016,
      title: "Deliberate Disengagement: How Education Can Decrease Political Participation in Electoral Authoritarian Regimes",
      authors: "Keven Croke, Guy Grossman, Horacio A. Larreguy, and John Marshall",
      journal: "American Political Science Review",
      volume: "110(3): 579-600",
      categories: ['Governance'],
      abstract: "A large literature examining advanced and consolidating democracies suggests that education increases political participation. However, in electoral authoritarian regimes, educated voters may instead deliberately disengage. If education increases critical capacities, political awareness, and support for democracy, educated citizens may believe that participation is futile or legitimizes autocrats. We test this argument in Zimbabwe—a paradigmatic electoral authoritarian regime—by exploiting cross-cohort variation in access to education following a major educational reform. We find that education decreases political participation, substantially reducing the likelihood that better-educated citizens vote, contact politicians, or attend community meetings. Consistent with deliberate disengagement, education’s negative effect on participation dissipated following 2008’s more competitive election, which (temporarily) initiated unprecedented power sharing. Supporting the mechanisms underpinning our hypothesis, educated citizens experience better economic outcomes, are more interested in politics, and are more supportive of democracy, but are also more likely to criticize the government and support opposition parties.",
      links: {
        pdf: "/assets/pdf/2016_APSR_PE_deliberate_disengagement.pdf",
        webpage: "https://www.cambridge.org/core/journals/american-political-science-review/article/abs/deliberate-disengagement-how-education-can-decrease-political-participation-in-electoral-authoritarian-regimes/192AB48618B0E0450C93E97BE8321218",
        appendix: "/assets/pdf/2016_APSR_PE_deliberate_disengagement_appendix.pdf",
        replication: "/assets/pdf/2016_APSR_PE_deliberate_disengagement_replication.zip",
        bibtex: `@article{grossman2016deliberate,
  title={Deliberate Disengagement: How Education Can Decrease Political Participation in Electoral Authoritarian Regimes},
  author={Croke, Keven and Grossman, Guy and Larreguy, Horacio A. and Marshall, John},
  journal={American Political Science Review},
  volume={110},
  number={3},
  pages={579--600},
  year={2016}
}`
      }
    },
    {
      id: 13,
      year: 2016,
      title: "Descriptive Representation and Judicial Outcomes in Multi-Ethnic Societies",
      authors: "Guy Grossman, Oren Gazal-Ayal, Samuel D. Pimentel, and Jeremy M. Weinstein",
      journal: "American Journal of Political Science",
      volume: "60(1): 44–69",
      categories: ['Israel Politics','Governance'],
      abstract: "The extent to which judicial outcomes depend on judges' identities is a central question in multiethnic societies. Past work on the impact of the racial composition of appellate courts has narrowly focused on civil rights cases in the United States. We expand this literature by testing for ethnicity-based panel effects in criminal appeals in Israel. Using randomness in the assignment of cases to panels, we find that appeal outcomes for Jewish defendants are independent of panels' ethnic composition. By contrast, panel composition is highly consequential for Arab defendants, who receive more lenient punishments when their case is heard by a panel that includes at least one Arab judge, compared to all-Jewish panels. The magnitude of these effects is sizable: a 14–20% reduction in incarceration and a 15–26% reduction in prison sentencing. These findings contribute to recent debates on the relationship between descriptive representation and substantive outcomes in judicial bodies.",
      links: {
        pdf: "/assets/pdf/2016_AJPS_Identity_descriptive_representation.pdf",
        webpage: "https://onlinelibrary.wiley.com/doi/abs/10.1111/ajps.12187",
        appendix: "/assets/pdf/2016_AJPS_Identity_descriptive_representation_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/28870",
        bibtex: `@article{grossman2016descriptive,
  title={Descriptive Representation and Judicial Outcomes in Multi-Ethnic Societies},
  author={Grossman, Guy and Gazal-Ayal, Oren and Pimentel, Samuel D. and Weinstein, Jeremy M.},
  journal={American Journal of Political Science},
  volume={60},
  number={1},
  pages={44--69},
  year={2016}
}`
      }
    },
    {
      id: 12,
      year: 2015,
      title: "Renewalist Christianity and the Political Saliency of LGBTs: Theory and Evidence from Sub-Saharan Africa",
      authors: "Guy Grossman",
      journal: "Journal of Politics",
      volume: "77(2): 337-351",
      categories: ['Governance'],
      abstract: "One key political development in the past decade in many, but not all, countries across Africa has been the growing saliency of morality politics in general, and of lesbian, gay, bisexual, and transgender (LGBT) politics in particular. I argue that the uneven upward trend in the political saliency of LGBTs is closely related to two recent political processes: (1) a rapid growth of Pentecostal, Evangelical, and related Renewalist or Spirit-filled churches (demand-side factor) and (2) a democratization process leading to heightened political competition (supply side). To evaluate the above proposition, I created an original, fine-grained longitudinal dataset of media coverage of LGBTs in Africa, which I use as a measure of issue saliency. Using a series of negative binomial regression models, I find robust evidence that the saliency of LGBTs increases with a country’s population share of Renewalist Christians and that this effect increases with rising levels of political competition.",
      links: {
        pdf: "/assets/pdf/2015_JoP_Identity_renewalist_christianity.pdf",
        webpage: "https://www.journals.uchicago.edu/doi/abs/10.1086/679596",
        appendix: "/assets/pdf/2015_JoP_Identity_renewalist_christianity_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/I7KXPA",
        bibtex: `@article{grossman2015renewalist,
  title={Renewalist Christianity and the Political Saliency of LGBTs: Theory and Evidence from Sub-Saharan Africa},
  author={Grossman, Guy},
  journal={Journal of Politics},
  volume={77},
  number={2},
  pages={337--351},
  year={2015}
}`
      }
    },
    {
      id: 11,
      year: 2015,
      title: "The Political Legacies Of Combat: Attitudes Towards War And Peace Among Israeli Ex-Combatants",
      authors: "Guy Grossman, Devorah Manekin and Dan Miodownik",
      journal: "International Organization",
      volume: "69(4): 981–1009",
      award: "NEPS Medal — Best Publication in Peace Science",
      categories: ['Israel Politics', "Conflict"],
      abstract: "Recent research has highlighted combat's positive effects for political behavior, but it is unclear whether they extend to attitudes toward the conflict itself. We exploit the assignment of health rankings determining combat eligibility in the Israel Defense Forces to examine the effect of combat exposure on support for peaceful conflict resolution. Given the centrality of the Israeli-Palestinian conflict to global affairs, and its apparent intractability, the political consequences of combat become all the more pressing. We find that exposure to combat hardens attitudes toward the rival and reduces support for negotiation and compromise. Importantly, these attitudes translate into voting behavior: combatants are likely to vote for more hawkish parties. These findings call for caution in emphasizing the benign effects of combat and underscore the importance of reintegrating combatants during the transition from conflict to peace.",
      links: {
        pdf: "/assets/pdf/2015_IO_Conflict_the_political_legacies.pdf",
        webpage: "https://www.cambridge.org/core/journals/international-organization/article/abs/the-political-legacies-of-combat-attitudes-toward-war-and-peace-among-israeli-ex-combatants/88C560C9B90473AC1D7DFDFEF685AEE0",
        replication: "/assets/pdf/2015_IO_Conflict_the_political_legacies_replication.zip",
        bibtex: `@article{grossman2015political,
  title={The Political Legacies Of Combat: Attitudes Towards War And Peace Among Israeli Ex-Combatants},
  author={Grossman, Guy and Manekin, Devorah and Miodownik, Dan},
  journal={International Organization},
  volume={69},
  number={4},
  pages={981--1009},
  year={2015}
}`
      }
    },
  {
      id: 10,
      year: 2014,
      title: "I would like u WMP to extend electricity 2 our village: On Information Technology and Interest Articulation",
      authors: "Guy Grossman, Macartan Humphreys and Gabriella Sacramone-Lutz",
      journal: "American Political Science Review",
      volume: "108(3): 688-705",
      award: "Best Paper — APSA Information Technology & Politics",
      categories: ['Governance'],
      abstract: "How does access to information communication technology (ICT) affect who gets heard and what gets communicated to politicians? On the one hand, ICT can lower communication costs for poorer constituents; on the other, technological channels may be used disproportionately more by the already well connected. To assess the flattening effects of ICTs, we presented a representative sample of constituents in Uganda with an opportunity to send a text message to their representatives at one of three randomly assigned prices. Critically, and contrary to concerns that technological innovations benefit the privileged, we find evidence that ICT can lead to significant flattening: a greater share of marginalized populations use this channel compared to existing political communication channels. Price plays a more complex role. Subsidizing the full cost of messaging increases uptake by over 40%. Surprisingly however, subsidy-induced increases in uptake do not yield further flattening since free channels are not used at higher rates by more marginalized constituents.",
      links: {
        pdf: "/assets/pdf/2014_APSR_ICT_I_would_like_u_WMP.pdf",
        webpage: "https://www.cambridge.org/core/journals/american-political-science-review/article/abs/i-wld-like-u-wmp-to-extend-electricity-2-our-village-on-information-technology-and-interest-articulation/2F7F012EED269B795DF642ECFC3830AC",
        appendix: "/assets/pdf/2014_APSR_ICT_I_would_like_u_WMP_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/27192",
        bibtex: `@article{grossman2014ict,
  title={I would like u WMP to extend electricity 2 our village: On Information Technology and Interest Articulation},
  author={Grossman, Guy and Humphreys, Macartan and Sacramone-Lutz, Gabriella},
  journal={American Political Science Review},
  volume={108},
  number={3},
  pages={688--705},
  year={2014}
}`
      }
    },
    {
      id: 9,
      year: 2014,
      title: "Do better monitoring institutions increase leadership quality in community organizations? Evidence from Uganda",
      authors: "Guy Grossman and W. Walker Hanlon",
      journal: "American Journal of Political Science",
      volume: "58(3): 669–686",
      categories: ['Governance'],
      abstract: "We offer a framework for analyzing the impact of monitoring—a commonly recommended solution to poor leadership—on the quality of democratically elected leaders in community organizations in low-income countries. In our model, groups may face a trade-off between leader ability and effort. If the group's ability to monitor the leader is low, then the leader may exert too little effort. A higher level of monitoring increases leader effort, raising the value of the public good. However, more intense monitoring may also drive higher-ability members to opt out of candidacy, reducing public-goods value. The result is an inverted U-shaped relationship between the level of monitoring and the value of the public good. The trade-off between leader effort and ability, however, only exists in the presence of sufficient private-income opportunities. These predictions are assessed using original data gathered from Ugandan farmer associations.",
      links: {
        pdf: "/assets/pdf/2014_AJPS_PE_do_better_monitoring.pdf",
        webpage: "https://onlinelibrary.wiley.com/doi/full/10.1111/ajps.12071",
        appendix: "/assets/pdf/2014_AJPS_PE_do_better_monitoring_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=hdl:1902.1/22124",
        bibtex: `@article{grossman2014monitoring,
  title={Do better monitoring institutions increase leadership quality in community organizations? Evidence from Uganda},
  author={Grossman, Guy and Hanlon, W. Walker},
  journal={American Journal of Political Science},
  volume={58},
  number={3},
  pages={669--686},
  year={2014}
}`
      }
    },
    {
      id: 8,
      year: 2014,
      title: "Do Selection Rules Affect Leader Responsiveness? Evidence from Rural Uganda",
      authors: "Guy Grossman",
      journal: "Quarterly Journal of Political Science",
      volume: "9(1): 1-44",
      award: "Lawrence Longley Best Article — APSA Representation & Electoral Systems",
      categories: ['Governance'],
      abstract: "Community organizations in developing countries often suffer from self-serving elites. This study examines whether the responsiveness and accountability of local leaders can be strengthened through the introduction of more inclusive and participatory leader selection rules. To address identification problems, I take advantage of natural conditions that resulted in exogenous variation in the rules for selecting leaders of farmer associations in Uganda. I find that compared to leaders appointed by the community elites, directly elected leaders are significantly more responsive to group members, leading to greater cooperative behavior. Analyzing possible mechanisms, I find that community organizations using appointments are less likely to develop monitoring institutions that are vital for constraining the behavior of local elites. Unique social network data provides evidence that close friendship ties between appointed and appointers substitute for formal monitoring institutions, leading to loss of confidence by community members and, subsequently, to a decline in public goods contributions.",
      links: {
        pdf: "/assets/pdf/2014_QJPS_PE_do_selection_rules.pdf",
        webpage: "https://www.nowpublishers.com/article/Details/QJPS-13012",
        appendix: "/assets/pdf/2014_QJPS_PE_do_selection_rules_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=hdl:1902.1/22201",
        bibtex: `@article{grossman2014selection,
  title={Do Selection Rules Affect Leader Responsiveness? Evidence from Rural Uganda},
  author={Grossman, Guy},
  journal={Quarterly Journal of Political Science},
  volume={9},
  number={1},
  pages={1--44},
  year={2014}
}`
      }
    },
    {
      id: 7,
      year: 2014,
      title: "Administrative Unit Proliferation",
      authors: "Guy Grossman and Janet I. Lewis",
      journal: "American Political Science Review",
      volume: "108(1): 196-217",
      award: "Kellogg/Notre Dame Best Paper in Comparative Politics — MPSA",
      categories: ['Governance'],
      abstract: "Numerous developing countries have substantially increased their number of subnational administrative units in recent years. The literature on this phenomenon is, nonetheless, small and suffers from several theoretical and methodological shortcomings: in particular, a unit of analysis problem that causes past studies to mistakenly de-emphasize the importance of local actors. We posit that administrative unit proliferation occurs where and when there is a confluence of interests between the national executive and local citizens and elites from areas that are politically, economically, and ethnically marginalized. We argue further that although the proliferation of administrative units often accompanies or follows far-reaching decentralization reforms, it likely results in a recentralization of power; the proliferation of new local governments fragments existing units into smaller ones with lower relative intergovernmental bargaining power and administrative capacity. We find support for these arguments using original data from Uganda.",
      links: {
        pdf: "/assets/pdf/2014_APSR_Government_administrative_unit_proliferation.pdf",
        webpage: "https://www.cambridge.org/core/journals/american-political-science-review/article/abs/administrative-unit-proliferation/28FB2861D809344D840B245100151918",
        appendix: "/assets/pdf/2014_APSR_Government_administrative_unit_proliferation_appendix.pdf",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/26937",
        bibtex: `@article{grossman2014administrative,
  title={Administrative Unit Proliferation},
  author={Grossman, Guy and Lewis, Janet I.},
  journal={American Political Science Review},
  volume={108},
  number={1},
  pages={196--217},
  year={2014}
}`
      }
    },
    {
      id: 6,
      year: 2013,
      title: "The Effect of Group Attachment and Social Position on Prosocial Behavior. Evidence from Lab-in-the-Field Experiments",
      authors: "Guy Grossman and Delia Baldassarri",
      journal: "PLoS ONE",
      volume: "8(3): e58750",
      categories: ['Governance'],
      abstract: "Social life is regulated by norms of fairness that constrain selfish behavior. While a substantial body of scholarship on prosocial behavior has provided evidence of such norms, large inter- and intra-personal variation in prosocial behavior still needs to be explained. The article identifies two social-structural dimensions along which people's generosity varies systematically: group attachment and social position. We conducted lab-in-the-field experiments involving 2,597 members of producer organizations in rural Uganda. Using different variants of the dictator game, we demonstrate that group attachment positively affects prosocial behavior, and that this effect is not simply the by-product of the degree of proximity between individuals. Second, we show that occupying a formal position in an organization or community leads to greater generosity toward in-group members. Taken together, our findings show that prosocial behavior is not an invariant social trait; rather, it varies according to individuals' relative position in the social structure.",
      links: {
        pdf: "/assets/pdf/2013_PLosOne_Identity_the_effect_of_group_attachment.pdf",
        webpage: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0058750",
        appendix: "/assets/pdf/2013_PLosOne_Identity_the_effect_of_group_attachment_appendix.pdf",
        bibtex: `@article{grossman2013group,
  title={The Effect of Group Attachment and Social Position on Prosocial Behavior. Evidence from Lab-in-the-Field Experiments},
  author={Grossman, Guy and Baldassarri, Delia},
  journal={PLoS ONE},
  volume={8},
  number={3},
  pages={e58750},
  year={2013}
}`
      }
    },
    {
      id: 5,
      year: 2012,
      title: "The Impact of Elections on Cooperation: Evidence from a Lab-in-the-Field Experiment in Uganda",
      authors: "Guy Grossman and Delia Baldassarri",
      journal: "American Journal of Political Science",
      volume: "56(4): 964-985",
      categories: ['Governance'],
      abstract: "Communities often rely on sanctioning to induce public goods contributions. Past studies focus on how external agencies or peer sanctioning induce cooperation. In this article, we focus instead on the role played by centralized authorities, internal to the community. Combining “lab-in-the-field” experiments with observational data on 1,541 Ugandan farmers from 50 communities, we demonstrate the positive effect of internal centralized sanctioning authorities on cooperative behavior. We also show that the size of this effect depends on the political process by which authority is granted: subjects electing leaders contribute more to public goods than subjects who were assigned leaders through a lottery. To test the ecological validity of our findings, we relate farmers’ behavior in the experiment to their level of cooperation in their community organization. We show that deference to authority in the controlled setting predicts cooperative behavior in the farmers’ natural environment, in which they face a similar social dilemma.",
      links: {
        pdf: "/assets/pdf/2012_AJPS_PE_the_impact_of_elections.pdf",
        webpage: "https://onlinelibrary.wiley.com/doi/full/10.1111/j.1540-5907.2012.00596.x",
        appendix: "/assets/pdf/2012_AJPS_PE_the_impact_of_elections_appendix.docx",
        replication: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=hdl:1902.1/18334",
        bibtex: `@article{grossman2012elections,
  title={The Impact of Elections on Cooperation: Evidence from a Lab-in-the-Field Experiment in Uganda},
  author={Grossman, Guy and Baldassarri, Delia},
  journal={American Journal of Political Science},
  volume={56},
  number={4},
  pages={964-985},
  year={2012}
}`
      }
    },
     {
      id: 4,
      year: 2011,
      title: "Centralized sanctioning and legitimate authority promote cooperation in humans",
      authors: "Delia Baldassarri and Guy Grossman",
      journal: "Proceedings of the National Academy of Sciences",
      volume: "108(27) 11023-11027",
      categories: ['Governance'],
      abstract: "Social sanctioning is widely considered a successful strategy to promote cooperation among humans. In situations in which individual and collective interests are at odds, incentives to free-ride induce individuals to refrain from contributing to public goods provision. Experimental evidence from public goods games shows that when endowed with sanctioning powers, conditional cooperators can discipline defectors, thus leading to greater levels of cooperation. However, extant evidence is based on peer punishment institutions, whereas in complex societies, systems of control are often centralized: for instance, we do not sanction our neighbors for driving too fast, the police do. Here we show the effect of centralized sanctioning and legitimate authority on cooperation. We designed an adaptation of the public goods game in which sanctioning power is given to a single monitor, and we experimentally manipulated the process by which the monitor is chosen. To increase the external validity of the study, we conducted lab-in-the-field experiments involving 1,543 Ugandan farmers from 50 producer cooperatives. This research provides evidence of the effectiveness of centralized sanctioning and demonstrates the causal effect of legitimacy on cooperation: participants are more responsive to the authority of an elected monitor than a randomly chosen monitor. Our essay contributes to the literature on the evolution of cooperation by introducing the idea of role differentiation. In complex societies, cooperative behavior is not only sustained by mechanisms of selection and reciprocity among peers, but also by the legitimacy that certain actors derive from their position in the social hierarchy.",
      links: {
        pdf: "/assets/pdf/2011_NAS_PE_centralized_sanctioning.pdf",
        webpage: "https://www.pnas.org/doi/abs/10.1073/pnas.1105456108",
        appendix: "/assets/pdf/2011_NAS_PE_centralized_sanctioning_appendix.pdf",
        bibtex: `@article{doi:10.1073/pnas.1105456108,
  title={Centralized sanctioning and legitimate authority promote cooperation in humans},
  journal = {Proceedings of the National Academy of Sciences},
  author = {Delia Baldassarri  and Guy Grossman },
  volume = {108},
  number = {27},
  pages = {11023-11027},
  year = {2011}
}`
      }
    },
    {
      id: 3,
      year: 2006,
      title: "Courage to Refuse",
      authors: "Guy Grossman and Rami Kaplan",
      journal: "Peace Review",
      volume: "18",
      categories: ['Israel Politics', 'Conflict'],
      abstract: "In January 2002, a group of 51 Israeli reserve combat officers and soldiers published a 'combatant letter' to the Israeli public declaring, 'We shall not continue to fight beyond the 1967 borders in order to dominate, expel, starve, and humiliate an entire people.' This act, later known as the Courage to Refuse movement, was nothing less than a political and social earthquake, shaking up the dormant Israeli public and apathetic media, as well as bringing unprecedented public attention to the issue of the occupation. In a 2004 interview with Haaretz, Dov Weisglas, senior adviser to Prime Minister Ariel Sharon, pointed to the clamorous refusal movement as one of the main factors pushing Sharon toward determinate actions. According to Weisglas, the emergence of the refusal movement (together with the Geneva initiative and the economic recession) made Sharon understand the necessity of meaningful concessions in order to secure the unity of Israeli society",
      links: {
        pdf: "/assets/pdf/2006_PR_Conflict_courage_to_refuse.pdf",
        webpage: "https://www.tandfonline.com/doi/abs/10.1080/10402650600692391",
        bibtex: `@article{Grossman01072006,
author = {Guy Grossman and Rami Kaplan},
title = {Courage to Refuse},
journal = {Peace Review},
volume = {18},
number = {2},
pages = {189--197},
year = {2006}
}`
      }
    }
  ];

  const WORKING = [
    {
      id: 7,
      title: "Cutting humanitarian aid raises debt and lowers schooling without building refugees' self-reliance",
      authors: "Shelby Carvalho, Yang-Yang Zhou, Iman Dahr, and Guy Grossman",
      status: "under review",
      categories: ['Migration'],
      abstract: "The contraction of humanitarian assistance is reshaping how aid agencies respond to crises. For refugees who live in developing countries, aid cuts raise urgent questions about whether reduced cash and food assistance can be offset through work, entrepreneurship, or relocation to areas with greater economic opportunity. We study an aid prioritization policy in Uganda, a country frequently cited as a favorable setting for refugee self-reliance due to its inclusive legal framework. In 2023, funding shortfalls led to a reduction of cash and food assistance by 50\% for most refugee households while preserving pre-existing support for those classified as most vulnerable. Using two rounds of panel data from 5,400 refugee households whose vulnerability scores placed them closest to the eligibility cutoff, we leverage a regression discontinuity design to estimate the causal effects of reduced assistance approximately one and two years after implementation. We find little evidence that assistance reductions induce productive adjustment. Households experiencing reduced assistance do not increase employment, earnings, or mobility relative to otherwise similar households that retained pre-existing support. Instead, households accumulate debt, while physical and mental health deteriorate as economic and social conditions worsen. Over the same period, conditions deteriorated broadly across refugee settlements, limiting opportunities even for households that retained full support. These effects intensify over time, suggesting that short-run responses understate the longer-run costs of aid retrenchment. Together, the results indicate that legal rights to work and move freely are necessary but not sufficient for self-reliance when labor demand is weak, and liquidity is scarce.",
      links: {
        pdf: "",
        bibtex: `@unpublished{grossman2025aidcut,
  title={Cutting humanitarian aid raises debt and lowers schooling without building refugees' self-reliance},
  author={Carvalho, Shelby and Zhou, Yang-Yang and Dahr, Iman and Grossman, Guy},
  note={Under review},
  year={2026}
}`
      }
    },
    {
      id: 8,
      title: "The Dataset of World Refugee and Asylum Policies (DWRAP): de jure asylum policy for 205 countries, 1951-2022",
      authors: "Christopher W. Blair, Guy Grossman, and Jeremy M. Weinstein",
      status: "under review",
      categories: ['Migration'],
      abstract: "More than two-thirds of the world's refugees and asylum-seekers are hosted in the developing world, yet the national laws governing their reception have never been measured comprehensively across countries or over time. We introduce the Dataset of World Refugee and Asylum Policies (DWRAP), the most expansive coding of de jure asylum and refugee policy assembled to date. DWRAP records every national law pertinent to forcibly displaced populations in 205 countries from 1951 to 2022—951 legal instruments in all. From the text of each law, we hand-code 54 policy provisions, which we aggregate into 14 strands, five fields—access, services, livelihoods, movement, and participation—and a single index of policy liberality, released in three aggregation forms. The result is a country-year panel of 11,484 observations measuring displacement-policy liberality within and across countries over seven decades. Together, these data open the causes and consequences of refugee-policy change to global, historical analysis. They measure law rather than its enforcement—and so make the distance between the two visible and measurable.",
      links: {
        pdf: "https://osf.io/preprints/socarxiv/6uqkt_v1",
        bibtex: `@unpublished{blair2026dwrap,
  title={The Dataset of World Refugee and Asylum Policies (DWRAP): de jure asylum policy for 205 countries, 1951-2022},
  author={Blair, Christopher W. and Grossman, Guy and Weinstein, Jeremy M.},
  note={Under review},
  year={2026}
}`
      }
    },
    {
      id: 9,
      title: "Uncovering Hidden Populations: A Network-Based Approach to Estimate Child Trafficking Prevalence",
      authors: "Dennis M. Feehan, Guy Grossman, Biz Herman, Maya S. Lu, and Cecilia Hyunjung Mo",
      status: "under review",
      categories: ['Human Trafficking'],
      abstract: "Measuring hidden populations, such as child trafficking victims, is difficult: victims are hard to reach and are often reluctant to disclose their experiences, so direct surveys understate prevalence. We evaluate network elicitation as an alternative, comparing estimates based on reports about close friends, about acquaintances, and self-reports. We field all three in a single nationally representative household survey of 1,474 Jamaican children aged 12 to 17, who report on themselves and on their networks, and we measure seven locally common forms of trafficking. Self-reports show that forced hazardous work (3.2 percent) and domestic servitude (2.1 percent) are the most prevalent forms, while forced criminality in gangs (0.4 percent) and commercial sexual exploitation (0.04 percent) are the least prevalent, despite the latter's public discourse prominence. Prevalence estimation based on acquaintance networks, a popular approach to estimating hidden populations, performed poorly, returning estimates falling well below direct estimates. By contrast, reports about close friends, which to our knowledge have not previously been used to estimate trafficking prevalence, adjusted for information transmission rates, yield estimates that are 1.7 to 2.8 times larger than self-reported estimates for six of the seven forms. We conclude that close-friend reports are the more defensible approach: unlike self-reports, they are less affected by reluctance to disclose victimization, and unlike acquaintance reports, they rely on a measurable transmission rate and on respondents' closer knowledge of their friends.",
      links: {
        pdf: "https://osf.io/preprints/socarxiv/f58xj_v1",
        bibtex: `@unpublished{feehan2026uncovering,
  title={Uncovering Hidden Populations: A Network-Based Approach to Estimate Child Trafficking Prevalence},
  author={Feehan, Dennis M. and Grossman, Guy and Herman, Biz and Lu, Maya S. and Mo, Cecilia Hyunjung},
  note={Under review},
  year={2026}
}`
      }
    }
  ];

  const normalize = (s) => (s || "").toString().toLowerCase();
  const uniq = (arr) => Array.from(new Set(arr));
  const escapeHtml = (s) =>
    (s || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

  const scholarUrlForTitle = (title) =>
    `https://scholar.google.com/scholar?q=${encodeURIComponent(title || "")}`;

  const state = { tab: "published", q: "", year: null, cats: new Set() };

  const getActiveData = () => (state.tab === "published" ? PUBLISHED : WORKING);

  const getAllYears = (data) =>
  uniq(
    data
      .map((d) => d.year)
      .filter((y) => typeof y === "number" && !Number.isNaN(y))
  ).sort((a, b) => b - a);


  const getAllCategories = (data) => {
    const out = [];
    data.forEach((d) => (d.categories || []).forEach((c) => out.push(c)));
    return uniq(out).sort((a, b) => a.localeCompare(b));
  };

  const matches = (p) => {
    const q = normalize(state.q).trim();
    const inQ =
      !q ||
      normalize(p.title).includes(q) ||
      normalize(p.authors).includes(q) ||
      normalize(p.journal).includes(q);

    const inYear = state.year == null || p.year === state.year;

    const inCats =
      state.cats.size === 0 || (p.categories || []).some((c) => state.cats.has(c));

    return inQ && inYear && inCats;
  };

  const groupByYear = (items) => {
  const map = new Map();

  items.forEach((p) => {
    const y =
      typeof p.year === "number" && !Number.isNaN(p.year)
        ? p.year
        : "Under review";

    if (!map.has(y)) map.set(y, []);
    map.get(y).push(p);
  });

  return Array.from(map.entries()).sort((a, b) => {
    if (a[0] === "Under review") return 1;   // always last
    if (b[0] === "Under review") return -1;
    return b[0] - a[0];                      // numeric years desc
  });
};


  const formatVenue = (p) => {
    const bits = [];
    if (p.journal) bits.push(`<strong>${p.journal}</strong>`);
    const vol = (p.volume || "").trim();
    const iss = (p.issue || "").trim();
    const pag = (p.pages || "").trim();
    let vip = "";
    if (vol) vip += vol;
    if (iss) vip += (vip ? `(${iss})` : `(${iss})`);
    if (pag) vip += (vip ? `: ${pag}` : pag);
    if (vip) bits.push(vip);
    return bits.join(" • ");
  };

  function render() {
    const mount = document.getElementById("pubs-app");
    if (!mount) return;

    const data = getActiveData();
    const years = getAllYears(data);
    const cats = getAllCategories(data);

    const filtered = data.filter(matches);
    const grouped = groupByYear(filtered);

    mount.innerHTML = `
      <div class="pubs-ui">
        <aside class="pubs-sidebar">
          <div class="pubs-panel">
            <div style="display:flex; justify-content:center; margin-bottom:0.75rem;">
              <div class="pubs-tabs" role="tablist" aria-label="Publications tabs">
                <button class="pubs-tab ${state.tab === "published" ? "is-active" : ""}" data-tab="published" type="button">Published</button>
                <button class="pubs-tab ${state.tab === "working" ? "is-active" : ""}" data-tab="working" type="button">Under review</button>
              </div>
            </div>

            <h3>Search</h3>
            <input class="pubs-field" id="pubs-search" type="search" placeholder="Search title, author, journal" value="${escapeHtml(state.q)}"/>

            <div style="height:0.9rem"></div>

            <h3>Years</h3>
            <div class="pubs-yeargrid" id="pubs-years">
              ${renderYearGrid(years, data)}
            </div>

            <div style="height:0.9rem"></div>

            <h3>Categories</h3>
            <div class="pubs-chipwrap" id="pubs-cats">
              ${renderCategoryChips(cats, data)}
            </div>

            <div style="height:0.9rem"></div>

            <button class="pubs-action pubs-action--primary" id="pubs-clear" type="button">Clear filters</button>
          </div>
        </aside>

        <main class="pubs-main">
          ${filtered.length ? renderCards(grouped) : `<div class="pubs-empty">No results. Try clearing filters.</div>`}
        </main>
      </div>
          `;

    bindHandlers();
  }

  function renderYearGrid(years, data) {
    const total = data.length;
    const counts = new Map();
    data.forEach((p) => counts.set(p.year, (counts.get(p.year) || 0) + 1));

    const allActive = state.year == null ? "is-active" : "";
    const allBtn = `
        <button class="pubs-yearbtn ${allActive}" data-year="">
          All (${total})
        </button>`;

    const yearBtns = years
      .map((y) => {
        const active = state.year === y ? "is-active" : "";
        return `
        <button class="pubs-yearbtn ${active}" data-year="${y}">
          ${y} (${counts.get(y) || 0})
        </button>`;
      })
      .join("");

    return allBtn + yearBtns;
  }


  function matchesWithoutCats(p) {
    // Apply search + year filters, ignore category selection (used for sidebar counts)
    const q = state.q.trim().toLowerCase();
    if (q) {
      const hay = `${p.title} ${p.authors} ${p.journal}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.year != null && p.year !== state.year) return false;
    return true;
  }

  function renderCategoryChips(cats, data) {
    if (!cats.length) return `<span class="pubs-empty" style="padding:.5rem .75rem;">No categories</span>`;

    const base = data.filter(matchesWithoutCats);
    const counts = new Map();
    base.forEach((p) => (p.categories || []).forEach((c) => counts.set(c, (counts.get(c) || 0) + 1)));

    return cats
      .map((c) => {
        const active = state.cats.has(c) ? "is-active" : "";
        const n = counts.get(c) || 0;
        return `<button class="pubs-chip ${active}" type="button" data-cat="${escapeHtml(c)}">${escapeHtml(c)} (${n})</button>`;
      })
      .join("");
  }

  function renderChip(cat) {
    const active = state.cats.has(cat) ? "is-active" : "";
    return `<button class="pubs-chip ${active}" type="button" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`;
  }

  function renderCards(grouped) {
    return grouped
      .map(([year, items]) => {
        return `
          <div class="pubs-yearhdr">${year}</div>
          ${items.map(renderCard).join("")}
        `;
      })
      .join("");
  }

  function renderCard(p) {
    const titleHtml = p.links?.webpage
      ? `<a href="${p.links.webpage}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.title)}</a>`
      : escapeHtml(p.title);

    const venue = formatVenue(p);
    const cats = (p.categories || []).map((c) => `<span class="pubs-badge">${escapeHtml(c)}</span>`).join("");
    const awardBadge = p.award ? `<span class="pubs-badge pubs-award"><i class="fas fa-trophy" aria-hidden="true"></i> ${escapeHtml(p.award)}</span>` : "";

    const btns = [];
    if (p.links?.pdf) btns.push(actionLink("PDF", p.links.pdf, true));
    const app = p.links?.appendix;
    const appArr = Array.isArray(app) ? app : (typeof app === "string" && app.trim() ? [app] : []);
    appArr.forEach((u, i) => btns.push(actionLink(i === 0 ? "Appendix" : `App ${i+1}`, u)));
    if (p.links?.replication) btns.push(actionLink("Replication", p.links.replication));
    if (p.links?.brief) btns.push(`<a class="pubs-action" href="${p.links.brief}" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-alt" aria-hidden="true"></i> Brief</a>`);
    const scholarUrl = p.links && "scholar" in p.links ? p.links.scholar : scholarUrlForTitle(p.title);
    if (scholarUrl) btns.push(actionLink("Google Scholar", scholarUrl));
    if (p.links?.bibtex) btns.push(`<button class="pubs-action" type="button" data-bibbtn="${p.id}">BibTeX</button>`);
const abs = p.abstract ? `<details><summary>Abstract</summary><div style="margin-top:.35rem">${escapeHtml(p.abstract)}</div></details>` : "";

    return `
      <article class="pubs-card" id="pub-${p.id}">
        <h4>${titleHtml}</h4>
        <div class="pubs-meta">
          ${escapeHtml(p.authors)}${venue ? ` • ${venue}` : ""}${p.status ? ` • <span class="pubs-status">${escapeHtml(p.status)}</span>` : ""}
        </div>

        ${cats || awardBadge ? `<div class="pubs-badges">${cats}${awardBadge}</div>` : ""}

        ${abs}

        <div class="pubs-actions">
          ${btns.join("")}
        </div>

        ${p.links?.bibtex ? `
          <div class="pubs-bibpanel" data-bib="${p.id}">
            <div class="pubs-bibhead">
              <div class="pubs-bibtitle">BibTeX</div>
              <button class="pubs-copybtn" type="button" data-bibcopy="${p.id}" aria-label="Copy BibTeX">Copy</button>
            </div>
            <pre class="pubs-bibpre">${escapeHtml(p.links.bibtex)}</pre>
          </div>
        ` : ""}
      </article>
    `;
  }

  function actionLink(label, url, primary = false) {
    const cls = `pubs-action${primary ? " pubs-action--primary" : ""}`;
    return `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
  }

function bindHandlers() {
    document.querySelectorAll(".pubs-tab").forEach((b) => {
      b.addEventListener("click", () => {
        const tab = b.getAttribute("data-tab");
        if (!tab || tab === state.tab) return;
        state.tab = tab;
        state.q = "";
        state.year = null;
        state.cats = new Set();
        render();
      });
    });

    const search = document.getElementById("pubs-search");
    if (search) {
      search.addEventListener("input", () => {
  // Preserve focus and cursor position across re-renders
  const pos =
    typeof search.selectionStart === "number"
      ? search.selectionStart
      : (search.value || "").length;

  state.q = search.value || "";
  render();

  const next = document.getElementById("pubs-search");
  if (next) {
    next.focus();
    try {
      next.setSelectionRange(pos, pos);
    } catch (e) {}
  }
});

    }

    document.querySelectorAll("#pubs-years button").forEach((b) => {
      b.addEventListener("click", () => {
        const y = b.getAttribute("data-year");
        state.year = y ? Number(y) : null;
        render();
      });
    });

    document.querySelectorAll("#pubs-cats .pubs-chip").forEach((b) => {
      b.addEventListener("click", () => {
        const c = b.getAttribute("data-cat");
        if (!c) return;
        if (state.cats.has(c)) state.cats.delete(c);
        else state.cats.add(c);
        render();
      });
    });

    const clear = document.getElementById("pubs-clear");
    if (clear) {
      clear.addEventListener("click", () => {
        state.q = "";
        state.year = null;
        state.cats = new Set();
        render();
      });
    }

    document.querySelectorAll("[data-bibbtn]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-bibbtn");
        const panel = document.querySelector(`[data-bib="${CSS.escape(id)}"]`);
        if (!panel) return;
        panel.classList.toggle("is-open");
      });
    });

    // BibTeX copy
    document.querySelectorAll("[data-bibcopy]").forEach((b) => {
      b.addEventListener("click", async () => {
        const id = b.getAttribute("data-bibcopy");
        if (!id) return;
        const p = getActiveData().find((x) => String(x.id) === String(id));
        const bib = p?.links?.bibtex || "";
        if (!bib) return;

        try {
          await navigator.clipboard.writeText(bib);
          } catch (e) {
          const ta = document.createElement("textarea");
          ta.value = bib;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.top = "-1000px";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); }
          catch (err) { }
          document.body.removeChild(ta);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", render);
})();