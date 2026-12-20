import { MCQQuestion } from '../types';

export type RawQuestionItem = Omit<MCQQuestion, 'sectionTitle' | 'marks'>;

/**
 * Extended NEB K12 & Science Stream 700-Mark question repository.
 * Complements the base bank to provide deep coverage across Classes 1-12
 * and minimize repeats across full 50/100 MCQ sittings.
 */
export const EXTRA_NEB_QUESTIONS: RawQuestionItem[] = [
  // ==================== PHYSICS EXTRA ====================
  {
    id: 'phy-19', section: 'A', subjectCategory: 'physics', minClass: 9, maxClass: 12,
    prompt: 'What is the SI unit of luminous intensity?',
    options: ['Candela (cd)', 'Lumen (lm)', 'Lux (lx)', 'Tesla (T)'], correctIndex: 0,
    explanation: 'Candela is one of the seven base SI units, measuring luminous intensity.'
  },
  {
    id: 'phy-20', section: 'B', subjectCategory: 'physics', minClass: 9, maxClass: 12,
    prompt: 'Which thermodynamic law establishes the concept of temperature and thermal equilibrium?',
    options: ['Zeroth Law of Thermodynamics', 'First Law', 'Second Law', 'Third Law'], correctIndex: 0,
    explanation: 'If A is in thermal equilibrium with B and B with C, then A is in equilibrium with C.'
  },
  {
    id: 'phy-21', section: 'C', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'The focal length of a plane mirror is:',
    options: ['Infinity', 'Zero', '1 meter', 'Half its width'], correctIndex: 0,
    explanation: 'A plane mirror has infinite radius of curvature, so its focal length is infinite.'
  },
  {
    id: 'phy-22', section: 'D', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'In Young’s double-slit experiment, doubling the distance between the screen and the slits causes fringe width to:',
    options: ['Double', 'Halve', 'Quadruple', 'Stay unchanged'], correctIndex: 0,
    explanation: 'Fringe width β = λD/d is directly proportional to screen distance D.'
  },
  {
    id: 'phy-23', section: 'A', subjectCategory: 'physics', minClass: 10, maxClass: 12,
    prompt: 'Which particle carries no electric charge inside an atomic nucleus?',
    options: ['Neutron', 'Proton', 'Electron', 'Positron'], correctIndex: 0,
    explanation: 'Neutrons are electrically neutral nucleons.'
  },
  {
    id: 'phy-24', section: 'B', subjectCategory: 'physics', minClass: 10, maxClass: 12,
    prompt: 'What causes the blue color of a clear daytime sky?',
    options: ['Rayleigh scattering of shorter wavelengths', 'Total internal reflection', 'Refraction through ozone', 'Polarization of infrared light'], correctIndex: 0,
    explanation: 'Atmospheric molecules scatter shorter-wavelength blue light much more strongly than red.'
  },
  {
    id: 'phy-25', section: 'C', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'Kirchhoff’s Current Law (KCL) at an electrical junction is a direct consequence of conservation of:',
    options: ['Electric charge', 'Momentum', 'Angular velocity', 'Magnetic flux'], correctIndex: 0,
    explanation: 'Total current entering a node equals total current leaving it because charge cannot accumulate.'
  },
  {
    id: 'phy-26', section: 'D', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'What is the de Broglie wavelength relation for a particle of momentum p?',
    options: ['λ = h / p', 'λ = h · p', 'λ = p / h', 'λ = h / p²'], correctIndex: 0,
    explanation: 'Louis de Broglie proposed λ = h / (mv) = h / p.'
  },

  // ==================== CHEMISTRY EXTRA ====================
  {
    id: 'chm-17', section: 'A', subjectCategory: 'chemistry', minClass: 8, maxClass: 12,
    prompt: 'Which noble gas is commonly used to fill weather balloons because it is lighter than air and non-flammable?',
    options: ['Helium (He)', 'Argon (Ar)', 'Neon (Ne)', 'Krypton (Kr)'], correctIndex: 0,
    explanation: 'Helium is inert and has very low density.'
  },
  {
    id: 'chm-18', section: 'B', subjectCategory: 'chemistry', minClass: 9, maxClass: 12,
    prompt: 'Which gas turns limewater milky when bubbled through it?',
    options: ['Carbon dioxide (CO₂)', 'Oxygen (O₂)', 'Hydrogen (H₂)', 'Nitrogen (N₂)'], correctIndex: 0,
    explanation: 'CO₂ reacts with Ca(OH)₂ to precipitate insoluble white CaCO₃.'
  },
  {
    id: 'chm-19', section: 'C', subjectCategory: 'chemistry', minClass: 10, maxClass: 12,
    prompt: 'What is the IUPAC name of CH₃–CH₂–OH?',
    options: ['Ethanol', 'Methanol', 'Propanol', 'Ethanal'], correctIndex: 0,
    explanation: 'A two-carbon chain with an –OH group is named ethanol.'
  },
  {
    id: 'chm-20', section: 'D', subjectCategory: 'chemistry', minClass: 11, maxClass: 12,
    prompt: 'Which quantum number determines the three-dimensional shape of an atomic orbital?',
    options: ['Azimuthal quantum number (l)', 'Principal quantum number (n)', 'Magnetic quantum number (m)', 'Spin quantum number (s)'], correctIndex: 0,
    explanation: 'The azimuthal quantum number l defines s, p, d, f orbital geometries.'
  },
  {
    id: 'chm-21', section: 'A', subjectCategory: 'chemistry', minClass: 9, maxClass: 12,
    prompt: 'Which element has the highest electronegativity on the Pauling scale?',
    options: ['Fluorine (F)', 'Oxygen (O)', 'Chlorine (Cl)', 'Sodium (Na)'], correctIndex: 0,
    explanation: 'Fluorine has the highest electronegativity (~3.98).'
  },
  {
    id: 'chm-22', section: 'B', subjectCategory: 'chemistry', minClass: 10, maxClass: 12,
    prompt: 'What is the main component of natural gas used as clean fuel?',
    options: ['Methane (CH₄)', 'Propane (C₃H₈)', 'Butane (C₄H₁₀)', 'Ethene (C₂H₄)'], correctIndex: 0,
    explanation: 'Natural gas consists predominantly of methane.'
  },
  {
    id: 'chm-23', section: 'C', subjectCategory: 'chemistry', minClass: 11, maxClass: 12,
    prompt: 'Which law states that at constant temperature and pressure, equal volumes of all gases contain equal numbers of molecules?',
    options: ['Avogadro’s Law', 'Boyle’s Law', 'Charles’s Law', 'Graham’s Law'], correctIndex: 0,
    explanation: 'V ∝ n at constant T and P is Avogadro’s Law.'
  },
  {
    id: 'chm-24', section: 'D', subjectCategory: 'chemistry', minClass: 11, maxClass: 12,
    prompt: 'A buffer solution resists drastic changes in pH upon adding small amounts of:',
    options: ['Strong acid or strong base', 'Pure distilled water only', 'Atmospheric nitrogen', 'Inert noble gases'], correctIndex: 0,
    explanation: 'A conjugate acid-base pair neutralizes small additions of H⁺ or OH⁻.'
  },

  // ==================== BIOLOGY EXTRA ====================
  {
    id: 'bio-15', section: 'A', subjectCategory: 'biology', minClass: 7, maxClass: 12,
    prompt: 'Which green pigment inside chloroplasts captures sunlight for photosynthesis?',
    options: ['Chlorophyll', 'Hemoglobin', 'Melanin', 'Carotene'], correctIndex: 0,
    explanation: 'Chlorophyll absorbs red and blue light wavelengths effectively.'
  },
  {
    id: 'bio-16', section: 'B', subjectCategory: 'biology', minClass: 8, maxClass: 12,
    prompt: 'Which part of the human brain coordinates balance, posture, and fine motor movements?',
    options: ['Cerebellum', 'Cerebrum', 'Medulla oblongata', 'Hypothalamus'], correctIndex: 0,
    explanation: 'The cerebellum regulates muscular coordination and equilibrium.'
  },
  {
    id: 'bio-17', section: 'C', subjectCategory: 'biology', minClass: 10, maxClass: 12,
    prompt: 'How many chromosomes are present in a normal human somatic (diploid) cell?',
    options: ['46 (23 pairs)', '23', '44', '48'], correctIndex: 0,
    explanation: 'Human diploid cells contain 22 pairs of autosomes plus 1 pair of sex chromosomes.'
  },
  {
    id: 'bio-18', section: 'D', subjectCategory: 'biology', minClass: 11, maxClass: 12,
    prompt: 'Which organelle contains hydrolytic enzymes responsible for intracellular digestion and “autophagy”?',
    options: ['Lysosome', 'Peroxisome', 'Centriole', 'Nucleolus'], correctIndex: 0,
    explanation: 'Lysosomes digest worn-out organelles and engulfed macromolecules.'
  },
  {
    id: 'bio-19', section: 'A', subjectCategory: 'biology', minClass: 9, maxClass: 12,
    prompt: 'Which chamber of the human heart pumps oxygenated blood directly into the aorta?',
    options: ['Left ventricle', 'Right ventricle', 'Left atrium', 'Right atrium'], correctIndex: 0,
    explanation: 'The thick-walled left ventricle generates pressure for systemic circulation.'
  },
  {
    id: 'bio-20', section: 'B', subjectCategory: 'biology', minClass: 10, maxClass: 12,
    prompt: 'Nitrogen-fixing bacteria such as Rhizobium live symbiotically inside root nodules of:',
    options: ['Leguminous plants (peas, beans, lentils)', 'Ferns', 'Cacti', 'Pine trees'], correctIndex: 0,
    explanation: 'Rhizobium converts atmospheric N₂ into ammonia for legume host plants.'
  },
  {
    id: 'bio-21', section: 'C', subjectCategory: 'biology', minClass: 11, maxClass: 12,
    prompt: 'Which stage of meiosis produces crossing over (genetic recombination) between homologous chromosomes?',
    options: ['Prophase I (Pachytene)', 'Metaphase II', 'Anaphase I', 'Telophase II'], correctIndex: 0,
    explanation: 'Chiasmata form during pachytene of prophase I, exchanging genetic segments.'
  },
  {
    id: 'bio-22', section: 'D', subjectCategory: 'biology', minClass: 11, maxClass: 12,
    prompt: 'Which scientist first proposed natural selection as the primary mechanism of biological evolution?',
    options: ['Charles Darwin', 'Gregor Mendel', 'Louis Pasteur', 'Robert Hooke'], correctIndex: 0,
    explanation: 'Charles Darwin published On the Origin of Species in 1859.'
  },

  // ==================== ENGLISH EXTRA ====================
  {
    id: 'eng-13', section: 'A', subjectCategory: 'english', minClass: 2, maxClass: 12,
    prompt: 'Which word is the correct plural form of “criterion”?',
    options: ['Criteria', 'Criterions', 'Criterias', 'Criterion'], correctIndex: 0,
    explanation: 'Greek-derived “criterion” takes the irregular plural “criteria”.'
  },
  {
    id: 'eng-14', section: 'B', subjectCategory: 'english', minClass: 6, maxClass: 12,
    prompt: 'Choose the best option: “By next Friday, she _____ the science manuscript.”',
    options: ['will have finished', 'finishes', 'finished', 'has finishing'], correctIndex: 0,
    explanation: 'Future perfect (“will have + V3”) expresses completion before a future reference point.'
  },
  {
    id: 'eng-15', section: 'C', subjectCategory: 'english', minClass: 7, maxClass: 12,
    prompt: 'Identify the meaning of the idiom “burn the midnight oil”:',
    options: ['Study or work late into the night', 'Waste electricity carelessly', 'Cancel an important exam', 'Travel during winter'], correctIndex: 0,
    explanation: 'To burn the midnight oil means working hard late at night.'
  },
  {
    id: 'eng-16', section: 'D', subjectCategory: 'english', minClass: 9, maxClass: 12,
    prompt: 'Which sentence correctly demonstrates parallel structure?',
    options: [
      'He enjoys reading novels, writing essays, and debating ideas.',
      'He enjoys reading novels, to write essays, and debating ideas.',
      'He enjoys to read novels, writing essays, and debate ideas.',
      'He enjoys read novels, write essays, and debating ideas.'
    ],
    correctIndex: 0,
    explanation: 'Parallel structure matches grammatical forms across a coordinated list (gerunds here).'
  },
  {
    id: 'eng-17', section: 'A', subjectCategory: 'english', minClass: 4, maxClass: 12,
    prompt: 'Choose the correct comparative form of “good”:',
    options: ['Better', 'Gooder', 'More good', 'Best'], correctIndex: 0,
    explanation: '“Good” is irregular: good → better → best.'
  },
  {
    id: 'eng-18', section: 'B', subjectCategory: 'english', minClass: 7, maxClass: 12,
    prompt: 'Which sentence contains a dangling modifier?',
    options: [
      'Walking through Pokhara, the snow-capped peaks looked majestic.',
      'Walking through Pokhara, we admired the majestic snow-capped peaks.',
      'The students revised carefully before the BLE exam.',
      'After the bell rang, everyone entered the hall.'
    ],
    correctIndex: 0,
    explanation: 'Peaks cannot walk; the participial phrase lacks a logical subject.'
  },
  {
    id: 'eng-19', section: 'C', subjectCategory: 'english', minClass: 8, maxClass: 12,
    prompt: 'Select the correctly spelled word:',
    options: ['Accommodate', 'Acommodate', 'Accomodate', 'Acomodate'], correctIndex: 0,
    explanation: '“Accommodate” has double c and double m.'
  },
  {
    id: 'eng-20', section: 'D', subjectCategory: 'english', minClass: 10, maxClass: 12,
    prompt: 'Which figure of speech is used in “deafening silence”?',
    options: ['Oxymoron', 'Simile', 'Metonymy', 'Onomatopoeia'], correctIndex: 0,
    explanation: 'An oxymoron combines two contradictory terms side by side.'
  },

  // ==================== NEPALI EXTRA (DEVANAGARI) ====================
  {
    id: 'nep-13', section: 'A', subjectCategory: 'nepali', minClass: 2, maxClass: 12,
    prompt: 'नेपाली भाषा कुन लिपिमा लेखिन्छ?',
    options: ['देवनागरी लिपि', 'रोमन लिपि', 'बंगाली लिपि', 'फारसी लिपि'], correctIndex: 0,
    explanation: 'नेपाली भाषाको मानक लिपि देवनागरी हो।'
  },
  {
    id: 'nep-14', section: 'B', subjectCategory: 'nepali', minClass: 5, maxClass: 12,
    prompt: '‘गौरी’ शोककाव्यका रचयिता राष्ट्रकवि को हुन्?',
    options: ['माधवप्रसाद घिमिरे', 'भानुभक्त आचार्य', 'बालकृष्ण सम', 'सिद्धिचरण श्रेष्ठ'], correctIndex: 0,
    explanation: 'राष्ट्रकवि माधवप्रसाद घिमिरेको प्रसिद्ध शोककाव्य ‘गौरी’ हो।'
  },
  {
    id: 'nep-15', section: 'C', subjectCategory: 'nepali', minClass: 6, maxClass: 12,
    prompt: 'तलका मध्ये कुन शब्द ‘अव्यय’ हो?',
    options: ['हिजो', 'पुस्तक', 'राम्रो', 'पढ्नु'], correctIndex: 0,
    explanation: 'लिङ्ग, वचन वा कालका कारण रूप परिवर्तन नहुने शब्द ‘हिजो’ अव्यय हो।'
  },
  {
    id: 'nep-16', section: 'D', subjectCategory: 'nepali', minClass: 8, maxClass: 12,
    prompt: '‘नव’ + ‘उत्थान’ मिल्दा कुन सही सन्धि शब्द बन्छ?',
    options: ['नवोत्थान', 'नवउत्थान', 'नवौत्थान', 'नवेत्थान'], correctIndex: 0,
    explanation: 'गुण सन्धिअनुसार अ + उ = ओ भई ‘नवोत्थान’ बन्दछ।'
  },
  {
    id: 'nep-17', section: 'A', subjectCategory: 'nepali', minClass: 3, maxClass: 12,
    prompt: '‘पानी’ शब्दको पर्यायवाची शब्द तलका मध्ये कुन हो?',
    options: ['जल', 'अग्नि', 'वायु', 'धरा'], correctIndex: 0,
    explanation: 'जल, नीर, सलिल पानीका पर्यायवाची शब्द हुन्।'
  },
  {
    id: 'nep-18', section: 'B', subjectCategory: 'nepali', minClass: 7, maxClass: 12,
    prompt: 'नेपाली साहित्यमा ‘कविशिरोमणि’ उपाधिबाट कसलाई सम्मान गरिन्छ?',
    options: ['लेखनाथ पौड्याल', 'लक्ष्मीप्रसाद देवकोटा', 'माधवप्रसाद घिमिरे', 'भूपि शेरचन'], correctIndex: 0,
    explanation: '‘तरुण तपसी’ का लेखक लेखनाथ पौड्याललाई कविशिरोमणि भनिन्छ।'
  },
  {
    id: 'nep-19', section: 'C', subjectCategory: 'nepali', minClass: 8, maxClass: 12,
    prompt: '‘आफ्नो खुट्टामा बञ्चरो हान्नु’ टुक्काको सही अर्थ कुन हो?',
    options: ['आफैंलाई हानि पुर्‍याउनु', 'कडा परिश्रम गर्नु', 'अरुलाई सहायता गर्नु', 'लक्ष्य प्राप्त गर्नु'], correctIndex: 0,
    explanation: 'गलत निर्णयबाट आफ्नै नोक्सानी गर्नुलाई यो टुक्काले बुझाउँछ।'
  },
  {
    id: 'nep-20', section: 'D', subjectCategory: 'nepali', minClass: 9, maxClass: 12,
    prompt: '‘घुम्ने मेचमाथि अन्धो मान्छे’ कवितासङ्ग्रहका कवि को हुन्?',
    options: ['भूपि शेरचन', 'गोपालप्रसाद रिमाल', 'मोहन कोइराला', 'वैरागी काइँला'], correctIndex: 0,
    explanation: 'मदन पुरस्कार विजेता कवितासङ्ग्रह ‘घुम्ने मेचमाथि अन्धो मान्छे’ भूपि शेरचनको कृति हो।'
  },

  // ==================== GK & HISTORY OF NEPAL EXTRA ====================
  {
    id: 'gk-15', section: 'A', subjectCategory: 'gk_nepal', minClass: 2, maxClass: 12,
    prompt: 'Which bird is the national bird of Nepal?',
    options: ['Himalayan Monal (Danphe)', 'Peacock', 'Spiny Babbler', 'Sarus Crane'], correctIndex: 0,
    explanation: 'The vibrant Himalayan Monal (Danphe) is Nepal’s national bird.'
  },
  {
    id: 'gk-16', section: 'B', subjectCategory: 'gk_nepal', minClass: 4, maxClass: 12,
    prompt: 'Which national park in Nepal is the first established national park (1973)?',
    options: ['Chitwan National Park', 'Sagarmatha National Park', 'Bardiya National Park', 'Langtang National Park'], correctIndex: 0,
    explanation: 'Chitwan National Park was gazetted in 1973 as Nepal’s first national park.'
  },
  {
    id: 'gk-17', section: 'C', subjectCategory: 'gk_nepal', minClass: 6, maxClass: 12,
    prompt: 'Who was the first democratically elected Prime Minister of Nepal (1959)?',
    options: ['Bishweshwar Prasad Koirala (B.P. Koirala)', 'Matrika Prasad Koirala', 'Tanka Prasad Acharya', 'Girija Prasad Koirala'], correctIndex: 0,
    explanation: 'B.P. Koirala became Nepal’s first elected Prime Minister in 1959.'
  },
  {
    id: 'gk-18', section: 'D', subjectCategory: 'gk_nepal', minClass: 8, maxClass: 12,
    prompt: 'Which famous 17th-century king of Bhaktapur built the 55-Window Palace and Nyatapola Temple?',
    options: ['King Bhupatindra Malla', 'King Pratap Malla', 'King Siddhinarasingh Malla', 'King Ranajit Malla'], correctIndex: 0,
    explanation: 'Nyatapola (1702 AD) and the renovated 55-Window Palace were commissioned by Bhupatindra Malla.'
  },
  {
    id: 'gk-19', section: 'A', subjectCategory: 'gk_nepal', minClass: 3, maxClass: 12,
    prompt: 'Which city in Nepal is widely known as the “City of Lakes”?',
    options: ['Pokhara', 'Biratnagar', 'Butwal', 'Janakpur'], correctIndex: 0,
    explanation: 'Pokhara hosts Phewa, Begnas, Rupa, and several other glacial-fed lakes.'
  },
  {
    id: 'gk-20', section: 'B', subjectCategory: 'gk_nepal', minClass: 5, maxClass: 12,
    prompt: 'Which river basin in eastern Nepal is the largest river system of Nepal by drainage area?',
    options: ['Sapta Koshi', 'Sapta Gandaki', 'Karnali', 'Mahakali'], correctIndex: 0,
    explanation: 'The Sapta Koshi system drains eastern Nepal through seven major tributaries.'
  },
  {
    id: 'gk-21', section: 'C', subjectCategory: 'gk_nepal', minClass: 7, maxClass: 12,
    prompt: 'Which Nepali calendar era (still official today) started during the reign of ancient kings in Nepal?',
    options: ['Bikram Sambat (BS)', 'Gregorian CE', 'Julian Era', 'Hijri Calendar'], correctIndex: 0,
    explanation: 'Bikram Sambat is Nepal’s official national calendar, roughly 56.7 years ahead of CE.'
  },
  {
    id: 'gk-22', section: 'D', subjectCategory: 'gk_nepal', minClass: 8, maxClass: 12,
    prompt: 'Which ancient inscription of King Manadeva (464 AD) is considered the oldest dated historical record of Nepal?',
    options: ['Changu Narayan Pillar Inscription', 'Ashoka Pillar at Lumbini', 'Patan Krishna Mandir Tablet', 'Hanuman Dhoka Copper Plate'], correctIndex: 0,
    explanation: 'Manadeva’s Changu Narayan pillar inscription dates to 464 AD (386 Shaka).'
  },
  {
    id: 'gk-23', section: 'C', subjectCategory: 'gk_nepal', minClass: 6, maxClass: 12,
    prompt: 'Which bird species is found ONLY in Nepal (endemic to Nepal)?',
    options: ['Spiny Babbler (Kande Bhyakur)', 'Himalayan Monal', 'Kalij Pheasant', 'Bar-headed Goose'], correctIndex: 0,
    explanation: 'The Spiny Babbler (Turdoides nipalensis) is Nepal’s only endemic bird species.'
  },

  // ==================== COMPUTER SCIENCE EXTRA ====================
  {
    id: 'cmp-13', section: 'A', subjectCategory: 'computer', minClass: 6, maxClass: 12,
    prompt: 'Which component of the CPU executes arithmetic calculations and logical comparisons?',
    options: ['ALU (Arithmetic Logic Unit)', 'Control Unit', 'Register Buffer', 'BIOS Chip'], correctIndex: 0,
    explanation: 'The ALU handles all arithmetic and boolean operations.'
  },
  {
    id: 'cmp-14', section: 'B', subjectCategory: 'computer', minClass: 7, maxClass: 12,
    prompt: 'Which topology connects every node directly to a central switch or hub?',
    options: ['Star topology', 'Ring topology', 'Bus topology', 'Mesh topology'], correctIndex: 0,
    explanation: 'Star topology isolates individual cable faults via a central switch.'
  },
  {
    id: 'cmp-15', section: 'C', subjectCategory: 'computer', minClass: 9, maxClass: 12,
    prompt: 'What does DNS resolve on the Internet?',
    options: ['Human-readable domain names into IP addresses', 'Passwords into hashes', 'Video files into audio', 'HTML into SQL'], correctIndex: 0,
    explanation: 'Domain Name System acts as the phonebook of the Internet.'
  },
  {
    id: 'cmp-16', section: 'D', subjectCategory: 'computer', minClass: 10, maxClass: 12,
    prompt: 'In Git version control, which command creates a new branch and switches to it immediately?',
    options: ['git checkout -b <name>', 'git commit -m <name>', 'git merge <name>', 'git pull --all'], correctIndex: 0,
    explanation: 'git checkout -b (or git switch -c) creates and checks out the new branch.'
  },

  // ==================== SCIENCE / SOCIAL / HEALTH / ECONOMICS / ACCOUNTANCY EXTRA ====================
  {
    id: 'sci-11', section: 'A', subjectCategory: 'science', minClass: 4, maxClass: 10,
    prompt: 'Which organ in the human body produces bile to help emulsify fats?',
    options: ['Liver', 'Pancreas', 'Stomach', 'Spleen'], correctIndex: 0,
    explanation: 'The liver secretes bile, stored in the gallbladder before release into the duodenum.'
  },
  {
    id: 'sci-12', section: 'B', subjectCategory: 'science', minClass: 5, maxClass: 10,
    prompt: 'Which energy transformation occurs inside a hydroelectric power turbine (like Nepal’s Upper Tamakoshi)?',
    options: [
      'Potential energy of water → Kinetic → Electrical energy',
      'Chemical → Nuclear → Heat energy',
      'Light → Sound → Magnetic energy',
      'Heat → Potential → Chemical energy'
    ],
    correctIndex: 0,
    explanation: 'Falling reservoir water spins turbines linked to electromagnetic generators.'
  },
  {
    id: 'soc-05', section: 'B', subjectCategory: 'social', minClass: 6, maxClass: 10,
    prompt: 'How many total local levels (metropolitan, sub-metropolitan, municipalities, and rural municipalities) exist in Nepal?',
    options: ['753', '77', '500', '165'], correctIndex: 0,
    explanation: 'Nepal has 753 local governments across 77 districts.'
  },
  {
    id: 'soc-06', section: 'C', subjectCategory: 'social', minClass: 7, maxClass: 10,
    prompt: 'Which branch of government interprets laws and safeguards the Constitution of Nepal?',
    options: ['Judiciary (Supreme Court & courts)', 'Executive', 'Legislature', 'Election Commission'], correctIndex: 0,
    explanation: 'The independent judiciary exercises judicial review over laws and rights.'
  },
  {
    id: 'hpe-04', section: 'B', subjectCategory: 'health', minClass: 5, maxClass: 10,
    prompt: 'Which mosquito vector primarily transmits dengue fever in Nepal?',
    options: ['Aedes aegypti', 'Anopheles', 'Culex only', 'Housefly'], correctIndex: 0,
    explanation: 'Day-biting Aedes mosquitoes breed in clean stagnant water and spread dengue.'
  },
  {
    id: 'eco-04', section: 'C', subjectCategory: 'economics', minClass: 9, maxClass: 12,
    prompt: 'When the price of a good falls and consumers buy more of it, the movement on the demand curve is called:',
    options: ['Extension (expansion) of demand', 'Shift to the left', 'Contraction of supply', 'Hyperinflation'], correctIndex: 0,
    explanation: 'A price change moves quantity along the same demand curve.'
  },
  {
    id: 'acc-03', section: 'C', subjectCategory: 'accountancy', minClass: 9, maxClass: 12,
    prompt: 'Under the double-entry system, purchasing office furniture for cash results in:',
    options: [
      'Debit Furniture Account, Credit Cash Account',
      'Debit Cash Account, Credit Furniture Account',
      'Debit Sales Account, Credit Cash Account',
      'Debit Capital Account, Credit Furniture Account'
    ],
    correctIndex: 0,
    explanation: 'Both are real/asset accounts: debit what comes in (Furniture), credit what goes out (Cash).'
  },
];
