# Sec 3 G3 Chemistry end-of-year style content.
from render_sci import M, S, p
SEP, KPT = 'sec-1-chemistry:separation-techniques', 'sec-1-chemistry:particle-model-states'
ATOM, BOND, FORM, MOLE, ACID = 'sec-3-chemistry:atomic-structure-periodic-table', 'sec-3-chemistry:chemical-bonding', 'sec-3-chemistry:formulae-equations', 'sec-3-chemistry:the-mole', 'sec-3-chemistry:acids-bases-salts'
DATA = ('<b>Data you may need</b><br>Relative atomic masses (A<sub>r</sub>): H 1, C 12, N 14, O 16, Na 23, Mg 24, Al 27, S 32, Cl 35.5, Ca 40, Fe 56, Cu 64, Ba 137.<br>'
        'One mole of any gas occupies 24 dm³ at room temperature and pressure (r.t.p.).')

MCQ = [
 M('Experimental chemistry', SEP, 'Ammonia is less dense than air and very soluble in water. How should it be collected?', ['over water', 'by downward delivery', 'by upward delivery', 'in an open beaker'], 'C', 'A gas less dense than air rises into an inverted gas jar (upward delivery).'),
 M('Experimental chemistry', SEP, 'Which substance is used to dry ammonia gas?', ['concentrated sulfuric acid', 'calcium oxide', 'water', 'dilute hydrochloric acid'], 'B', 'Ammonia is alkaline and would react with acidic drying agents.'),
 M('Separation techniques', SEP, 'How can salt be obtained from a mixture of salt and sand?', ['add water, filter, evaporate the filtrate', 'add water, evaporate, filter', 'heat the mixture strongly', 'use a magnet'], 'A', 'Salt dissolves; sand is filtered off; salt is recovered from the filtrate.'),
 M('Separation techniques', SEP, 'Which method separates ethanol from a mixture of ethanol and water?', ['filtration', 'crystallisation', 'fractional distillation', 'chromatography'], 'C', 'The two liquids are miscible but have different boiling points.'),
 M('Kinetic particle theory', KPT, 'A substance melts at −7 °C and boils at 59 °C. What is its state at 25 °C?', ['solid', 'liquid', 'gas', 'a mixture of solid and liquid'], 'B', '25 °C lies between the melting and boiling points.'),
 M('Kinetic particle theory', KPT, 'Why does the temperature of a liquid stay constant while it boils?', ['No energy is being supplied.', 'The energy is used to overcome the forces of attraction between particles.', 'The particles stop moving.', 'The particles become smaller.'], 'B', 'Energy separates the particles instead of increasing their kinetic energy.'),
 M('Atomic structure', ATOM, 'An atom has 17 protons and 18 neutrons. What is its nucleon number?', ['17', '18', '35', '52'], 'C', '17 + 18 = 35.'),
 M('Atomic structure', ATOM, 'How many electrons are in an aluminium ion, Al<sup>3+</sup>? (proton number of Al = 13)', ['3', '10', '13', '16'], 'B', '13 − 3 = 10.'),
 M('Relative atomic mass', ATOM, 'Chlorine is 75% chlorine-35 and 25% chlorine-37. What is its relative atomic mass?', ['35.0', '35.5', '36.0', '36.5'], 'B', '(0.75 × 35) + (0.25 × 37) = 35.5.'),
 M('Periodic table', ATOM, 'Why are the noble gases unreactive?', ['They are gases.', 'Their atoms have full outer electron shells.', 'They have no electrons.', 'They have a large number of protons.'], 'B', 'A full (stable) outer shell means they do not need to lose, gain or share electrons.'),
 M('Ionic bonding', BOND, 'What is the formula of the compound formed between sodium and oxygen?', ['NaO', 'Na<sub>2</sub>O', 'NaO<sub>2</sub>', 'Na<sub>2</sub>O<sub>2</sub>'], 'B', 'Two Na<sup>+</sup> ions balance one O<sup>2−</sup> ion.'),
 M('Covalent bonding', BOND, 'How many pairs of electrons are shared in a molecule of methane, CH<sub>4</sub>?', ['1', '2', '4', '8'], 'C', 'Carbon forms one single bond with each of the four hydrogen atoms.'),
 M('Structure and properties', BOND, 'Which properties are typical of a simple molecular substance?', ['high melting point, conducts when molten', 'low melting point, does not conduct electricity', 'high melting point, conducts when solid', 'low melting point, conducts when solid'], 'B', 'Weak intermolecular forces; no mobile charged particles.'),
 M('Structure and properties', BOND, 'Why is diamond very hard?', ['It contains delocalised electrons.', 'Each carbon atom is covalently bonded to four others in a giant structure.', 'It is made of small molecules.', 'It has ionic bonds.'], 'B', 'Many strong covalent bonds must be broken.'),
 M('Metallic bonding', BOND, 'Which describes metallic bonding?', ['shared pairs of electrons between atoms', 'attraction between oppositely charged ions', 'a lattice of positive ions in a sea of delocalised electrons', 'weak forces between molecules'], 'C', 'The electrostatic attraction between the ions and the electrons holds the metal together.'),
 M('Chemical formulae', FORM, 'What is the formula of calcium nitrate?', ['CaNO<sub>3</sub>', 'Ca(NO<sub>3</sub>)<sub>2</sub>', 'Ca<sub>2</sub>NO<sub>3</sub>', 'Ca(NO<sub>2</sub>)<sub>3</sub>'], 'B', 'Ca<sup>2+</sup> needs two NO<sub>3</sub><sup>−</sup> ions.'),
 M('Chemical equations', FORM, 'Which numbers balance the equation __Al + __O<sub>2</sub> → __Al<sub>2</sub>O<sub>3</sub>?', ['2, 3, 1', '4, 3, 2', '2, 1, 1', '4, 6, 2'], 'B', '4Al + 3O<sub>2</sub> → 2Al<sub>2</sub>O<sub>3</sub>.'),
 M('Ionic equations', FORM, 'What is the ionic equation for the neutralisation of an acid by an alkali?', ['H<sup>+</sup> + OH<sup>−</sup> → H<sub>2</sub>O', 'Na<sup>+</sup> + Cl<sup>−</sup> → NaCl', 'H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O', '2H<sup>+</sup> + O<sup>2−</sup> → H<sub>2</sub>O'], 'A', 'The spectator ions cancel out.'),
 M('The mole', MOLE, 'What is the relative formula mass of ammonium sulfate, (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>?', ['114', '118', '132', '150'], 'C', '2(14 + 4) + 32 + 64 = 132.'),
 M('The mole', MOLE, 'What is the percentage by mass of nitrogen in ammonium nitrate, NH<sub>4</sub>NO<sub>3</sub> (M<sub>r</sub> = 80)?', ['17.5%', '35%', '50%', '60%'], 'B', '28 ÷ 80 × 100% = 35%.'),
 M('Empirical formula', MOLE, 'A compound contains 40.0% carbon, 6.7% hydrogen and 53.3% oxygen by mass. What is its empirical formula?', ['CHO', 'CH<sub>2</sub>O', 'C<sub>2</sub>H<sub>4</sub>O', 'CH<sub>3</sub>O'], 'B', 'Mole ratio C : H : O = 3.33 : 6.7 : 3.33 = 1 : 2 : 1.'),
 M('Molar gas volume', MOLE, 'How many moles of gas are in 1.2 dm³ at r.t.p.?', ['0.050', '0.50', '1.2', '28.8'], 'A', '1.2 ÷ 24 = 0.050 mol.'),
 M('Limiting reactant', MOLE, '0.10 mol of magnesium is added to 0.10 mol of hydrochloric acid. Mg + 2HCl → MgCl<sub>2</sub> + H<sub>2</sub>. What volume of hydrogen forms at r.t.p.?', ['0.60 dm³', '1.2 dm³', '2.4 dm³', '4.8 dm³'], 'B', 'HCl is limiting: 0.10 mol HCl gives 0.050 mol H<sub>2</sub> = 1.2 dm³.'),
 M('Acids', ACID, 'What are the products when an acid reacts with a carbonate?', ['salt and hydrogen', 'salt and water', 'salt, water and carbon dioxide', 'salt and oxygen'], 'C', 'The effervescence is carbon dioxide.'),
 M('pH', ACID, 'Universal Indicator turns purple in a solution. What is the pH and type of solution?', ['pH 1, strong acid', 'pH 5, weak acid', 'pH 7, neutral', 'pH 13, strong alkali'], 'D', 'Purple is the colour at the top of the pH scale.'),
 M('Acids', ACID, 'Which substance reacts with dilute hydrochloric acid to produce a gas that “pops” with a lighted splint?', ['copper', 'zinc', 'sodium hydroxide', 'copper(II) oxide'], 'B', 'Zinc gives hydrogen; copper does not react with dilute acids.'),
 M('Salts', ACID, 'Which salt is insoluble in water?', ['sodium nitrate', 'potassium sulfate', 'silver chloride', 'ammonium chloride'], 'C', 'All sodium, potassium, ammonium salts and nitrates are soluble; silver chloride is not.'),
 M('Qualitative analysis', ACID, 'Aqueous ammonia is added to a solution containing Cu<sup>2+</sup> ions until in excess. What is seen?', ['white precipitate, soluble in excess', 'light blue precipitate, dissolving in excess to give a dark blue solution', 'green precipitate, insoluble in excess', 'red-brown precipitate, insoluble in excess'], 'B', 'Copper(II) hydroxide dissolves in excess ammonia.'),
 M('Qualitative analysis', ACID, 'Which test identifies nitrate ions?', ['add acidified silver nitrate', 'add acidified barium nitrate', 'warm with aqueous sodium hydroxide and aluminium foil; test the gas with damp red litmus', 'add dilute acid and bubble the gas into limewater'], 'C', 'Nitrate is reduced to ammonia, which turns damp red litmus blue.'),
 M('Qualitative analysis', ACID, 'Dilute nitric acid and aqueous barium nitrate are added to a solution. A white precipitate forms. Which ion is present?', ['chloride', 'sulfate', 'carbonate', 'nitrate'], 'B', 'Barium sulfate is a white precipitate.'),
]

PART = '''<table class="dt"><tr><th>particle</th><th>protons</th><th>neutrons</th><th>electrons</th></tr>
<tr><td><sup>23</sup>Na</td><td>11</td><td></td><td></td></tr><tr><td><sup>32</sup>S<sup>2−</sup></td><td>16</td><td></td><td></td></tr><tr><td><sup>27</sup>Al<sup>3+</sup></td><td>13</td><td></td><td></td></tr></table>'''
QAT = '''<table class="dt"><tr><th>test</th><th>salt A</th><th>salt B</th><th>salt C</th></tr>
<tr><td style="text-align:left">add aqueous sodium hydroxide until in excess</td><td>white precipitate, soluble in excess</td><td>red-brown precipitate, insoluble in excess</td><td>no precipitate</td></tr>
<tr><td style="text-align:left">add aqueous ammonia until in excess</td><td>white precipitate, insoluble in excess</td><td>red-brown precipitate, insoluble in excess</td><td>no precipitate</td></tr>
<tr><td style="text-align:left">add dilute nitric acid, then aqueous silver nitrate</td><td>no change</td><td>white precipitate</td><td>no change</td></tr>
<tr><td style="text-align:left">add dilute nitric acid, then aqueous barium nitrate</td><td>white precipitate</td><td>no change</td><td>no change</td></tr>
<tr><td style="text-align:left">warm with aqueous sodium hydroxide and aluminium foil</td><td>no gas</td><td>no gas</td><td>gas turns damp red litmus blue</td></tr></table>'''

A = [
 S('Atomic structure', ATOM, '', [
   p('(a)', 'Define the term <i>nucleon number</i>.', 1, 8, 'The total number of protons and neutrons in the nucleus of an atom.', ''),
   p('(b)', 'Complete the table.' + PART, 3, 0, 'Na: 12 neutrons, 11 electrons; S²⁻: 16 neutrons, 18 electrons; Al³⁺: 14 neutrons, 10 electrons.', '1 mark per correct row'),
   p('(c)', 'Explain why isotopes of an element have the same chemical properties.', 2, 14, 'They have the same number of electrons; and the same electronic configuration (same number of outer electrons).', ''),
   p('(d)', 'Write the electronic configuration of the S<sup>2−</sup> ion.', 1, 6, '2.8.8', '')]),
 S('Ionic and covalent bonding', BOND, 'Sodium chloride and hydrogen chloride are both compounds of chlorine.', [
   p('(a)', 'Describe how an ionic bond forms between sodium and chlorine.', 3, 22, 'Each sodium atom loses its one outer electron to form Na⁺; each chlorine atom gains one electron to form Cl⁻; the oppositely charged ions are held together by strong electrostatic attraction.', ''),
   p('(b)', 'Explain why sodium chloride has a high melting point.', 2, 14, 'It has a giant ionic lattice; with strong electrostatic forces between many ions, needing a lot of energy to overcome.', ''),
   p('(c)', 'Explain why sodium chloride conducts electricity when molten but not when solid.', 2, 14, 'When solid the ions are held in fixed positions; when molten the ions are free to move and carry charge.', ''),
   p('(d)', 'State the type of bonding in hydrogen chloride.', 1, 6, 'Covalent', '')]),
 S('Mole calculations', MOLE, 'Magnesium burns in oxygen: 2Mg + O<sub>2</sub> → 2MgO. A student burns 0.48 g of magnesium.', [
   p('(a)', 'Calculate the number of moles of magnesium.', 1, 8, '0.020 mol', '0.48 ÷ 24'),
   p('(b)', 'Calculate the maximum mass of magnesium oxide formed.', 2, 14, '0.80 g', 'n(MgO) = 0.020 mol [M1]; 0.020 × 40 = 0.80 g [A1]'),
   p('(c)', 'Calculate the volume of oxygen used, at r.t.p.', 2, 14, '0.24 dm³', 'n(O₂) = 0.010 mol [M1]; 0.010 × 24 = 0.24 dm³ [A1]'),
   p('(d)', 'The student obtained 0.72 g of magnesium oxide. Calculate the percentage yield.', 2, 12, '90%', '0.72 ÷ 0.80 × 100% [M1] = 90% [A1]'),
   p('(e)', 'Suggest one reason why the yield is less than 100%.', 1, 8, 'Some white smoke (MgO) escaped when the lid was lifted / not all the magnesium reacted.', '')]),
 S('Formulae and concentration', MOLE, '', [
   p('(a)', '2.8 g of iron combines with 1.2 g of oxygen. Calculate the empirical formula of the oxide.', 3, 22, 'Fe₂O₃', 'Fe 2.8 ÷ 56 = 0.050, O 1.2 ÷ 16 = 0.075 [M1]; ratio 1 : 1.5 [M1]; Fe₂O₃ [A1]'),
   p('(b)', '4.0 g of sodium hydroxide is dissolved in water to make 250 cm³ of solution. Calculate its concentration in mol/dm³.', 2, 14, '0.40 mol/dm³', 'n = 4.0 ÷ 40 = 0.10 mol [M1]; 0.10 ÷ 0.250 = 0.40 mol/dm³ [A1]'),
   p('(c)', 'State the concentration of this solution in g/dm³.', 1, 6, '16 g/dm³', '4.0 ÷ 0.250'),
   p('(d)', 'Suggest why a volumetric flask is used to make this solution.', 1, 8, 'It measures the volume of the solution very accurately.', '')]),
 S('Preparing an insoluble salt', ACID, 'A student prepares a pure, dry sample of barium sulfate.', [
   p('(a)', 'Name two solutions she could mix.', 2, 10, 'Aqueous barium chloride (or barium nitrate); and aqueous sodium sulfate (or dilute sulfuric acid).', ''),
   p('(b)', 'Describe how she obtains pure, dry barium sulfate from the mixture.', 3, 22, 'Filter the mixture to collect the precipitate as the residue; wash it with distilled water; dry it between filter papers or in a warm oven.', ''),
   p('(c)', 'Write the ionic equation, with state symbols, for the formation of barium sulfate.', 2, 10, 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)', '1 mark equation; 1 mark state symbols'),
   p('(d)', 'Explain why this method cannot be used to prepare sodium sulfate.', 1, 8, 'Sodium sulfate is soluble, so it would not form a precipitate.', '')]),
 S('Acids and bases', ACID, '', [
   p('(a)', 'Write a word equation for the reaction of zinc with dilute sulfuric acid, and describe a test for the gas formed.', 2, 14, 'zinc + sulfuric acid → zinc sulfate + hydrogen; a lighted splint gives a “pop”.', ''),
   p('(b)', 'Explain why an acid shows its acidic properties only when water is present.', 1, 8, 'It ionises to form H⁺ ions only in water.', ''),
   p('(c)', 'Explain the difference between a strong acid and a weak acid.', 2, 14, 'A strong acid ionises completely in water; a weak acid ionises only partially.', ''),
   p('(d)', 'Name an oxide that reacts with both acids and alkalis.', 1, 6, 'Aluminium oxide / zinc oxide', '')]),
 S('Separation and purity', SEP, 'A mixture contains salt, sand and iron filings.', [
   p('(a)', 'Describe how to obtain a sample of each substance from the mixture.', 3, 24, 'Use a magnet to remove the iron filings; add water to dissolve the salt and filter to collect the sand; evaporate or crystallise the filtrate to obtain the salt.', ''),
   p('(b)', 'Suggest why crystallisation gives purer salt than evaporating to dryness.', 1, 8, 'Soluble impurities stay in the solution instead of being left with the salt.', ''),
   p('(c)', 'A liquid boils over the range 98 °C to 102 °C. What does this tell you about it?', 1, 8, 'It is impure (a pure substance has a fixed boiling point).', ''),
   p('(d)', 'State the purpose of the fractionating column in fractional distillation.', 1, 8, 'It separates the vapours: the liquid with the lower boiling point reaches the top first.', '')]),
 S('Data-based question: identifying salts', ACID, 'A student tests three salts, A, B and C. Her results are shown below.' + QAT, [
   p('(a)', 'Identify the cation in A.', 1, 6, 'Aluminium ion, Al³⁺', 'Not Zn²⁺, which dissolves in excess ammonia'),
   p('(b)', 'Identify the anion in A.', 1, 6, 'Sulfate ion, SO₄²⁻', ''),
   p('(c)', 'Name salt B.', 2, 8, 'Iron(III) chloride', '1 mark iron(III); 1 mark chloride'),
   p('(d)', 'Write the ionic equation for the reaction of B with aqueous sodium hydroxide.', 2, 10, 'Fe³⁺(aq) + 3OH⁻(aq) → Fe(OH)₃(s)', ''),
   p('(e)', 'Identify the anion in C, and suggest why the tests do not identify its cation.', 2, 14, 'Nitrate, NO₃⁻; the cation forms no precipitate with NaOH or NH₃ (e.g. sodium or potassium), so it cannot be identified by these tests.', ''),
   p('(f)', 'Explain why dilute nitric acid is added before aqueous silver nitrate.', 1, 8, 'To remove carbonate ions, which would also give a precipitate.', ''),
   p('(g)', 'Describe a test to show that a solution contains Zn<sup>2+</sup> and not Al<sup>3+</sup>.', 1, 8, 'Add aqueous ammonia in excess: the white precipitate dissolves for Zn²⁺ but not for Al³⁺.', '')]),
]
B = [
 S('Titration', MOLE, '', [
   p('(a)', 'Describe how to carry out a titration to find the volume of dilute sulfuric acid needed to neutralise 25.0 cm³ of aqueous sodium hydroxide.', 4, 30, 'Use a pipette to transfer 25.0 cm³ of NaOH into a conical flask and add a few drops of indicator (e.g. methyl orange); fill a burette with the acid and record the initial reading; add the acid while swirling, dropwise near the end-point, until the indicator just changes colour; record the final reading and repeat until consistent results (within 0.10 cm³) are obtained.', '1 mark each point'),
   p('(b)', '18.75 cm³ of sulfuric acid neutralises 25.0 cm³ of 0.150 mol/dm³ sodium hydroxide. 2NaOH + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O. Calculate the concentration of the acid.', 3, 22, '0.100 mol/dm³', 'n(NaOH) = 0.00375 [M1]; n(H₂SO₄) = 0.001875 [M1]; 0.001875 ÷ 0.01875 = 0.100 mol/dm³ [A1]'),
   p('(c)', 'Calculate the mass of sodium sulfate formed in this titration.', 2, 14, '0.27 g', 'n = 0.001875 mol, M_r = 142 [M1]; 0.266 g [A1]'),
   p('(d)', 'Explain why the indicator is left out when the titration is repeated to make a sample of the salt.', 1, 8, 'The indicator would contaminate the salt.', '')]),
 S('Structure and properties', BOND, '', [
   p('(a)', 'Describe the structure of diamond and explain why it is very hard.', 3, 22, 'Giant covalent (macromolecular) structure; each carbon atom is bonded to four others in a tetrahedral arrangement; many strong covalent bonds must be broken to scratch or break it.', ''),
   p('(b)', 'Explain why graphite is soft and can be used as a lubricant.', 2, 14, 'It has layers of carbon atoms held by weak forces between the layers; so the layers slide over each other easily.', ''),
   p('(c)', 'Explain why graphite conducts electricity.', 1, 8, 'Each carbon atom has one delocalised electron that can move along the layers.', ''),
   p('(d)', 'Explain why metals are malleable.', 2, 14, 'The layers of positive ions can slide over each other; without breaking the metallic bonding (the sea of electrons holds them together).', ''),
   p('(e)', 'Explain why an alloy is usually harder than the pure metal.', 2, 14, 'Atoms of a different size disrupt the regular arrangement of layers; so the layers cannot slide over each other as easily.', '')]),
]
