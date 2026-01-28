// Database of Scientific Racism Cases
const scientificRacismCases = [
    {
        id: 1,
        title: "Craniology and Skull Measurements",
        category: "anthropology",
        era: "1800s",
        description: "Samuel George Morton and others collected human skulls and measured cranial capacity, claiming that skull size correlated with intelligence and that different races had inherently different intellectual capacities. Morton's work was used to justify slavery and racial hierarchies.",
        impact: "These measurements were used to argue for racial hierarchies, with white Europeans claimed to have larger brains and therefore superior intelligence. This pseudoscience provided false scientific justification for slavery, colonialism, and discrimination.",
        debunked: "Stephen Jay Gould's re-analysis of Morton's data revealed systematic bias and errors. Modern neuroscience shows no correlation between brain size and intelligence across populations. Cranial capacity varies more within populations than between them.",
        sources: ["Gould, S.J. 'The Mismeasure of Man' (1981)", "Modern neuroscience research on brain size and cognition"]
    },
    {
        id: 2,
        title: "Eugenics Movement",
        category: "eugenics",
        era: "1900-1945",
        description: "A widespread movement advocating for 'improving' human genetic quality through selective breeding. Led by Francis Galton and popularized in the US and Europe, it promoted sterilization of 'unfit' individuals, immigration restrictions, and marriage prohibitions.",
        impact: "Led to forced sterilization of over 60,000 people in the US alone, targeting people of color, poor people, and those deemed 'feeble-minded.' Influenced Nazi racial policies and the Holocaust. Immigration restrictions based on eugenics lasted decades.",
        debunked: "Modern genetics shows that human genetic diversity doesn't support racial hierarchies. The concept of 'genetic fitness' was based on social prejudices, not science. Traits are polygenic and complex, not simply 'good' or 'bad.'",
        sources: ["Lombardo, P. 'Three Generations, No Imbeciles' (2008)", "Kevles, D. 'In the Name of Eugenics' (1985)"]
    },
    {
        id: 3,
        title: "The Bell Curve",
        category: "psychology",
        era: "1900-1945",
        description: "Richard Herrnstein and Charles Murray's 1994 book claimed that intelligence differences between racial groups were partly genetic. The book argued that African Americans scored lower on IQ tests due to genetic factors.",
        impact: "Used to oppose affirmative action, social programs, and educational interventions. Provided pseudo-scientific cover for racial inequality and discrimination in policy debates. Widely cited by groups opposing racial justice.",
        debunked: "Methodologically flawed with confirmation bias. IQ tests are culturally biased and measure educational access, not innate ability. Environmental factors (nutrition, education, discrimination) fully explain group differences. Geneticists reject the genetic intelligence gap claim.",
        sources: ["APA Task Force Report on Intelligence (1996)", "Nisbett, R. 'Intelligence and How to Get It' (2009)", "Modern behavioral genetics research"]
    },
    {
        id: 4,
        title: "Tuskegee Syphilis Study",
        category: "medicine",
        era: "1900-1945",
        description: "From 1932-1972, the US Public Health Service conducted a study on 600 Black men, 399 with syphilis. They were told they were receiving free healthcare but were deliberately denied treatment, even after penicillin became available in 1947.",
        impact: "Men suffered and died preventable deaths, infected partners, and passed congenital syphilis to children. Created lasting medical mistrust in Black communities. Violated basic medical ethics and human rights.",
        debunked: "Exposed in 1972, leading to Congressional hearings and the National Research Act. Recognized as one of the most unethical medical studies in US history. Led to modern informed consent requirements and research ethics standards.",
        sources: ["Jones, J. 'Bad Blood: The Tuskegee Syphilis Experiment' (1981)", "CDC official apology (1997)"]
    },
    {
        id: 5,
        title: "Linnaeus's Racial Classification",
        category: "biology",
        era: "1700s",
        description: "Carl Linnaeus, in Systema Naturae (1735), classified humans into four races based on geography and attributed behavioral and intellectual characteristics to each, describing Europeans as 'governed by laws' and Africans as 'governed by caprice.'",
        impact: "Established a framework for scientific racism that persisted for centuries. Provided pseudo-scientific basis for European colonialism and the transatlantic slave trade. Influenced generations of racist taxonomies.",
        debunked: "Modern genetics shows that racial categories don't correspond to distinct biological populations. Human genetic variation is clinal (gradual) rather than categorical. Behavioral traits are cultural, not biological.",
        sources: ["Marks, J. 'Human Biodiversity' (1995)", "American Anthropological Association Statement on Race (1998)"]
    },
    {
        id: 6,
        title: "Polygenism Theory",
        category: "anthropology",
        era: "1800s",
        description: "The theory that different races descended from different origins (separate creations), making them essentially different species. Promoted by Louis Agassiz, Josiah Nott, and others to argue that races were inherently unequal.",
        impact: "Provided justification for slavery by claiming Black people were a separate, inferior species. Used to oppose racial mixing and equal rights. Influenced legal arguments defending slavery and segregation.",
        debunked: "Completely disproven by evolutionary biology and genetics. All humans share recent common ancestry. Modern DNA evidence shows all humans are one species with African origins.",
        sources: ["Gould, S.J. 'The Mismeasure of Man' (1981)", "Human genome project findings"]
    },
    {
        id: 7,
        title: "J. Philippe Rushton's r/K Selection Theory",
        category: "biology",
        era: "1945-2000",
        description: "Rushton applied r/K selection theory (from ecology) to human races, claiming Africans were more 'r-selected' (higher reproduction, lower intelligence) while Asians were more 'K-selected' (lower reproduction, higher intelligence).",
        impact: "Used to claim genetic basis for racial stereotypes about intelligence, sexuality, and behavior. Cited by white supremacist groups. Influenced discriminatory policy arguments.",
        debunked: "Misapplication of ecological theory to humans. Contradicted by population genetics and evolutionary biology. Data was cherry-picked and methodology was fundamentally flawed. Widely rejected by scientific community.",
        sources: ["American Anthropological Association criticism", "Peer review rebuttals in scientific journals", "Modern evolutionary biology consensus"]
    },
    {
        id: 8,
        title: "Forced Sterilization Programs",
        category: "eugenics",
        era: "1900-1945",
        description: "Over 30 US states passed laws allowing forced sterilization of people deemed 'unfit,' disproportionately targeting Black, Indigenous, poor, and disabled people. Programs continued into the 1970s in some states.",
        impact: "Over 60,000 Americans forcibly sterilized. Violated bodily autonomy and human rights. Similar programs in Nazi Germany sterilized 400,000 people. Caused lifelong trauma and broke apart families.",
        debunked: "Buck v. Bell (1927) that upheld sterilization is now recognized as one of the Supreme Court's worst decisions. Modern medical ethics absolutely prohibits non-consensual sterilization. States have issued formal apologies.",
        sources: ["Stern, A. 'Eugenic Nation' (2005)", "State apologies and compensation programs (2000s-present)"]
    },
    {
        id: 9,
        title: "Race-Based Medicine",
        category: "medicine",
        era: "1945-2000",
        description: "The practice of using race as a biological category in medical diagnosis and treatment, including race-specific medications like BiDil for heart failure in African Americans, based on flawed assumptions about genetic racial differences.",
        impact: "Perpetuates idea that race is biological rather than social. Can lead to misdiagnosis and inappropriate treatment. Masks real causes of health disparities like structural racism and unequal healthcare access.",
        debunked: "Genetic variation within racial groups exceeds variation between them. Most 'racial' health disparities are due to social determinants of health, not genetics. Medical community increasingly rejects race-based medicine.",
        sources: ["Roberts, D. 'Fatal Invention' (2011)", "AMA and AHA statements on race in medicine (2020s)"]
    },
    {
        id: 10,
        title: "IQ Testing and Immigration Restriction",
        category: "psychology",
        era: "1900-1945",
        description: "Psychologist Henry Goddard administered IQ tests to immigrants at Ellis Island, claiming that 80% of Jews, Italians, and Hungarians were 'feeble-minded.' This data was used to support the Immigration Act of 1924.",
        impact: "The 1924 Act severely restricted immigration from Southern and Eastern Europe, Asia, and Africa. Prevented many refugees, including Jews fleeing Nazi persecution, from entering the US. Shaped demographics for decades.",
        debunked: "The tests were culturally and linguistically biased, testing English knowledge rather than intelligence. Modern understanding shows IQ tests measure educational access and cultural familiarity, not innate ability.",
        sources: ["Gould, S.J. 'The Mismeasure of Man' (1981)", "Immigration history scholarship"]
    },
    {
        id: 11,
        title: "Phrenology",
        category: "anthropology",
        era: "1800s",
        description: "Franz Joseph Gall and Johann Spurzheim claimed that skull shape and bumps revealed personality, intelligence, and criminal tendencies. Phrenologists ranked races based on skull features, placing Europeans at the top.",
        impact: "Used to justify slavery, colonialism, and racial hierarchies. Influenced criminal justice to stereotype people of color as inherently criminal. Shaped discriminatory immigration and employment policies.",
        debunked: "Completely discredited by neuroscience. Brain function is not localized in ways phrenology claimed, and skull shape doesn't reveal mental traits. Recognized as pseudoscience since the late 1800s.",
        sources: ["van Wyhe, J. 'Phrenology and the Origins of Victorian Scientific Naturalism' (2004)", "History of neuroscience"]
    },
    {
        id: 12,
        title: "Carleton Coon's Racial Evolution Theory",
        category: "anthropology",
        era: "1945-2000",
        description: "In 'The Origin of Races' (1962), anthropologist Carleton Coon claimed that different races evolved into Homo sapiens at different times, with Africans evolving most recently and therefore being less evolved.",
        impact: "Provided pseudo-scientific support for segregation during the Civil Rights era. Cited by white supremacists. Used to argue against racial equality and integration.",
        debunked: "Contradicted by fossil evidence and genetics. All modern humans evolved in Africa. Out-of-Africa migration occurred 60,000-70,000 years ago, far too recent for significant evolutionary divergence. Rejected by scientific community.",
        sources: ["American Association of Physical Anthropologists statement", "Modern paleoanthropology and genomics"]
    },
    {
        id: 13,
        title: "Scientific Justifications for Slavery",
        category: "anthropology",
        era: "1700s",
        description: "Scientists like Charles White published works claiming anatomical differences proved Black people were intermediate between Europeans and apes. Medical doctors claimed enslaved people had diseases like 'drapetomania' (desire to escape) requiring enslavement as cure.",
        impact: "Provided false scientific legitimacy to the slave trade and chattel slavery. Used in legal and political arguments to defend slavery. Dehumanized millions of people and justified horrific violence.",
        debunked: "Completely false anatomically and medically. 'Drapetomania' and similar 'diseases' were fabrications to pathologize resistance to oppression. Modern science confirms complete biological equality of all human populations.",
        sources: ["Washington, H. 'Medical Apartheid' (2006)", "Slavery and medicine historical research"]
    },
    {
        id: 14,
        title: "Race and Athletic Ability Myths",
        category: "biology",
        era: "1945-2000",
        description: "Claims that Black athletes succeed due to genetic advantages (e.g., 'fast-twitch muscles') while attributing white athletes' success to intelligence and hard work. Popularized by sports commentators and some researchers.",
        impact: "Perpetuates stereotypes about Black physical superiority/intellectual inferiority. Undermines Black athletes' dedication and skill. Used to argue against Black people in leadership or intellectual roles.",
        debunked: "Athletic success correlates with training, opportunity, and cultural factors, not race. Genetic variation in athletic traits exists within all populations. 'Fast-twitch muscle' claims are not supported by evidence.",
        sources: ["Entine, J. 'Taboo' (2000) - criticized by scientific community", "Sports science research on performance factors"]
    },
    {
        id: 15,
        title: "Pioneer Fund",
        category: "eugenics",
        era: "1945-2000",
        description: "Founded in 1937, this organization funded research claiming genetic racial differences in intelligence. Funded researchers like Arthur Jensen, William Shockley, and J. Philippe Rushton who promoted racial IQ differences.",
        impact: "Provided funding and legitimacy to racist pseudoscience for decades. Research was used to oppose desegregation, affirmative action, and social programs. Influenced public policy debates with flawed science.",
        debunked: "The fund's research was methodologically flawed and driven by racist ideology. Mainstream science rejects claims of genetic racial IQ differences. Environmental factors explain all observed test score differences.",
        sources: ["Tucker, W. 'The Funding of Scientific Racism' (2002)", "Southern Poverty Law Center documentation"]
    },
    {
        id: 16,
        title: "Racial Brain Differences Claims",
        category: "biology",
        era: "2000s",
        description: "Some researchers have used MRI studies to claim racial differences in brain structure correlate with intelligence. These studies often compare groups without controlling for socioeconomic factors.",
        impact: "Revives old racist theories in modern neuroscience language. Used to argue against educational interventions and equality policies. Receives media attention disproportionate to scientific validity.",
        debunked: "Studies fail to control for environmental factors affecting brain development (nutrition, education, stress). Brain structure differences don't determine intelligence in claimed ways. Larger scientific consensus rejects racial brain hierarchy.",
        sources: ["Neuroscience criticism of these studies", "American Anthropological Association statements on race and brain research"]
    },
    {
        id: 17,
        title: "Madison Grant's 'The Passing of the Great Race'",
        category: "sociology",
        era: "1900-1945",
        description: "This 1916 book by lawyer Madison Grant argued for 'Nordic' racial superiority and warned against 'race mixing.' It advocated for eugenics, sterilization, and immigration restriction to preserve the 'superior' Nordic race.",
        impact: "Enormously influential in promoting eugenics laws and immigration restrictions. Praised by Hitler and influenced Nazi racial ideology. Shaped US immigration policy through 1965.",
        debunked: "Completely debunked by genetics and anthropology. 'Nordic race' is not a biological category. Human genetic diversity doesn't support racial hierarchies. Recognized as white supremacist propaganda.",
        sources: ["Spiro, J. 'Defending the Master Race' (2009)", "Historical analyses of scientific racism"]
    },
    {
        id: 18,
        title: "Williamson's Racial Disease Theory",
        category: "medicine",
        era: "1800s",
        description: "Physicians claimed that enslaved Africans and their descendants were immune to certain diseases but susceptible to others based on race. For example, malaria resistance was cited as evidence that Africans were suited for plantation slavery.",
        impact: "Used to justify slavery and assign Black people to dangerous work. Led to medical neglect and differential treatment. Influenced racist medical education that persisted into modern times.",
        debunked: "Disease susceptibility is about specific genetic variants (like sickle cell trait), not race. These variants exist across populations. Using 'racial immunity' to justify slavery was always pseudoscientific rationalization.",
        sources: ["Washington, H. 'Medical Apartheid' (2006)", "History of medicine research"]
    },
    {
        id: 19,
        title: "Arthur Jensen's Genetic Intelligence Claims",
        category: "psychology",
        era: "1945-2000",
        description: "In a 1969 Harvard Educational Review article, psychologist Arthur Jensen argued that genetic factors explained racial differences in IQ scores and that compensatory education programs were therefore futile.",
        impact: "Used to argue against Head Start, school integration, and educational interventions. Influenced education policy debates. Provided cover for defunding programs serving minority students.",
        debunked: "Jensen's analysis was methodologically flawed. Twin studies he relied on were fraudulent (Burt) or misinterpreted. Environmental factors (racism, poverty, educational quality) fully explain test score gaps.",
        sources: ["Kamin, L. 'The Science and Politics of IQ' (1974)", "APA statements on intelligence and race"]
    },
    {
        id: 20,
        title: "Nazi Racial Hygiene",
        category: "eugenics",
        era: "1900-1945",
        description: "Nazi Germany implemented 'racial hygiene' policies based on eugenics and claims of Aryan racial superiority. These included forced sterilization, marriage prohibitions, and ultimately genocide of Jews, Roma, and others deemed 'racially inferior.'",
        impact: "Led to the Holocaust: murder of 6 million Jews, 500,000 Roma, and countless others. Forced sterilization of 400,000 Germans. Demonstrated the catastrophic consequences of scientific racism implemented as state policy.",
        debunked: "The entire premise of racial biology and Aryan superiority was pseudoscience. Modern genetics shows no biological basis for Nazi racial categories. Universally condemned as genocidal ideology masquerading as science.",
        sources: ["Proctor, R. 'Racial Hygiene: Medicine Under the Nazis' (1988)", "Holocaust historiography"]
    },
    {
        id: 21,
        title: "Racial Profiling in Forensic Genetics",
        category: "biology",
        era: "2000s",
        description: "Some forensic scientists claim they can determine race from DNA for criminal investigations. This perpetuates the idea that race is genetically determined and has led to racial profiling in law enforcement.",
        impact: "Reinforces racial stereotyping in criminal justice. Leads to increased surveillance and suspicion of certain racial groups. Provides pseudo-scientific justification for discriminatory policing practices.",
        debunked: "While ancestry can be roughly estimated from DNA, race is a social construct, not a genetic category. Forensic 'race prediction' conflates ancestry with race and has high error rates. Civil rights groups oppose this practice.",
        sources: ["Fullwiley, D. on race and genetics (2007)", "American Society of Human Genetics statements"]
    },
    {
        id: 22,
        title: "British Empire Anthropology",
        category: "anthropology",
        era: "1800s",
        description: "British anthropologists developed racial hierarchies classifying colonized peoples as 'primitive' and 'savage,' claiming Europeans had a duty to civilize them. This included exhibiting colonized people in human zoos.",
        impact: "Justified British colonialism, exploitation, and violence across Africa, Asia, and the Pacific. Led to theft of land and resources, destruction of cultures, and millions of deaths. Human zoos dehumanized and traumatized people.",
        debunked: "The concept of 'primitive' versus 'civilized' races has no scientific basis. All human cultures are complex and sophisticated. Human zoos are now recognized as racist and dehumanizing.",
        sources: ["Kuklick, H. 'The Savage Within' (1991)", "Postcolonial studies scholarship"]
    },
    {
        id: 23,
        title: "Race and Crime Statistics Misuse",
        category: "sociology",
        era: "2000s",
        description: "Some researchers and commentators claim that crime statistics showing disproportionate arrests of Black Americans indicate genetic or cultural criminality rather than systemic racism in policing and prosecution.",
        impact: "Justifies mass incarceration and aggressive policing of Black communities. Perpetuates harmful stereotypes. Used to oppose criminal justice reform. Contributes to ongoing racial disparities in the legal system.",
        debunked: "Crime statistics reflect policing patterns, not criminality rates. Racial profiling, unequal enforcement, and biased prosecution create disparities. Socioeconomic factors, not race, correlate with crime when properly controlled.",
        sources: ["Alexander, M. 'The New Jim Crow' (2010)", "Criminology research on racial bias"]
    },
    {
        id: 24,
        title: "Indigenous Peoples as 'Living Fossils'",
        category: "anthropology",
        era: "1800s",
        description: "Anthropologists described Indigenous peoples of Australia, the Americas, and elsewhere as 'living fossils' representing earlier stages of human evolution, claiming they were less evolved than Europeans.",
        impact: "Justified genocide, forced assimilation, and child removal (stolen generations). Used to deny Indigenous land rights and sovereignty. Led to scientific exploitation including grave robbing for museum collections.",
        debunked: "All living humans are equally evolved. Cultural differences don't reflect evolutionary stages. This theory grossly misunderstood both evolution and human cultural diversity.",
        sources: ["Indigenous peoples' rights declarations", "Modern anthropological ethics"]
    },
    {
        id: 25,
        title: "Race-Based Kidney Function Estimates",
        category: "medicine",
        era: "2000s",
        description: "Medical equations for estimating kidney function (eGFR) included a 'race correction' that assumed Black patients had higher muscle mass, leading to delayed diagnosis and treatment of kidney disease in Black patients.",
        impact: "Black patients were diagnosed with kidney disease later, delaying treatment and transplant eligibility. Contributed to higher rates of kidney failure in Black communities. Perpetuated racist assumptions in clinical practice.",
        debunked: "The race correction was based on flawed studies and racist assumptions. Muscle mass varies by individual, not race. Major medical organizations removed race from kidney function equations in 2021.",
        sources: ["Vyas, D. et al. 'Hidden in Plain Sight' (2020)", "Medical journal updates 2021"]
    }
];

// Filter and Display Functions
let filteredCases = [...scientificRacismCases];

function renderCases(cases) {
    const container = document.getElementById('cases-container');
    const countDisplay = document.getElementById('case-count');

    countDisplay.textContent = `Displaying ${cases.length} of ${scientificRacismCases.length} documented cases`;

    if (cases.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <h3>No cases found</h3>
                <p>Try adjusting your filters or search terms.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cases.map(caseItem => `
        <article class="case-card">
            <h3>${caseItem.title}</h3>
            <div class="case-meta">
                <span class="case-category">${formatCategory(caseItem.category)}</span>
                <span class="case-era">${caseItem.era}</span>
            </div>
            <div class="case-description">
                ${caseItem.description}
            </div>
            <div class="case-impact">
                <strong>Historical Impact:</strong> ${caseItem.impact}
            </div>
            <div class="case-debunked">
                <strong>Why It's Wrong:</strong> ${caseItem.debunked}
            </div>
            <div class="case-sources">
                <h4>Key Sources:</h4>
                <ul>
                    ${caseItem.sources.map(source => `<li>${source}</li>`).join('')}
                </ul>
            </div>
        </article>
    `).join('');
}

function formatCategory(category) {
    const categoryMap = {
        'anthropology': 'Physical Anthropology',
        'eugenics': 'Eugenics',
        'psychology': 'Psychology & IQ Testing',
        'medicine': 'Medical Experimentation',
        'biology': 'Biology & Genetics',
        'sociology': 'Sociology'
    };
    return categoryMap[category] || category;
}

function filterCases() {
    const categoryFilter = document.getElementById('category-filter').value;
    const eraFilter = document.getElementById('era-filter').value;
    const searchTerm = document.getElementById('search-box').value.toLowerCase();

    filteredCases = scientificRacismCases.filter(caseItem => {
        const matchesCategory = categoryFilter === 'all' || caseItem.category === categoryFilter;
        const matchesEra = eraFilter === 'all' || caseItem.era === eraFilter;
        const matchesSearch = searchTerm === '' ||
            caseItem.title.toLowerCase().includes(searchTerm) ||
            caseItem.description.toLowerCase().includes(searchTerm) ||
            caseItem.impact.toLowerCase().includes(searchTerm) ||
            caseItem.debunked.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesEra && matchesSearch;
    });

    renderCases(filteredCases);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initial render
    renderCases(scientificRacismCases);

    // Add event listeners for filters
    document.getElementById('category-filter').addEventListener('change', filterCases);
    document.getElementById('era-filter').addEventListener('change', filterCases);
    document.getElementById('search-box').addEventListener('input', filterCases);
});
