import { MCQQuestion, QuestionSection } from '../types';
import { EXTRA_NEB_QUESTIONS } from './questionBankExtra';

export const SECTION_TITLES: Record<QuestionSection, string> = {
  A: 'Section A · Knowledge & Recall',
  B: 'Section B · Understanding & Comprehension',
  C: 'Section C · Application & Problem Solving',
  D: 'Section D · Higher-Order Analysis',
};

type RawItem = Omit<MCQQuestion, 'sectionTitle' | 'marks'>;

const RAW_QUESTIONS: RawItem[] = [
  // ==================== PHYSICS ====================
  {
    id: 'phy-01', section: 'A', subjectCategory: 'physics', minClass: 8, maxClass: 12,
    prompt: 'What is the SI unit of electric potential difference?',
    options: ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Watt (W)'], correctIndex: 0,
    explanation: 'Potential difference is work done per unit charge (J/C), defined as the Volt.'
  },
  {
    id: 'phy-02', section: 'A', subjectCategory: 'physics', minClass: 9, maxClass: 12,
    prompt: 'Which physical quantity is measured in Hertz (Hz)?',
    options: ['Frequency', 'Wavelength', 'Amplitude', 'Intensity'], correctIndex: 0,
    explanation: 'Frequency is the number of cycles per second, measured in Hertz.'
  },
  {
    id: 'phy-03', section: 'B', subjectCategory: 'physics', minClass: 9, maxClass: 12,
    prompt: 'Why does a concave mirror produce a magnified virtual image when an object is placed between the pole and focus?',
    options: [
      'Reflected rays diverge and appear to meet behind the mirror',
      'Reflected rays converge at the center of curvature',
      'Light undergoes total internal reflection at the focus',
      'Focal length becomes negative for virtual objects'
    ],
    correctIndex: 0,
    explanation: 'Inside the focal point, reflected rays diverge; tracing them backward forms an upright, enlarged virtual image.'
  },
  {
    id: 'phy-04', section: 'A', subjectCategory: 'physics', minClass: 10, maxClass: 12,
    prompt: 'Which law states that the induced EMF in a closed loop equals the negative rate of change of magnetic flux?',
    options: ['Faraday’s and Lenz’s Law', 'Coulomb’s Law', 'Ohm’s Law', 'Pascal’s Law'],
    correctIndex: 0,
    explanation: 'Faraday gave the magnitude of induced EMF, and Lenz’s law contributes the negative sign for opposition.'
  },
  {
    id: 'phy-05', section: 'B', subjectCategory: 'physics', minClass: 10, maxClass: 12,
    prompt: 'According to Newton’s Second Law, when the net force on an object doubles and its mass remains constant, its acceleration:',
    options: ['Doubles', 'Becomes half', 'Remains constant', 'Quadruples'], correctIndex: 0,
    explanation: 'From F = ma, acceleration a = F/m is directly proportional to net force.'
  },
  {
    id: 'phy-06', section: 'B', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'In an isothermal process of an ideal gas, which quantity remains constant?',
    options: ['Temperature', 'Pressure', 'Volume', 'Entropy'], correctIndex: 0,
    explanation: 'An isothermal process occurs at constant temperature (ΔT = 0).'
  },
  {
    id: 'phy-07', section: 'C', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'Which phenomenon directly confirms the transverse nature of light waves?',
    options: ['Polarization', 'Interference', 'Diffraction', 'Refraction'], correctIndex: 0,
    explanation: 'Only transverse waves can be polarized by restricting oscillation to a single plane.'
  },
  {
    id: 'phy-08', section: 'D', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'If the distance between two point charges is halved, how does the electrostatic force between them change?',
    options: ['Increases by a factor of 4', 'Decreases by a factor of 4', 'Doubles', 'Halves'], correctIndex: 0,
    explanation: 'By Coulomb’s Law, F ∝ 1/r². Halving r multiplies F by 4.'
  },
  {
    id: 'phy-09', section: 'A', subjectCategory: 'physics', minClass: 8, maxClass: 12,
    prompt: 'What is the approximate acceleration due to gravity (g) near the surface of the Earth?',
    options: ['9.8 m/s²', '6.67 m/s²', '3.7 m/s²', '1.62 m/s²'], correctIndex: 0,
    explanation: 'Standard Earth surface gravity is taken as 9.8 m/s².'
  },
  {
    id: 'phy-10', section: 'C', subjectCategory: 'physics', minClass: 10, maxClass: 12,
    prompt: 'A step-up transformer increases AC voltage from primary to secondary. Assuming 100% efficiency, the secondary current:',
    options: ['Decreases proportionally', 'Increases proportionally', 'Remains unchanged', 'Becomes zero'], correctIndex: 0,
    explanation: 'For an ideal transformer, VpIp = VsIs, so increasing voltage decreases current.'
  },
  {
    id: 'phy-11', section: 'D', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'In the photoelectric effect, increasing the intensity of incident light (above threshold frequency) increases:',
    options: [
      'The number of emitted photoelectrons per second',
      'The maximum kinetic energy of photoelectrons',
      'The work function of the metal',
      'The threshold frequency'
    ],
    correctIndex: 0,
    explanation: 'Higher intensity means more photons per second, increasing photocurrent without changing maximum KE.'
  },
  {
    id: 'phy-12', section: 'B', subjectCategory: 'physics', minClass: 9, maxClass: 12,
    prompt: 'Why is the filament of an incandescent bulb typically made of tungsten?',
    options: [
      'High melting point and high resistivity',
      'Low melting point and high conductivity',
      'Zero electrical resistance at room temperature',
      'Ability to emit ultraviolet radiation only'
    ],
    correctIndex: 0,
    explanation: 'Tungsten melts around 3422 °C and offers enough resistance to glow brightly.'
  },
  {
    id: 'phy-13', section: 'C', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'Two resistors of 6 Ω and 3 Ω are connected in parallel. What is their equivalent resistance?',
    options: ['2 Ω', '9 Ω', '4.5 Ω', '1 Ω'], correctIndex: 0,
    explanation: '1/R = 1/6 + 1/3 = 1/2, hence R = 2 Ω.'
  },
  {
    id: 'phy-14', section: 'D', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'According to Heisenberg’s Uncertainty Principle, it is impossible to simultaneously measure with exact precision:',
    options: [
      'Position and momentum',
      'Mass and charge',
      'Temperature and pressure',
      'Charge and spin'
    ],
    correctIndex: 0,
    explanation: 'Δx · Δp ≥ ħ/2 sets a fundamental limit on knowing both position and momentum.'
  },
  {
    id: 'phy-15', section: 'A', subjectCategory: 'physics', minClass: 8, maxClass: 12,
    prompt: 'Which lens is commonly used to correct myopia (short-sightedness)?',
    options: ['Concave (diverging) lens', 'Convex (converging) lens', 'Plano-convex mirror', 'Cylindrical mirror'],
    correctIndex: 0,
    explanation: 'A concave lens diverges incoming rays so the image focuses back on the retina.'
  },
  {
    id: 'phy-16', section: 'B', subjectCategory: 'physics', minClass: 10, maxClass: 12,
    prompt: 'What is the escape velocity from the surface of the Earth?',
    options: ['11.2 km/s', '7.9 km/s', '9.8 km/s', '3.0 km/s'], correctIndex: 0,
    explanation: 'Earth’s escape velocity is approximately 11.2 km/s.'
  },
  {
    id: 'phy-17', section: 'C', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'Which logic gate outputs HIGH (1) only when both inputs are HIGH (1)?',
    options: ['AND gate', 'OR gate', 'XOR gate', 'NAND gate'], correctIndex: 0,
    explanation: 'Boolean AND (A · B) equals 1 only if both A=1 and B=1.'
  },
  {
    id: 'phy-18', section: 'D', subjectCategory: 'physics', minClass: 11, maxClass: 12,
    prompt: 'In an adiabatic expansion of an ideal gas, the internal energy of the gas:',
    options: ['Decreases and temperature falls', 'Increases and temperature rises', 'Remains constant', 'Becomes zero'],
    correctIndex: 0,
    explanation: 'No heat enters (Q=0), so work done by the gas comes from its internal energy.'
  },

  // ==================== CHEMISTRY ====================
  {
    id: 'chm-01', section: 'A', subjectCategory: 'chemistry', minClass: 8, maxClass: 12,
    prompt: 'What is the atomic number of Carbon?',
    options: ['6', '12', '8', '14'], correctIndex: 0,
    explanation: 'Carbon has 6 protons in its nucleus, so its atomic number is 6.'
  },
  {
    id: 'chm-02', section: 'A', subjectCategory: 'chemistry', minClass: 9, maxClass: 12,
    prompt: 'Which gas is commonly known as “laughing gas”?',
    options: ['Nitrous oxide (N₂O)', 'Nitric oxide (NO)', 'Carbon monoxide (CO)', 'Sulfur dioxide (SO₂)'],
    correctIndex: 0,
    explanation: 'Dinitrogen monoxide (N₂O) is called laughing gas.'
  },
  {
    id: 'chm-03', section: 'B', subjectCategory: 'chemistry', minClass: 9, maxClass: 12,
    prompt: 'Why is the pH of pure water at 25 °C equal to 7?',
    options: [
      'Concentrations of H⁺ and OH⁻ ions are both 10⁻⁷ M',
      'Pure water contains no ions at all',
      'Water absorbs equal amounts of acid and base',
      'Oxygen cancels hydrogen completely'
    ],
    correctIndex: 0,
    explanation: 'Kw = [H⁺][OH⁻] = 10⁻¹⁴, so neutral water has [H⁺] = 10⁻⁷ M (pH = 7).'
  },
  {
    id: 'chm-04', section: 'A', subjectCategory: 'chemistry', minClass: 10, maxClass: 12,
    prompt: 'What is the functional group present in alcohols?',
    options: ['–OH (hydroxyl)', '–CHO (aldehyde)', '–COOH (carboxyl)', '–CO– (ketone)'],
    correctIndex: 0,
    explanation: 'Alcohols contain one or more hydroxyl (–OH) groups bonded to saturated carbon.'
  },
  {
    id: 'chm-05', section: 'B', subjectCategory: 'chemistry', minClass: 10, maxClass: 12,
    prompt: 'Across a period from left to right in the modern periodic table, atomic radius generally:',
    options: ['Decreases due to increasing nuclear charge', 'Increases rapidly', 'Remains constant', 'Becomes zero for noble gases'],
    correctIndex: 0,
    explanation: 'Added protons pull valence electrons closer to the nucleus within the same shell.'
  },
  {
    id: 'chm-06', section: 'C', subjectCategory: 'chemistry', minClass: 10, maxClass: 12,
    prompt: 'Which catalyst is used in the Haber process for industrial synthesis of ammonia?',
    options: ['Finely divided iron (Fe)', 'Vanadium pentoxide (V₂O₅)', 'Platinum foil only', 'Manganese dioxide'],
    correctIndex: 0,
    explanation: 'Iron catalyst with molybdenum promoter accelerates N₂ + 3H₂ ⇌ 2NH₃.'
  },
  {
    id: 'chm-07', section: 'D', subjectCategory: 'chemistry', minClass: 11, maxClass: 12,
    prompt: 'According to Le Chatelier’s principle, increasing pressure on N₂(g) + 3H₂(g) ⇌ 2NH₃(g) shifts equilibrium:',
    options: [
      'Toward the right (more NH₃)',
      'Toward the left (more reactants)',
      'No shift occurs',
      'Stops the reaction permanently'
    ],
    correctIndex: 0,
    explanation: '4 moles of gas become 2 moles on the product side; higher pressure favors fewer moles.'
  },
  {
    id: 'chm-08', section: 'A', subjectCategory: 'chemistry', minClass: 9, maxClass: 12,
    prompt: 'Avogadro’s number (number of entities in 1 mole) is approximately:',
    options: ['6.022 × 10²³', '3.0 × 10⁸', '9.8 × 10²', '1.6 × 10⁻¹⁹'],
    correctIndex: 0,
    explanation: 'One mole contains 6.022 × 10²³ elementary particles.'
  },
  {
    id: 'chm-09', section: 'B', subjectCategory: 'chemistry', minClass: 10, maxClass: 12,
    prompt: 'Which type of chemical bond is formed by the complete transfer of electrons from a metal to a non-metal?',
    options: ['Ionic (electrovalent) bond', 'Covalent bond', 'Hydrogen bond', 'Metallic bond'],
    correctIndex: 0,
    explanation: 'Electron transfer produces oppositely charged ions held by electrostatic attraction.'
  },
  {
    id: 'chm-10', section: 'C', subjectCategory: 'chemistry', minClass: 11, maxClass: 12,
    prompt: 'What is the hybridization of the central carbon atom in methane (CH₄)?',
    options: ['sp³ (tetrahedral)', 'sp² (trigonal planar)', 'sp (linear)', 'dsp²'],
    correctIndex: 0,
    explanation: 'Carbon forms four single sigma bonds arranged tetrahedrally (109.5°) using sp³ orbitals.'
  },
  {
    id: 'chm-11', section: 'D', subjectCategory: 'chemistry', minClass: 11, maxClass: 12,
    prompt: 'Which reagent distinguishes an aldehyde from a ketone by forming a silver mirror?',
    options: ['Tollens’ reagent', 'Lucas reagent', 'Baeyer’s reagent', 'Brine solution'],
    correctIndex: 0,
    explanation: 'Ammoniacal silver nitrate (Tollens’ reagent) oxidizes aldehydes and deposits metallic silver.'
  },
  {
    id: 'chm-12', section: 'A', subjectCategory: 'chemistry', minClass: 8, maxClass: 12,
    prompt: 'Which acid is naturally found in vinegar?',
    options: ['Acetic (ethanoic) acid', 'Citric acid', 'Sulfuric acid', 'Hydrochloric acid'],
    correctIndex: 0,
    explanation: 'Vinegar is typically 4–8% acetic acid (CH₃COOH) in water.'
  },
  {
    id: 'chm-13', section: 'B', subjectCategory: 'chemistry', minClass: 10, maxClass: 12,
    prompt: 'In an electrochemical cell, oxidation always occurs at the:',
    options: ['Anode', 'Cathode', 'Salt bridge', 'Electrolyte bulb'],
    correctIndex: 0,
    explanation: 'Loss of electrons (oxidation) always takes place at the anode.'
  },
  {
    id: 'chm-14', section: 'C', subjectCategory: 'chemistry', minClass: 11, maxClass: 12,
    prompt: 'What is the oxidation number of chromium (Cr) in K₂Cr₂O₇?',
    options: ['+6', '+3', '+7', '+4'], correctIndex: 0,
    explanation: '2(+1) + 2x + 7(-2) = 0 ⇒ 2x = 12 ⇒ x = +6.'
  },
  {
    id: 'chm-15', section: 'D', subjectCategory: 'chemistry', minClass: 11, maxClass: 12,
    prompt: 'Which rule predicts the major product when HBr adds unsymmetrically to propene?',
    options: ['Markovnikov’s rule', 'Hund’s rule', 'Raoult’s law', 'Dalton’s law'],
    correctIndex: 0,
    explanation: 'The hydrogen attaches to the less substituted carbon, forming the more stable carbocation.'
  },
  {
    id: 'chm-16', section: 'B', subjectCategory: 'chemistry', minClass: 9, maxClass: 12,
    prompt: 'Which isotope of hydrogen has one proton and one neutron in its nucleus?',
    options: ['Deuterium (²H)', 'Protium (¹H)', 'Tritium (³H)', 'Helium-3'],
    correctIndex: 0,
    explanation: 'Deuterium (heavy hydrogen) has mass number 2 (1 proton + 1 neutron).'
  },

  // ==================== BIOLOGY ====================
  {
    id: 'bio-01', section: 'A', subjectCategory: 'biology', minClass: 7, maxClass: 12,
    prompt: 'Which cell organelle is famously called the “powerhouse of the cell”?',
    options: ['Mitochondrion', 'Golgi apparatus', 'Lysosome', 'Ribosome'], correctIndex: 0,
    explanation: 'Mitochondria generate ATP via cellular respiration.'
  },
  {
    id: 'bio-02', section: 'A', subjectCategory: 'biology', minClass: 8, maxClass: 12,
    prompt: 'Which vascular tissue transports water and dissolved minerals upward from roots to leaves?',
    options: ['Xylem', 'Phloem', 'Epidermis', 'Cortex'], correctIndex: 0,
    explanation: 'Xylem conducts water and minerals unidirectionally from roots upward.'
  },
  {
    id: 'bio-03', section: 'B', subjectCategory: 'biology', minClass: 9, maxClass: 12,
    prompt: 'What is the complementary base pairing rule in double-stranded DNA?',
    options: ['A pairs with T, and G pairs with C', 'A pairs with G, and T pairs with C', 'A pairs with U, and G pairs with C', 'A pairs with C, and G pairs with T'],
    correctIndex: 0,
    explanation: 'Adenine forms two H-bonds with Thymine, and Guanine forms three H-bonds with Cytosine.'
  },
  {
    id: 'bio-04', section: 'A', subjectCategory: 'biology', minClass: 9, maxClass: 12,
    prompt: 'Which hormone regulates blood glucose levels by facilitating cellular uptake of sugar?',
    options: ['Insulin', 'Adrenaline', 'Thyroxine', 'Oxytocin'], correctIndex: 0,
    explanation: 'Insulin secreted by pancreatic beta cells lowers elevated blood glucose.'
  },
  {
    id: 'bio-05', section: 'B', subjectCategory: 'biology', minClass: 10, maxClass: 12,
    prompt: 'During which phase of mitosis do sister chromatids separate and move toward opposite poles?',
    options: ['Anaphase', 'Prophase', 'Metaphase', 'Telophase'], correctIndex: 0,
    explanation: 'In anaphase, spindle fibers shorten and pull sister chromatids apart.'
  },
  {
    id: 'bio-06', section: 'C', subjectCategory: 'biology', minClass: 10, maxClass: 12,
    prompt: 'In a Mendelian monohybrid cross (Tt × Tt), what is the expected phenotypic ratio of tall to dwarf offspring?',
    options: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1'], correctIndex: 0,
    explanation: 'TT, Tt, Tt express tall while tt expresses dwarf: 3 tall to 1 dwarf.'
  },
  {
    id: 'bio-07', section: 'D', subjectCategory: 'biology', minClass: 11, maxClass: 12,
    prompt: 'Where does the light-independent reaction (Calvin cycle) of photosynthesis occur?',
    options: ['Stroma of the chloroplast', 'Thylakoid lumen', 'Mitochondrial matrix', 'Cytoplasmic vacuole'],
    correctIndex: 0,
    explanation: 'CO₂ fixation using ATP and NADPH takes place in the chloroplast stroma.'
  },
  {
    id: 'bio-08', section: 'A', subjectCategory: 'biology', minClass: 8, maxClass: 12,
    prompt: 'Which vitamin deficiency causes scurvy (bleeding gums)?',
    options: ['Vitamin C', 'Vitamin A', 'Vitamin D', 'Vitamin B12'], correctIndex: 0,
    explanation: 'Vitamin C (ascorbic acid) is required for collagen synthesis.'
  },
  {
    id: 'bio-09', section: 'B', subjectCategory: 'biology', minClass: 10, maxClass: 12,
    prompt: 'Which blood vessel carries oxygenated blood from the lungs back to the left atrium of the heart?',
    options: ['Pulmonary vein', 'Pulmonary artery', 'Superior vena cava', 'Aorta'], correctIndex: 0,
    explanation: 'The pulmonary vein is unique among veins in carrying oxygenated blood.'
  },
  {
    id: 'bio-10', section: 'C', subjectCategory: 'biology', minClass: 11, maxClass: 12,
    prompt: 'Which enzyme synthesizes mRNA from a DNA template during transcription?',
    options: ['RNA polymerase', 'DNA ligase', 'Helicase', 'Reverse transcriptase'], correctIndex: 0,
    explanation: 'RNA polymerase reads the template DNA strand and builds complementary mRNA.'
  },
  {
    id: 'bio-11', section: 'D', subjectCategory: 'biology', minClass: 11, maxClass: 12,
    prompt: 'In an ecological pyramid of energy, roughly what percentage of energy transfers from one trophic level to the next?',
    options: ['10%', '50%', '75%', '90%'], correctIndex: 0,
    explanation: 'Lindeman’s 10% law notes about 90% of energy is lost mainly as heat.'
  },
  {
    id: 'bio-12', section: 'B', subjectCategory: 'biology', minClass: 9, maxClass: 12,
    prompt: 'What is the functional filtration unit of the human kidney?',
    options: ['Nephron', 'Neuron', 'Alveolus', 'Hepatocyte'], correctIndex: 0,
    explanation: 'Each kidney contains roughly one million nephrons that filter blood plasma.'
  },
  {
    id: 'bio-13', section: 'C', subjectCategory: 'biology', minClass: 10, maxClass: 12,
    prompt: 'Which group of plants is famously called the “amphibians of the plant kingdom”?',
    options: ['Bryophytes (mosses)', 'Pteridophytes (ferns)', 'Gymnosperms', 'Angiosperms'],
    correctIndex: 0,
    explanation: 'Bryophytes live on land but require water for fertilization.'
  },
  {
    id: 'bio-14', section: 'D', subjectCategory: 'biology', minClass: 11, maxClass: 12,
    prompt: 'Why is blood group O-negative considered the universal red-cell donor?',
    options: [
      'Its RBCs lack A, B, and Rh surface antigens',
      'Its plasma contains no antibodies',
      'It carries twice as much hemoglobin',
      'It regenerates twice as fast in recipients'
    ],
    correctIndex: 0,
    explanation: 'With no A, B, or Rh(D) antigens on the red cell surface, recipient antibodies do not agglutinate them.'
  },

  // ==================== SCIENCE (GENERAL K12) ====================
  {
    id: 'sci-01', section: 'A', subjectCategory: 'science', minClass: 4, maxClass: 10,
    prompt: 'Which planet in our solar system is known as the Red Planet?',
    options: ['Mars', 'Venus', 'Jupiter', 'Mercury'], correctIndex: 0,
    explanation: 'Iron oxide dust on the Martian surface gives it its reddish appearance.'
  },
  {
    id: 'sci-02', section: 'A', subjectCategory: 'science', minClass: 4, maxClass: 8,
    prompt: 'Which gas do green plants primarily absorb from the air during photosynthesis?',
    options: ['Carbon dioxide (CO₂)', 'Oxygen (O₂)', 'Nitrogen (N₂)', 'Methane (CH₄)'], correctIndex: 0,
    explanation: 'Plants use sunlight to combine CO₂ and water into glucose and oxygen.'
  },
  {
    id: 'sci-03', section: 'B', subjectCategory: 'science', minClass: 5, maxClass: 10,
    prompt: 'What type of simple machine is a wheelbarrow?',
    options: ['Second-class lever', 'First-class lever', 'Third-class lever', 'Fixed pulley'],
    correctIndex: 0,
    explanation: 'The load sits between the fulcrum (wheel) and effort (handles).'
  },
  {
    id: 'sci-04', section: 'B', subjectCategory: 'science', minClass: 6, maxClass: 10,
    prompt: 'Why does ice float on liquid water?',
    options: [
      'Ice is less dense than liquid water due to its crystal lattice',
      'Ice is heavier and pushes water aside',
      'Cold air pushes ice upward',
      'Water turns into gas beneath ice'
    ],
    correctIndex: 0,
    explanation: 'Hydrogen bonding creates open hexagonal spaces in ice, lowering its density.'
  },
  {
    id: 'sci-05', section: 'C', subjectCategory: 'science', minClass: 6, maxClass: 10,
    prompt: 'Which layer of the atmosphere contains the ozone layer that absorbs harmful UV radiation?',
    options: ['Stratosphere', 'Troposphere', 'Mesosphere', 'Thermosphere'], correctIndex: 0,
    explanation: 'Most atmospheric ozone concentrates in the lower stratosphere.'
  },
  {
    id: 'sci-06', section: 'A', subjectCategory: 'science', minClass: 4, maxClass: 10,
    prompt: 'What is the chemical formula of common table salt?',
    options: ['NaCl', 'KCl', 'NaOH', 'CaCO₃'], correctIndex: 0,
    explanation: 'Table salt is sodium chloride (NaCl).'
  },
  {
    id: 'sci-07', section: 'C', subjectCategory: 'science', minClass: 7, maxClass: 10,
    prompt: 'Which phenomenon causes a pencil placed in a glass of water to appear bent at the surface?',
    options: ['Refraction of light', 'Reflection of light', 'Dispersion of light', 'Polarization of light'],
    correctIndex: 0,
    explanation: 'Light bends when passing from water to air because its speed changes.'
  },
  {
    id: 'sci-08', section: 'D', subjectCategory: 'science', minClass: 8, maxClass: 10,
    prompt: 'A student notices a sharp increase in algae growth in a pond near farmland. What is the most likely cause?',
    options: [
      'Fertilizer runoff causing eutrophication',
      'Lack of sunlight reaching the pond',
      'Excessive fish migration',
      'Decrease in ambient nitrogen'
    ],
    correctIndex: 0,
    explanation: 'Nitrogen and phosphorus runoff triggers algal blooms that deplete dissolved oxygen.'
  },
  {
    id: 'sci-09', section: 'B', subjectCategory: 'science', minClass: 6, maxClass: 10,
    prompt: 'Which instrument is used to measure atmospheric pressure?',
    options: ['Barometer', 'Thermometer', 'Hygrometer', 'Ammeter'], correctIndex: 0,
    explanation: 'A barometer measures air pressure in pascals, millibars, or mmHg.'
  },
  {
    id: 'sci-10', section: 'D', subjectCategory: 'science', minClass: 8, maxClass: 10,
    prompt: 'If a liquid has a pH of 3, turning blue litmus paper red, it is best classified as:',
    options: ['Strongly acidic', 'Weakly basic', 'Neutral', 'Strongly alkaline'], correctIndex: 0,
    explanation: 'pH below 7 is acidic; pH 3 represents a relatively strong acid.'
  },

  // ==================== MATHEMATICS ====================
  {
    id: 'mth-01', section: 'A', subjectCategory: 'math', minClass: 1, maxClass: 6,
    prompt: 'How many sides does a regular hexagon have?',
    options: ['6', '5', '7', '8'], correctIndex: 0,
    explanation: 'A hexagon is a polygon with exactly 6 straight sides.'
  },
  {
    id: 'mth-02', section: 'A', subjectCategory: 'math', minClass: 4, maxClass: 12,
    prompt: 'What is the sum of the interior angles of any triangle in Euclidean geometry?',
    options: ['180°', '90°', '270°', '360°'], correctIndex: 0,
    explanation: 'Interior angles of every planar triangle add up to 180°.'
  },
  {
    id: 'mth-03', section: 'B', subjectCategory: 'math', minClass: 7, maxClass: 12,
    prompt: 'In a right-angled triangle with legs a and b and hypotenuse c, Pythagoras’ theorem states:',
    options: ['a² + b² = c²', 'a + b = c', 'a² − b² = c²', 'ab = c²'], correctIndex: 0,
    explanation: 'The square on the hypotenuse equals the sum of squares on the other two sides.'
  },
  {
    id: 'mth-04', section: 'B', subjectCategory: 'math', minClass: 9, maxClass: 12,
    prompt: 'What is the value of sin(30°) + cos(60°)?',
    options: ['1', '1/2', '√3/2', '0'], correctIndex: 0,
    explanation: 'sin(30°) = 0.5 and cos(60°) = 0.5, so their sum is 1.'
  },
  {
    id: 'mth-05', section: 'C', subjectCategory: 'math', minClass: 8, maxClass: 12,
    prompt: 'If set A has 12 elements, set B has 9 elements, and A ∩ B has 4 elements, how many elements are in A ∪ B?',
    options: ['17', '21', '25', '15'], correctIndex: 0,
    explanation: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 12 + 9 − 4 = 17.'
  },
  {
    id: 'mth-06', section: 'C', subjectCategory: 'math', minClass: 10, maxClass: 12,
    prompt: 'What is the derivative of f(x) = 3x² + 5x − 7 with respect to x?',
    options: ['6x + 5', '3x + 5', '6x − 7', 'x³ + 5x'], correctIndex: 0,
    explanation: 'Using the power rule: d/dx(3x²) = 6x, d/dx(5x) = 5, constant differentiates to 0.'
  },
  {
    id: 'mth-07', section: 'D', subjectCategory: 'math', minClass: 10, maxClass: 12,
    prompt: 'If the discriminant (b² − 4ac) of a quadratic equation ax² + bx + c = 0 is negative, the roots are:',
    options: ['Complex conjugates (no real roots)', 'Equal real roots', 'Two distinct rational roots', 'Always zero'],
    correctIndex: 0,
    explanation: 'Taking the square root of a negative discriminant produces non-real complex conjugate roots.'
  },
  {
    id: 'mth-08', section: 'D', subjectCategory: 'math', minClass: 11, maxClass: 12,
    prompt: 'What is the determinant of the 2×2 matrix [[4, 3], [2, 5]]?',
    options: ['14', '26', '10', '20'], correctIndex: 0,
    explanation: 'det = (4 × 5) − (3 × 2) = 20 − 6 = 14.'
  },
  {
    id: 'mth-09', section: 'B', subjectCategory: 'math', minClass: 5, maxClass: 10,
    prompt: 'Which number is both the smallest prime number and the only even prime number?',
    options: ['2', '1', '0', '4'], correctIndex: 0,
    explanation: '2 has exactly two positive divisors (1 and 2) and is even.'
  },
  {
    id: 'mth-10', section: 'C', subjectCategory: 'math', minClass: 9, maxClass: 12,
    prompt: 'What is the probability of getting a sum of 7 when rolling two fair six-sided dice?',
    options: ['1/6', '1/12', '1/36', '1/3'], correctIndex: 0,
    explanation: 'Six pairs sum to 7 out of 36 outcomes: 6/36 = 1/6.'
  },

  // ==================== COMPUTER SCIENCE ====================
  {
    id: 'cmp-01', section: 'A', subjectCategory: 'computer', minClass: 6, maxClass: 12,
    prompt: 'Which memory is volatile and loses its contents when electrical power is switched off?',
    options: ['RAM', 'ROM', 'SSD', 'Hard Disk Drive'], correctIndex: 0,
    explanation: 'Random Access Memory (RAM) is volatile working memory.'
  },
  {
    id: 'cmp-02', section: 'A', subjectCategory: 'computer', minClass: 6, maxClass: 12,
    prompt: 'What does SQL stand for in database management?',
    options: ['Structured Query Language', 'Sequential Queue Logic', 'System Quality Link', 'Standard Query Layer'],
    correctIndex: 0,
    explanation: 'SQL is the standard language for querying and managing relational databases.'
  },
  {
    id: 'cmp-03', section: 'B', subjectCategory: 'computer', minClass: 7, maxClass: 12,
    prompt: 'Which OSI model layer is responsible for logical IP addressing and packet routing?',
    options: ['Network layer (Layer 3)', 'Transport layer (Layer 4)', 'Data Link layer (Layer 2)', 'Physical layer (Layer 1)'],
    correctIndex: 0,
    explanation: 'Routers operate at Layer 3 (Network layer) using IP addresses.'
  },
  {
    id: 'cmp-04', section: 'B', subjectCategory: 'computer', minClass: 8, maxClass: 12,
    prompt: 'What is the main purpose of a primary key in a relational database table?',
    options: [
      'Uniquely identify every row in the table',
      'Encrypt passwords automatically',
      'Sort text alphabetically by default',
      'Compress duplicate records'
    ],
    correctIndex: 0,
    explanation: 'A primary key enforces uniqueness and non-null identification per record.'
  },
  {
    id: 'cmp-05', section: 'C', subjectCategory: 'computer', minClass: 9, maxClass: 12,
    prompt: 'Which data structure follows the LIFO (Last In, First Out) principle?',
    options: ['Stack', 'Queue', 'Linked List', 'Hash Map'], correctIndex: 0,
    explanation: 'The last element pushed onto a stack is the first element popped off.'
  },
  {
    id: 'cmp-06', section: 'C', subjectCategory: 'computer', minClass: 8, maxClass: 12,
    prompt: 'Which HTTP status code indicates a resource was not found on the server?',
    options: ['404', '200', '301', '500'], correctIndex: 0,
    explanation: '404 Not Found signifies the requested URL does not match a resource.'
  },
  {
    id: 'cmp-07', section: 'D', subjectCategory: 'computer', minClass: 10, maxClass: 12,
    prompt: 'What is the worst-case time complexity of binary search on a sorted array of n elements?',
    options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], correctIndex: 0,
    explanation: 'Each comparison halves the remaining search space, giving logarithmic time.'
  },
  {
    id: 'cmp-08', section: 'D', subjectCategory: 'computer', minClass: 10, maxClass: 12,
    prompt: 'Which security practice protects SQL queries from injection attacks?',
    options: ['Parameterized queries / prepared statements', 'Storing SQL in HTML comments', 'Using longer table names', 'Disabling HTTPS'],
    correctIndex: 0,
    explanation: 'Prepared statements separate SQL code structure from user-supplied data.'
  },
  {
    id: 'cmp-09', section: 'A', subjectCategory: 'computer', minClass: 6, maxClass: 12,
    prompt: 'What protocol secures web traffic with TLS encryption on port 443?',
    options: ['HTTPS', 'HTTP', 'FTP', 'Telnet'], correctIndex: 0,
    explanation: 'HTTPS runs HTTP over TLS encryption to protect confidentiality and integrity.'
  },
  {
    id: 'cmp-10', section: 'B', subjectCategory: 'computer', minClass: 8, maxClass: 12,
    prompt: 'Which device connects different networks together and forwards packets based on routing tables?',
    options: ['Router', 'Repeater', 'Hub', 'Keyboard'], correctIndex: 0,
    explanation: 'Routers connect distinct subnets and determine optimal packet paths.'
  },
  {
    id: 'cmp-11', section: 'C', subjectCategory: 'computer', minClass: 9, maxClass: 12,
    prompt: 'According to De Morgan’s Law, ¬(A ∧ B) is logically equivalent to:',
    options: ['(¬A) ∨ (¬B)', '(¬A) ∧ (¬B)', 'A ∨ B', '¬A ∧ B'], correctIndex: 0,
    explanation: 'Negating a conjunction yields the disjunction of the negated terms.'
  },
  {
    id: 'cmp-12', section: 'D', subjectCategory: 'computer', minClass: 11, maxClass: 12,
    prompt: 'In relational normalization, a table is in Third Normal Form (3NF) when it is in 2NF and has no:',
    options: ['Transitive functional dependencies', 'Foreign keys', 'Numeric columns', 'Composite indexes'],
    correctIndex: 0,
    explanation: '3NF removes non-key attributes depending on other non-key attributes.'
  },

  // ==================== ENGLISH ====================
  {
    id: 'eng-01', section: 'A', subjectCategory: 'english', minClass: 1, maxClass: 12,
    prompt: 'Choose the correct passive voice form of: “The students completed the project.”',
    options: [
      'The project was completed by the students.',
      'The project is completed by the students.',
      'The project has completed the students.',
      'The project were completed by the students.'
    ],
    correctIndex: 0,
    explanation: 'Past simple active converts to “was/were + past participle”.'
  },
  {
    id: 'eng-02', section: 'A', subjectCategory: 'english', minClass: 3, maxClass: 12,
    prompt: 'Which word is a synonym for “resilient”?',
    options: ['Adaptable', 'Fragile', 'Reluctant', 'Obscure'], correctIndex: 0,
    explanation: 'Resilient means able to recover quickly or adapt under pressure.'
  },
  {
    id: 'eng-03', section: 'B', subjectCategory: 'english', minClass: 5, maxClass: 12,
    prompt: 'Select the grammatically correct sentence:',
    options: [
      'Neither the teacher nor the students were late.',
      'Neither the teacher nor the students was late.',
      'Neither the teacher or the students were late.',
      'Neither the teacher nor the students is late.'
    ],
    correctIndex: 0,
    explanation: 'With “neither…nor”, the verb agrees with the nearer subject (“students” → plural).'
  },
  {
    id: 'eng-04', section: 'B', subjectCategory: 'english', minClass: 6, maxClass: 12,
    prompt: 'Choose the correct question tag: “She hardly ever misses morning assembly, _____?”',
    options: ['does she', 'doesn’t she', 'did she', 'is she'], correctIndex: 0,
    explanation: '“Hardly ever” carries a negative sense, so it takes a positive tag (“does she”).'
  },
  {
    id: 'eng-05', section: 'C', subjectCategory: 'english', minClass: 7, maxClass: 12,
    prompt: 'Convert into indirect speech: He said, “I have been studying since dawn.”',
    options: [
      'He said that he had been studying since dawn.',
      'He said that he has been studying since dawn.',
      'He said that he was studying since dawn.',
      'He said that he studied since dawn.'
    ],
    correctIndex: 0,
    explanation: 'Present perfect continuous shifts back to past perfect continuous in reported speech.'
  },
  {
    id: 'eng-06', section: 'C', subjectCategory: 'english', minClass: 8, maxClass: 12,
    prompt: 'Identify the literary device in: “The Himalayan wind whispered across the silent valley.”',
    options: ['Personification', 'Oxymoron', 'Alliteration', 'Hyperbole'], correctIndex: 0,
    explanation: 'Giving a human action (“whispered”) to wind is personification.'
  },
  {
    id: 'eng-07', section: 'D', subjectCategory: 'english', minClass: 9, maxClass: 12,
    prompt: 'Complete the third conditional sentence: “If they had checked the barometer earlier, they _____ the storm.”',
    options: ['would have avoided', 'will avoid', 'would avoid', 'had avoided'], correctIndex: 0,
    explanation: 'Third conditional pattern: If + past perfect, … would have + past participle.'
  },
  {
    id: 'eng-08', section: 'D', subjectCategory: 'english', minClass: 9, maxClass: 12,
    prompt: 'Which sentence uses the preposition correctly?',
    options: [
      'The committee consists of seven educators.',
      'The committee consists with seven educators.',
      'The committee consists in seven educators.',
      'The committee consists about seven educators.'
    ],
    correctIndex: 0,
    explanation: '“Consist of” correctly expresses composition.'
  },
  {
    id: 'eng-09', section: 'A', subjectCategory: 'english', minClass: 1, maxClass: 8,
    prompt: 'Which of the following is an abstract noun?',
    options: ['Honesty', 'Mountain', 'River', 'Notebook'], correctIndex: 0,
    explanation: 'Honesty names a quality/concept rather than a physical object.'
  },
  {
    id: 'eng-10', section: 'B', subjectCategory: 'english', minClass: 6, maxClass: 12,
    prompt: 'Choose the antonym of “scarce”:',
    options: ['Abundant', 'Rare', 'Limited', 'Minimal'], correctIndex: 0,
    explanation: 'Abundant means plentiful, opposite of scarce.'
  },
  {
    id: 'eng-11', section: 'C', subjectCategory: 'english', minClass: 8, maxClass: 12,
    prompt: 'Fill in the correct article: “Kathmandu is situated in _____ valley surrounded by hills.”',
    options: ['a', 'an', 'the only', 'no article'], correctIndex: 0,
    explanation: '“Valley” begins with a consonant sound and is introduced generally here.'
  },
  {
    id: 'eng-12', section: 'D', subjectCategory: 'english', minClass: 10, maxClass: 12,
    prompt: 'In academic writing, a thesis statement primarily serves to:',
    options: [
      'State the central claim and direction of the essay',
      'List all bibliographic references',
      'Repeat the title word for word',
      'Provide casual anecdotes unrelated to the topic'
    ],
    correctIndex: 0,
    explanation: 'The thesis statement anchors an argument by declaring the main position.'
  },

  // ==================== NEPALI (DEVANAGARI) ====================
  {
    id: 'nep-01', section: 'A', subjectCategory: 'nepali', minClass: 1, maxClass: 12,
    prompt: '‘आदिकवि’ भानुभक्त आचार्यको प्रमुख कृति कुन हो?',
    options: ['रामायण', 'मुनामदन', 'गौरी', 'शिरिषको फूल'], correctIndex: 0,
    explanation: 'भानुभक्त आचार्यले संस्कृत रामायणलाई नेपाली भाषामा अनुवाद गरेका थिए।'
  },
  {
    id: 'nep-02', section: 'A', subjectCategory: 'nepali', minClass: 3, maxClass: 12,
    prompt: 'नेपाली वर्णमालामा ‘क’ देखि ‘म’ सम्मका व्यञ्जन वर्णलाई के भनिन्छ?',
    options: ['स्पर्श व्यञ्जन', 'अन्तःस्थ व्यञ्जन', 'ऊष्म व्यञ्जन', 'स्वर वर्ण'], correctIndex: 0,
    explanation: 'क, च, ट, त, प वर्गका २५ वर्णलाई स्पर्श व्यञ्जन भनिन्छ।'
  },
  {
    id: 'nep-03', section: 'B', subjectCategory: 'nepali', minClass: 4, maxClass: 12,
    prompt: '‘मुनामदन’ खण्डकाव्यका लेखक को हुन्?',
    options: ['लक्ष्मीप्रसाद देवकोटा', 'लेखनाथ पौड्याल', 'माधवप्रसाद घिमिरे', 'पारिजात'], correctIndex: 0,
    explanation: 'महाकवि लक्ष्मीप्रसाद देवकोटाद्वारा रचित लोकप्रिय खण्डकाव्य मुनामदन हो।'
  },
  {
    id: 'nep-04', section: 'B', subjectCategory: 'nepali', minClass: 5, maxClass: 12,
    prompt: '‘हिमाल’ शब्दको पर्यायवाची शब्द कुन हो?',
    options: ['गिरिराज', 'सागर', 'अरण्य', 'पवन'], correctIndex: 0,
    explanation: 'पर्वतराज/गिरिराज/शैल हिमालका पर्यायवाची शब्द हुन्।'
  },
  {
    id: 'nep-05', section: 'C', subjectCategory: 'nepali', minClass: 6, maxClass: 12,
    prompt: '‘अध्ययन’ शब्दको सही सन्धिविच्छेद कुन हो?',
    options: ['अधि + अयन', 'अध + ययन', 'अधि + आयन', 'अध्या + अन'], correctIndex: 0,
    explanation: 'यण् सन्धिअनुसार इ + अ = य भई ‘अध्ययन’ बन्दछ।'
  },
  {
    id: 'nep-06', section: 'C', subjectCategory: 'nepali', minClass: 7, maxClass: 12,
    prompt: '‘रामले किताब पढ्यो।’ यस वाक्यमा ‘रामले’ कुन कारक हो?',
    options: ['कर्ता कारक', 'कर्म कारक', 'करण कारक', 'सम्प्रदान कारक'], correctIndex: 0,
    explanation: 'काम गर्ने मुख्य व्यक्तिलाई बुझाउने ‘ले’ विभक्तियुक्त पद कर्ता कारक हो।'
  },
  {
    id: 'nep-07', section: 'D', subjectCategory: 'nepali', minClass: 8, maxClass: 12,
    prompt: '‘आकाशपाताल जोड्नु’ उखान/टुक्काको सही अर्थ के हो?',
    options: ['असम्भव कुरा गर्नु', 'धेरै मेहनत गर्नु', 'मित्रता कायम गर्नु', 'चुपचाप बस्नु'], correctIndex: 0,
    explanation: '‘आकाशपाताल जोड्नु’ भन्नाले असम्भव र अत्युक्तिपूर्ण कुरा गर्नु भन्ने बुझिन्छ।'
  },
  {
    id: 'nep-08', section: 'D', subjectCategory: 'nepali', minClass: 9, maxClass: 12,
    prompt: '‘शिरिषको फूल’ उपन्यासकी लेखक को हुन्?',
    options: ['पारिजात (विष्णुकुमारी वाइबा)', 'देवकुमारी थापा', 'बानीरा गिरी', 'झमक घिमिरे'], correctIndex: 0,
    explanation: 'मदन पुरस्कार विजेता उपन्यास ‘शिरिषको फूल’ पारिजातको चर्चित कृति हो।'
  },
  {
    id: 'nep-09', section: 'A', subjectCategory: 'nepali', minClass: 2, maxClass: 12,
    prompt: '‘उज्यालो’ शब्दको विपरीतार्थक (विलोम) शब्द कुन हो?',
    options: ['अँध्यारो', 'चम्किलो', 'सफा', 'सुन्दर'], correctIndex: 0,
    explanation: 'उज्यालोको विपरीत अर्थ अँध्यारो हुन्छ।'
  },
  {
    id: 'nep-10', section: 'B', subjectCategory: 'nepali', minClass: 6, maxClass: 12,
    prompt: '‘मातृभूमि’ शब्दमा कुन समास प्रयोग भएको छ?',
    options: ['तत्पुरुष समास', 'द्वन्द्व समास', 'द्विगु समास', 'अव्ययीभाव समास'], correctIndex: 0,
    explanation: '‘माताको भूमि’ विग्रह हुँदा षष्ठी तत्पुरुष समास हुन्छ।'
  },
  {
    id: 'nep-11', section: 'C', subjectCategory: 'nepali', minClass: 8, maxClass: 12,
    prompt: '“नेपालमा सगरमाथा अवस्थित छ।” यो कुन कालको वाक्य हो?',
    options: ['सामान्य वर्तमान काल', 'भूतकाल', 'भविष्यत् काल', 'अपूर्ण भूतकाल'], correctIndex: 0,
    explanation: 'यथार्थ र स्थायी सत्य जनाउने क्रिया ‘छ’ सामान्य वर्तमान काल हो।'
  },
  {
    id: 'nep-12', section: 'D', subjectCategory: 'nepali', minClass: 9, maxClass: 12,
    prompt: '“जीवन काँडा कि फूल” कृतिका लागि मदन पुरस्कार पाउने स्रष्टा को हुन्?',
    options: ['झमक घिमिरे', 'सीता पाण्डे', 'पद्मावती सिंह', 'माया ठकुरी'], correctIndex: 0,
    explanation: 'झमक घिमिरेले आत्मकथात्मक कृति ‘जीवन काँडा कि फूल’ बाट मदन पुरस्कार पाएकी थिइन्।'
  },

  // ==================== GK & HISTORY OF NEPAL ====================
  {
    id: 'gk-01', section: 'A', subjectCategory: 'gk_nepal', minClass: 1, maxClass: 12,
    prompt: 'Who is revered as the unifier of modern Nepal?',
    options: ['King Prithvi Narayan Shah', 'King Tribhuvan', 'King Mahendra', 'Jung Bahadur Rana'],
    correctIndex: 0,
    explanation: 'Prithvi Narayan Shah launched the unification campaign from Gorkha in the 18th century.'
  },
  {
    id: 'gk-02', section: 'A', subjectCategory: 'gk_nepal', minClass: 1, maxClass: 12,
    prompt: 'What is the officially surveyed elevation of Mount Everest (Sagarmatha)?',
    options: ['8,848.86 meters', '8,844.43 meters', '8,586 meters', '8,611 meters'],
    correctIndex: 0,
    explanation: 'Jointly announced by Nepal and China in December 2020 as 8,848.86 m.'
  },
  {
    id: 'gk-03', section: 'A', subjectCategory: 'gk_nepal', minClass: 3, maxClass: 12,
    prompt: 'On which date was the current Constitution of Nepal promulgated?',
    options: ['20 September 2015 (3 Ashoj 2072 BS)', '15 May 2008', '19 February 1951', '9 November 1990'],
    correctIndex: 0,
    explanation: 'Nepal’s federal democratic republican constitution was promulgated on 3 Ashoj 2072 BS.'
  },
  {
    id: 'gk-04', section: 'B', subjectCategory: 'gk_nepal', minClass: 5, maxClass: 12,
    prompt: 'Which ancient Lichchhavi king is famous for building the Kailashkut Bhawan palace?',
    options: ['Amshuverma', 'Manadeva', 'Jayasthiti Malla', 'Pratap Malla'],
    correctIndex: 0,
    explanation: 'Amshuverma commissioned Kailashkut Bhawan, praised by Xuanzang.'
  },
  {
    id: 'gk-05', section: 'B', subjectCategory: 'gk_nepal', minClass: 4, maxClass: 12,
    prompt: 'How many federal provinces and districts are there in Nepal?',
    options: ['7 provinces and 77 districts', '5 regions and 75 districts', '7 provinces and 75 districts', '8 provinces and 77 districts'],
    correctIndex: 0,
    explanation: 'Under the 2015 Constitution, Nepal has 7 provinces and 77 districts.'
  },
  {
    id: 'gk-06', section: 'B', subjectCategory: 'gk_nepal', minClass: 4, maxClass: 12,
    prompt: 'Which is the largest natural lake in Nepal by surface area?',
    options: ['Rara Lake', 'Phewa Lake', 'Tilicho Lake', 'Phoksundo Lake'],
    correctIndex: 0,
    explanation: 'Rara Lake in Mugu district (Karnali Province) is Nepal’s largest lake.'
  },
  {
    id: 'gk-07', section: 'C', subjectCategory: 'gk_nepal', minClass: 6, maxClass: 12,
    prompt: 'Which treaty signed in 1816 ended the Anglo-Nepalese War?',
    options: ['Treaty of Sugauli', 'Treaty of Betrawati', 'Treaty of Thapathali', 'Treaty of Titalia'],
    correctIndex: 0,
    explanation: 'The Treaty of Sugauli (signed 1815, ratified March 1816) concluded the Anglo-Nepalese War.'
  },
  {
    id: 'gk-08', section: 'C', subjectCategory: 'gk_nepal', minClass: 6, maxClass: 12,
    prompt: 'Which river is known as the longest river flowing within Nepal?',
    options: ['Karnali', 'Koshi', 'Gandaki', 'Bagmati'], correctIndex: 0,
    explanation: 'The Karnali River stretches about 507 km inside Nepal.'
  },
  {
    id: 'gk-09', section: 'D', subjectCategory: 'gk_nepal', minClass: 7, maxClass: 12,
    prompt: 'Which Malla king codified social reforms, standardized weights/measures, and established legal statutes in Kathmandu Valley?',
    options: ['Jayasthiti Malla', 'Bhupatindra Malla', 'Siddhinarasingh Malla', 'Yaksha Malla'],
    correctIndex: 0,
    explanation: 'Jayasthiti Malla is renowned for legal, guild, and land-measurement reforms in the 14th century.'
  },
  {
    id: 'gk-10', section: 'D', subjectCategory: 'gk_nepal', minClass: 8, maxClass: 12,
    prompt: 'In which year BS did the Kot Massacre occur, initiating 104 years of Rana autocracy?',
    options: ['1903 BS (1846 AD)', '1910 BS (1853 AD)', '1863 BS (1806 AD)', '2007 BS (1951 AD)'],
    correctIndex: 0,
    explanation: 'The Kot Massacre took place in 1903 BS (September 1846 AD), bringing Jung Bahadur Rana to power.'
  },
  {
    id: 'gk-11', section: 'A', subjectCategory: 'gk_nepal', minClass: 1, maxClass: 12,
    prompt: 'Which flower is the national flower of Nepal?',
    options: ['Rhododendron (Laliguras)', 'Lotus', 'Marigold', 'Jasmine'], correctIndex: 0,
    explanation: 'Rhododendron arboreum (Laliguras) is Nepal’s national flower.'
  },
  {
    id: 'gk-12', section: 'C', subjectCategory: 'gk_nepal', minClass: 5, maxClass: 12,
    prompt: 'Where was Siddhartha Gautama (Lord Buddha) born?',
    options: ['Lumbini, Rupandehi', 'Kapilvastu, Palpa', 'Janakpur, Dhanusha', 'Swayambhunath, Kathmandu'],
    correctIndex: 0,
    explanation: 'Lumbini in Rupandehi District is a UNESCO World Heritage Site and Buddha’s birthplace.'
  },
  {
    id: 'gk-13', section: 'D', subjectCategory: 'gk_nepal', minClass: 8, maxClass: 12,
    prompt: 'When did Nepal’s Federal Parliament officially abolish the 240-year-old monarchy and declare a republic?',
    options: ['28 May 2008 (15 Jestha 2065 BS)', '24 April 2006', '20 September 2015', '1 June 2001'],
    correctIndex: 0,
    explanation: 'The Constituent Assembly’s first sitting declared Nepal a Federal Democratic Republic on 15 Jestha 2065 BS.'
  },
  {
    id: 'gk-14', section: 'B', subjectCategory: 'gk_nepal', minClass: 5, maxClass: 12,
    prompt: 'How many UNESCO World Heritage Sites are designated in Nepal?',
    options: ['4 sites (2 cultural, 2 natural)', '2 sites', '7 sites', '10 sites'],
    correctIndex: 0,
    explanation: 'Nepal has Kathmandu Valley, Lumbini (cultural), plus Chitwan and Sagarmatha National Parks (natural).'
  },

  // ==================== SOCIAL STUDIES / HEALTH / ECONOMICS / ACCOUNTANCY ====================
  {
    id: 'soc-01', section: 'A', subjectCategory: 'social', minClass: 4, maxClass: 10,
    prompt: 'Which tier of government sits closest to citizens under Nepal’s federal system?',
    options: ['Local government (Municipalities & Rural Municipalities)', 'Federal government', 'Provincial government', 'Supreme Court'],
    correctIndex: 0,
    explanation: 'Nepal’s 753 local levels deliver frontline civic services.'
  },
  {
    id: 'soc-02', section: 'B', subjectCategory: 'social', minClass: 6, maxClass: 10,
    prompt: 'Which geographic belt of Nepal contains the fertile plains known as the “granary of Nepal”?',
    options: ['Terai region', 'Himalayan region', 'High Hilly region', 'Trans-Himalayan valley'],
    correctIndex: 0,
    explanation: 'The southern alluvial plains of the Terai produce the majority of Nepal’s rice and wheat.'
  },
  {
    id: 'soc-03', section: 'C', subjectCategory: 'social', minClass: 7, maxClass: 10,
    prompt: 'What is the primary purpose of fundamental rights guaranteed by Part 3 of Nepal’s Constitution?',
    options: [
      'Protect citizens’ dignity, freedom, and equality from arbitrary state action',
      'Limit voting only to urban residents',
      'Replace local judicial committees',
      'Centralize tax revenue entirely'
    ],
    correctIndex: 0,
    explanation: 'Fundamental rights (Articles 16–46) safeguard liberty, equality, education, and justice.'
  },
  {
    id: 'soc-04', section: 'D', subjectCategory: 'social', minClass: 8, maxClass: 10,
    prompt: 'Which regional organization has its permanent Secretariat located in Kathmandu, Nepal?',
    options: ['SAARC', 'ASEAN', 'European Union', 'African Union'], correctIndex: 0,
    explanation: 'The SAARC Secretariat was established in Kathmandu in 1987.'
  },
  {
    id: 'hpe-01', section: 'A', subjectCategory: 'health', minClass: 4, maxClass: 10,
    prompt: 'Which macronutrient is the body’s primary immediate source of energy?',
    options: ['Carbohydrates', 'Vitamins', 'Minerals', 'Water'], correctIndex: 0,
    explanation: 'Carbohydrates break down into glucose to fuel cellular respiration.'
  },
  {
    id: 'hpe-02', section: 'B', subjectCategory: 'health', minClass: 6, maxClass: 10,
    prompt: 'Oral Rehydration Solution (ORS) is primarily used to prevent fatal dehydration during:',
    options: ['Acute diarrhea', 'Fractures', 'Sprains', 'Vision impairment'], correctIndex: 0,
    explanation: 'ORS replenishes essential water, sodium, and potassium lost through diarrhea.'
  },
  {
    id: 'hpe-03', section: 'C', subjectCategory: 'health', minClass: 7, maxClass: 10,
    prompt: 'Which indicator measures the average number of children born per woman over her lifetime?',
    options: ['Total Fertility Rate (TFR)', 'Crude Death Rate', 'Infant Mortality Rate', 'Dependency Ratio'],
    correctIndex: 0,
    explanation: 'TFR estimates average lifetime births per woman under current age-specific fertility rates.'
  },
  {
    id: 'eco-01', section: 'A', subjectCategory: 'economics', minClass: 9, maxClass: 12,
    prompt: 'According to the Law of Demand, when the price of a normal good rises (ceteris paribus), quantity demanded:',
    options: ['Decreases', 'Increases', 'Doubles', 'Becomes infinite'], correctIndex: 0,
    explanation: 'Price and quantity demanded move inversely when other factors remain constant.'
  },
  {
    id: 'eco-02', section: 'B', subjectCategory: 'economics', minClass: 9, maxClass: 12,
    prompt: 'Which central bank regulates monetary policy and issues currency in Nepal?',
    options: ['Nepal Rastra Bank', 'Rastriya Banijya Bank', 'Agricultural Development Bank', 'Nepal Bank Limited'],
    correctIndex: 0,
    explanation: 'Established in 1956, Nepal Rastra Bank is Nepal’s central monetary authority.'
  },
  {
    id: 'eco-03', section: 'C', subjectCategory: 'economics', minClass: 9, maxClass: 12,
    prompt: 'GDP (Gross Domestic Product) measures:',
    options: [
      'Total market value of final goods and services produced inside a country in a year',
      'Total government tax debt only',
      'Only agricultural export value',
      'Cash held in household savings'
    ],
    correctIndex: 0,
    explanation: 'GDP counts final domestic output within a given period.'
  },
  {
    id: 'acc-01', section: 'A', subjectCategory: 'accountancy', minClass: 9, maxClass: 12,
    prompt: 'Which equation represents the fundamental accounting identity?',
    options: ['Assets = Liabilities + Equity', 'Assets + Liabilities = Equity', 'Profit = Assets − Liabilities', 'Cash = Revenue + Expenses'],
    correctIndex: 0,
    explanation: 'Every double-entry transaction preserves Assets = Liabilities + Owner’s Equity.'
  },
  {
    id: 'acc-02', section: 'B', subjectCategory: 'accountancy', minClass: 9, maxClass: 12,
    prompt: 'A trial balance is primarily prepared to verify:',
    options: [
      'Arithmetical accuracy of debit and credit ledger postings',
      'Market share against competitors',
      'Future tax rates',
      'Employee attendance'
    ],
    correctIndex: 0,
    explanation: 'If total debits equal total credits, posting arithmetic is internally consistent.'
  },
];

const ALL_RAW_QUESTIONS: RawItem[] = [...RAW_QUESTIONS, ...EXTRA_NEB_QUESTIONS];

export function getAllBuiltInQuestions(): MCQQuestion[] {
  return ALL_RAW_QUESTIONS.map((q) => ({
    ...q,
    sectionTitle: SECTION_TITLES[q.section],
    marks: 1,
  }));
}

export function getCuratedQuestionsForCategory(
  category: MCQQuestion['subjectCategory'],
  classLevel: number
): MCQQuestion[] {
  let pool = ALL_RAW_QUESTIONS.filter(
    (q) =>
      q.subjectCategory === category &&
      classLevel >= q.minClass - 2 &&
      classLevel <= q.maxClass + 2
  );

  if (pool.length < 10) {
    pool = ALL_RAW_QUESTIONS.filter((q) => q.subjectCategory === category);
  }

  return pool.map((q) => ({
    ...q,
    sectionTitle: SECTION_TITLES[q.section],
    marks: 1,
  }));
}
