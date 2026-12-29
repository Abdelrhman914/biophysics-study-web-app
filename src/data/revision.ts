/* Unified revision content from:
   - "biophysics_revision_slides-77780ced.pdf" (12 slides)
   - "question biophysics rev.pdf" (3 handwritten solving & notes pages)
   - "practical rev (2026).pdf" & "practical rev. Model Answer (2026).pdf"
   All equations are written in AsciiMath between backticks and rendered by MathJax 3. */

export interface RevImage {
  src: string;
  figNo: string;
  caption: string;
  source: string;
}

export interface RevPart {
  label: string;
  ask: string;
  steps: string[];
  answer: string;
}

export interface RevOriginal {
  label: string;
  src: string;
  title: string;
}

export interface RevProblem {
  id: string;          // matches r.problem in rules.ts (velocity, nernst, heat, attenuation, penumbra)
  n: number;
  where: string;
  title: string;
  rule: string;
  question: string;
  images: RevImage[];
  given: string[];
  parts: RevPart[];
  notes: string[];     // solving notes & tips from question biophysics rev.pdf
  check?: string;      // margin caution where a sheet note needs care
  lesson: string;      // lesson id in content.ts
  originals: RevOriginal[];
}

export const REV_PROBLEMS: RevProblem[] = [
  {
    id: "velocity",
    n: 1,
    where: "Revision slide 12 · Question sheet p. 1",
    title: "Nerve conduction velocity",
    rule: "`text(Conduction velocity) = (text[distance (m)])/(text[time (s)])`",
    question: "From the sensory-nerve setup, calculate: (1) the conduction velocity travelling from the stimulation point (St.) to recording electrode 1, and (2) the conduction velocity from recording electrode 1 to recording electrode 3.",
    images: [
      {
        src: "rev_s12",
        figNo: "R1.1",
        caption: "Revision slide 12 — prompt and handwritten figures (0.25 + 0.15 m, 53 − 2.7 ms)",
        source: "Slide 12",
      },
      {
        src: "vsensory",
        figNo: "R1.2",
        caption: "Sensory-nerve setup showing stimulus and electrodes 1–3 (handout reference; use the slide 12 numbers below)",
        source: "Handout p. 18",
      },
    ],
    given: [
      "Distance from stimulus (St.) to electrode 1: `0.15 text( m)`",
      "Arrival time at electrode 1: `2.7 text( ms) = 2.7 xx 10^(-3) text( sec)`",
      "Distance from electrode 1 to electrode 3: `0.25 + 0.15 text( m) = 0.40 text( m)`",
      "Arrival time at electrode 3: `53 text( ms)`",
    ],
    parts: [
      {
        label: "Part 1",
        ask: "Conduction velocity from the stimulation point (St.) to recording electrode 1",
        steps: [
          "Convert time to seconds: `text(Time) = 2.7 text( ms) = 2.7 xx 10^(-3) text( sec)`",
          "`V_(S->1) = (0.15 text( m))/(2.7 xx 10^(-3) text( sec))`",
        ],
        answer: "`V_(S->1) = 55.5 text( m/sec)` (normal, since `V > 10 text( m/s)`)",
      },
      {
        label: "Part 2",
        ask: "Conduction velocity from recording electrode 1 to recording electrode 3",
        steps: [
          "Subtract the two arrival times and convert to seconds: `t = (53 - 2.7) xx 10^(-3) = 50.3 xx 10^(-3) text( sec)`",
          "`V_(1->3) = (0.25 + 0.15 text( m))/(50.3 xx 10^(-3) text( sec))`",
        ],
        answer: "`V_(1->3) = 7.9 text( m/sec)` (abnormal, since `10 text( m/s) > V`)",
      },
    ],
    notes: [
      "Always convert time from milliseconds (ms) to seconds (s) by multiplying by `10^(-3)` before dividing.",
      "Normal vs. abnormal check: `10 text( m/s) > V` means **abnormal**; `V > 10 text( m/s)` means **normal**.",
      "Between two electrodes (1 to 3), add the segments between them for the distance and subtract their arrival times: `(t_3 - t_1) xx 10^(-3)`.",
    ],
    check: "Slide 12 in the PDF is cut off above “(1) velocity travelling from the stimulation point to the recording electrode 1”, so its original diagram is missing. The lecture handout diagram (p. 18) is shown beside it for the electrode layout, but its numbers differ (0.20 m and 11 ms, giving `v ~~ 54 text( m/s)`). Always plug in the numbers printed on your exam paper.",
    lesson: "velocity",
    originals: [
      { label: "View slide 12", src: "rev_s12", title: "Revision slides — Slide 12" },
      { label: "View solving notes (p. 1)", src: "sheet1", title: "Question biophysics rev — Page 1" },
    ],
  },

  {
    id: "nernst",
    n: 2,
    where: "Revision slide 1 · Question sheet p. 1",
    title: "Nernst equation & temperature change to 200 K",
    rule: "`E_X = (RT)/(zF) ln {:([X]_o)/([X]_i):}`",
    question: "If the out side and in side concentrations of `text(Mg)^(+2)` ion are 20, 150 g/l, respectively, find the equilibrium potential of `text(Mg)^(+2)`, given that `(RT)/F` is 25 mV. **And calculate the equilibrium potential if temperature changed to 200k.**",
    images: [
      {
        src: "rev_s01",
        figNo: "R2.1",
        caption: "Revision slide 1 — Nernst equation problem for Mg²⁺",
        source: "Slide 1",
      },
    ],
    given: [
      "Ion: `text(Mg)^(+2)`, valence `z = +2`",
      "Outside concentration: `[X]_o = 20 text( g/l)`",
      "Inside concentration: `[X]_i = 150 text( g/l)` (`text(out) < text(in)`)",
      "At room temperature (`T = 25 text(°C) = 298 text( K)`): `(RT)/F = 25 text( mV)`",
      "Part 2 temperature: `T = 200 text( K)`",
    ],
    parts: [
      {
        label: "Part 1",
        ask: "Find the equilibrium potential of `text(Mg)^(+2)` at room temperature (298 K)",
        steps: [
          "`E_X = (RT)/(zF) ln {:([X]_o)/([X]_i):}`",
          "`E_X = 25/(+2) ln(20/150)`",
        ],
        answer: "`E_X = -25.18 text( mV)`",
      },
      {
        label: "Part 2",
        ask: "Calculate the equilibrium potential when the temperature changes to `200 text( K)`",
        steps: [
          "Because temperature changed, find the new value of `(RT)/F`: `(RT)/F = (200 xx 25)/298 = 16.77 text( mV)`",
          "`E = 16.77/(+2) ln(20/150)`",
        ],
        answer: "`E = -16.89 text( mV)`",
      },
    ],
    notes: [
      "**Always put `z` with its sign** (`+2`) to prevent anything going wrong.",
      "**Room temperature rule:** if the question says we work at room temperature (25 °C or 298 K), then `(RT)/F = 25 text( mV)`. If temperature changes to another kelvin value `T`, recalculate `(RT)/F = (T xx 25)/298`.",
      "**Sign check:** when concentration inside is more than outside, the answer must be negative (`-`); when concentration inside is less than outside, the answer must be positive (`+`).",
    ],
    check: "The sign check holds for positive ions such as `text(Mg)^(+2)`, K⁺ and Na⁺. For a negative ion such as Cl⁻, `z` is negative (`-1`), so the sign of the answer flips.",
    lesson: "potential",
    originals: [
      { label: "View slide 1", src: "rev_s01", title: "Revision slides — Slide 1" },
      { label: "View solving notes (p. 1)", src: "sheet1", title: "Question biophysics rev — Page 1" },
    ],
  },

  {
    id: "heat",
    n: 3,
    where: "Revision slides 2–3 · Question sheet p. 2",
    title: "Heat flow rate (the conductive method)",
    rule: "`P = kA (Delta T)/(Delta x)`",
    question: "Calculate the heat flow rate `P` (in `text(J/s)`) from a hot bag at `50 text(°C)` to muscle at `37 text(°C)` through tissue of depth `3 text( mm)`, given contact area `A = 5 text( cm)^2` and thermal conductivity `k = 0.05 text( W) text(K)^(-1) text( cm)^(-1)`.",
    images: [
      {
        src: "rev_s02",
        figNo: "R3.1",
        caption: "Revision slide 2 — given values and unit conversions",
        source: "Slide 2",
      },
      {
        src: "rev_s03",
        figNo: "R3.2",
        caption: "Revision slide 3 — the conductive method formula and worked calculation",
        source: "Slide 3",
      },
    ],
    given: [
      "Thermal conductivity (conduction coefficient): `k = 0.05 text( W) text(K)^(-1) text( cm)^(-1)`",
      "Contact surface area: `A = 5 text( cm)^2`",
      "Temperature of the bag: `T_(text(bag)) = 50 text(°C)` · Muscle temperature: `T_(text(muscle)) = 37 text(°C)`",
      "Depth / thickness under the skin: `Delta x = 3 text( mm) = 0.3 text( cm)`",
    ],
    parts: [
      {
        label: "Solution",
        ask: "Find the heat flow rate `P`",
        steps: [
          "Temperature difference: `Delta T = 50 text(°C) - 37 text(°C) = 13 text( K)`",
          "Convert depth to cm to match `k` and `A`: `Delta x = 3 text( mm) = 0.3 text( cm)`",
          "`P = (0.05 text( W) text(K)^(-1) text( cm)^(-1) xx 5 text( cm)^2 xx 13 text( K))/(0.3 text( cm))`",
          "`P = (3.25 text( W))/0.3`",
        ],
        answer: "`P = 10.83 text( J/s)`",
      },
    ],
    notes: [
      "`Delta x` is **one symbol** meaning depth (distance) — it is **not** `Delta` multiplied by `x`.",
      "**Temperature difference shortcut:** you don't need to convert each temperature from °C to K first. Just subtract (50 °C − 37 °C) and write the difference in kelvin (13 K), because a change of 1 °C equals 1 K.",
      "Always match length units: since `k` is in `text(cm)^(-1)` and `A` is in `text(cm)^2`, convert `3 text( mm)` to `0.3 text( cm)`.",
    ],
    lesson: "heat",
    originals: [
      { label: "View slide 2", src: "rev_s02", title: "Revision slides — Slide 2" },
      { label: "View slide 3", src: "rev_s03", title: "Revision slides — Slide 3" },
      { label: "View solving notes (p. 2)", src: "sheet2", title: "Question biophysics rev — Page 2" },
    ],
  },

  {
    id: "attenuation",
    n: 4,
    where: "Revision slide 4 · Question sheet p. 2",
    title: "X-ray beam absorption & half-value layer",
    rule: "`I = I_0 e^(-mu x)` and `mu = 0.693/text(HVL)`",
    question: "Calculate the transmitted intensity of the X-ray beam after passing through tissue of thickness 5 mm, knowing that the initial beam intensity was `100 text( photon/cm)^2` and `mu = 0.5 text( cm)^(-1)`. Also, from the question sheet: find `mu` when `text(HVL) = 0.3 text( cm)`.",
    images: [
      {
        src: "rev_s04",
        figNo: "R4.1",
        caption: "Revision slide 4 — X-ray transmitted intensity problem and equation",
        source: "Slide 4",
      },
    ],
    given: [
      "Tissue thickness: `x = 5 text( mm) = 0.5 text( cm)`",
      "Initial beam intensity: `I_0 = 100 text( photons/cm)^2`",
      "Linear attenuation coefficient: `mu = 0.5 text( cm)^(-1)`",
      "Part 2 (from question sheet p. 2): `text(HVL) = 0.3 text( cm)`",
    ],
    parts: [
      {
        label: "Part 1",
        ask: "Calculate the transmitted intensity `I`",
        steps: [
          "Convert thickness to cm to match `mu`: `x = 5 text( mm) = 0.5 text( cm)`",
          "`I = I_0 e^(-mu x) = 100 xx e^((-0.5 xx 0.5)) = 77.88`",
          "Round to a whole number of photons",
        ],
        answer: "`I = 78 text( photon/cm)^2`",
      },
      {
        label: "Part 2",
        ask: "Find the linear attenuation coefficient `mu` for `text(HVL) = 0.3 text( cm)`",
        steps: [
          "`mu = 0.693/text(HVL)`",
          "`mu = 0.693/0.3`",
        ],
        answer: "`mu = 2.31 text( cm)^(-1)`",
      },
    ],
    notes: [
      "**Whole-number rule:** it is not allowed to write the transmitted intensity as a decimal number, because we are counting whole photons being transmitted or absorbed (77.88 rounds to 78).",
      "Always convert thickness `x` from mm to cm so the units cancel with `mu` (`text(cm)^(-1)`).",
    ],
    check: "The handwritten sheet writes “half life value” and notes it isn't sure of the name. The correct term in your lecture handout is **half-value layer (HVL)** (called **half-value thickness, HVT**, in the practical tutorial). The sheet omits the unit on 0.3; cm matches its answer `2.31 text( cm)^(-1)`.",
    lesson: "attenuation",
    originals: [
      { label: "View slide 4", src: "rev_s04", title: "Revision slides — Slide 4" },
      { label: "View solving notes (p. 2)", src: "sheet2", title: "Question biophysics rev — Page 2" },
    ],
  },

  {
    id: "penumbra",
    n: 5,
    where: "Revision slides 5–6 · Question sheet p. 3",
    title: "Penumbra width in an X-ray imaging setup",
    rule: "`P = (D ℓ)/L`, rearranged: `ℓ = (PL)/D`",
    question: "For the given x-ray imaging setup calculate the penumbra width combined with the main image (knowing that the source radius is 2 cm, the distance between source and the object is 40 cm and the distance between object and x-ray film 20 cm). With calculations, explain how we can reduce this penumbra width to half of its value.",
    images: [
      {
        src: "rev_penumbra_diag",
        figNo: "R5.1",
        caption: "X-ray penumbra geometry diagram (D, L, object, ℓ, penumbra P, film)",
        source: "Slide 5",
      },
      {
        src: "rev_penumbra_sketch",
        figNo: "R5.2",
        caption: "Setup sketch with source radius r = 2 cm, L, patient, ℓ and film",
        source: "Sheet p. 3",
      },
    ],
    given: [
      "Source radius: `r = 2 text( cm)` → diameter `D = 2r = 4 text( cm)`",
      "Distance between source and object/patient: `L = 40 text( cm)`",
      "Distance between object/patient and X-ray film: `ℓ = 20 text( cm)`",
    ],
    parts: [
      {
        label: "Part 1",
        ask: "Calculate the penumbra width `P`",
        steps: [
          "Convert radius to diameter: `D = 2r = 2 xx 2 = 4 text( cm)`",
          "`P = (D ℓ)/L = (4 text( cm) xx 20 text( cm))/(40 text( cm))`",
        ],
        answer: "`P = 2 text( cm)`",
      },
      {
        label: "Part 2",
        ask: "Reduce the penumbra width to half of its value (`1 text( cm)`)",
        steps: [
          "Reduce the distance between patient/object and X-ray film `ℓ` to half: `20 text( cm) -> 10 text( cm)`",
          "`P_2 = (4 text( cm) xx 10 text( cm))/(40 text( cm))`",
        ],
        answer: "`P_2 = 1 text( cm)`",
      },
    ],
    notes: [
      "**Radius vs. diameter trap:** the question gives the source **radius** (`r = 2 text( cm)`), but the formula uses the **diameter** (`D = 2r = 4 text( cm)`).",
      "To cut the penumbra in half, change **only one** variable: halve `D`, halve `ℓ`, or double `L`.",
      "If the question asks you to find `ℓ` instead of `P`, rearrange the formula to `ℓ = (PL)/D`.",
    ],
    check: "The handwritten sheet says you can halve `D`, `ℓ` or `L`. Halving `D` or `ℓ` does halve the penumbra, **but `L` is in the denominator**: to halve `P` you must **double `L`** (40 cm to 80 cm). Halving `L` gives `P = (4 xx 20)/20 = 4 text( cm)`, twice as wide.",
    lesson: "imaging",
    originals: [
      { label: "View slide 5", src: "rev_s05", title: "Revision slides — Slide 5" },
      { label: "View slide 6 (annotated)", src: "rev_s06", title: "Revision slides — Slide 6 (annotated)" },
      { label: "View solving notes (p. 3)", src: "sheet3", title: "Question biophysics rev — Page 3" },
    ],
  },
];

/* ------------------------------------------------------------------ */
export interface RevQ {
  id: string; label: string; where: string; slide?: number;
  q: string; options: string[]; answer: number; why: string;
}

const slide7 = "Revision slides, slide 7";
const slide8 = "Revision slides, slide 8";
const slide9 = "Revision slides, slide 9";
const slide10 = "Revision slides, slide 10";
const slide11 = "Revision slides, slide 11";
const TF = ["A-true", "B-False"];

export const SLIDE_QS: RevQ[] = [
  { id: "s7a", label: "7 · 1", where: slide7, slide: 7, q: "For brain, the electrical activity is reduced in the region of a normal tissue.", options: TF, answer: 1,
    why: "The lecture handout says the electrical activity is reduced in the region of a **tumor**, not normal tissue. The slide marks B-False and underlines “normal”." },
  { id: "s7b", label: "7 · 2", where: slide7, slide: 7, q: "During electroencephalogram (EEG) recording, the frequency increases and the amplitude increases as a person moves from deep sleep to light sleep.", options: TF, answer: 1,
    why: "The handout gives the change from light to deep sleep: amplitude increases and frequency decreases. Going the other way, from deep to light sleep, the amplitude **decreases** and the frequency increases. The slide marks B-False and corrects “increases” on the amplitude." },
  { id: "s7c", label: "7 · 3", where: slide7, slide: 7, q: "The anesthesia level of the patient can be indicated using Electromyogram (EMG).", options: TF, answer: 1,
    why: "The handout says the **EEG** is used as a monitor in surgery, indicating the patient's anesthesia level. The slide marks B-False and crosses out “EMG”." },
  { id: "s7d", label: "7 · 4", where: slide7, slide: 7, q: "Atrioventricular (AV) node initiates depolarization in right and left ventricles.", options: TF, answer: 0,
    why: "The handout: the AV node initiates the depolarization of the right and left ventricles. The slide marks A-true." },

  { id: "s8a", label: "8 · 1", where: slide8, slide: 8, q: "During x-ray absorption the half value layer inversely proportional with attenuation coefficient.", options: TF, answer: 0,
    why: "`text(HVL) = 0.693/mu`, so a larger `mu` gives a smaller HVL. The slide marks A-true and writes this formula." },
  { id: "s8b", label: "8 · 2", where: slide8, slide: 8, q: "For x-ray imaging, to reduce the penumbra we should increase the distance between the patient and the X-ray film.", options: TF, answer: 1,
    why: "`P = (D ℓ)/L`. Increasing `ℓ` (patient to film) makes the penumbra larger; it is reduced by moving the patient closer to the film. The slide marks B-False." },
  { id: "s8c", label: "8 · 3", where: slide8, slide: 8, q: "During X-ray imaging, the technologist tells you to hold your breath to reduce hazards of radiation.", options: TF, answer: 1,
    why: "Holding your breath reduces **motion**, so the image is less blurred. It does not reduce the hazard of radiation. The slide marks B-False." },

  { id: "s9a", label: "9 · 1", where: slide9, slide: 9, q: "During the heart cycle, T wave appears due to the ……………………", options: ["A-ventricular contraction", "B-ventricular repolarization", "C-ventricular depolarization", "D-none of these"], answer: 1,
    why: "The T wave is the ventricular repolarization. Ventricular contraction happens between S and T; ventricular depolarization is the QRS complex." },
  { id: "s9b", label: "9 · 2", where: slide9, slide: 9, q: "Sinoatrial (SA) node is special cells located in ……..", options: ["A-left atrium", "b- right atrium", "c - right ventricle", "d- left ventricle"], answer: 1,
    why: "The SA node (pacemaker) is a group of special cells in the **right atrium**; it fires about 72 times per minute." },
  { id: "s9c", label: "9 · 3", where: slide9, slide: 9, q: "……results when an electron from cathode interact with anode electrons.", options: ["A-Pair production", "B-Bremsstrahlung X-ray radiation", "C-Characteristic X-ray radiation", "D-none of these"], answer: 2,
    why: "Characteristic X-rays are produced when an electron knocks a K-electron out of a target (anode) atom. Bremsstrahlung comes from the interaction with a nucleus." },
  { id: "s9d", label: "9 · 4", where: slide9, slide: 9, q: "For material with half value layer (HVL) equal 8cm, the linear attenuation coefficient (`mu`) is ---------.", options: ["A- `87 text( mm)^(-1)`", "B- `0.087 text( cm)^(-1)`", "C- `1.087 text( cm)^(-1)`", "D- `0.087 text( mm)^(-1)`"], answer: 1,
    why: "`mu = 0.693/text(HVL) = 0.693/8 = 0.0866 text( cm)^(-1)`, about `0.087 text( cm)^(-1)`. The slide marks B and writes `text(HVL) = 0.693/mu`." },

  { id: "s10a", label: "10 · 1", where: slide10, slide: 10, q: "During X-ray imaging, the grid is used to prevent the ………from reaching the X-ray film", options: ["A-strong X-ray", "B- scattered X-ray", "C- weak X-ray", "D- all of these"], answer: 1,
    why: "The antiscatter grid is a series of lead strips. Un-scattered X-rays pass through; most of the **scattered** radiation strikes the strips and is absorbed." },
  { id: "s10b", label: "10 · 2", where: slide10, slide: 10, q: "To reduce the penumbra we should …………………", options: ["A-decrease the distance between the X-ray tube and the patient.", "B-uses X-ray source with a small focal spot.", "C-increase the distance between the patient and the film.", "D-all of these"], answer: 1,
    why: "`P = (D ℓ)/L`. A smaller source diameter `D` gives a smaller `P`, so the slide marks B. Decreasing the tube-to-patient distance (`L`) would make the penumbra larger, and so would increasing the patient-to-film distance `ℓ`." },
  { id: "s10c", label: "10 · 3", where: slide10, slide: 10, q: "High density tissue are………………absorbers to x-rays.", options: ["A- good", "B- poor", "C- intermediate", "D- not"], answer: 0,
    why: "Heavy elements such as calcium in bone absorb X-rays much better than the light elements of soft tissue, so high density tissue is a **good** absorber." },
  { id: "s10d", label: "10 · 4", where: slide10, slide: 10, q: "An X-ray photon emitted when an electron falls from the M level to the K-level is called a ………… characteristic X-ray", options: ["A-Kβ", "B-Kα", "C-Kµ", "D-Kγ"], answer: 0,
    why: "M to K gives Kβ (higher energy, lower intensity). An electron falling from L to K gives Kα (lower energy, higher intensity). See the shell drawing on slide 10." },

  { id: "s11a", label: "11 · 1", where: slide11, slide: 11, q: "charachtaristcs X-ray is caused by the interaction between electrons, from the cathode, and ………………………", options: ["A- the electrons of the anode (target)", "B-the nuclei of the atoms that make up the anode", "C- all of these"], answer: 0,
    why: "The incident electron knocks an electron out of a target (anode) atom, leaving a vacancy that an outer electron fills. The slide marks A. Interaction with a nucleus gives bremsstrahlung, not characteristic X-rays." },
  { id: "s11b", label: "11 · 2", where: slide11, slide: 11, q: "In an x-ray tube, when the electrons striking the targeted anode, most of the energy is dissipated in the form of ………………", options: ["A-X-ray photon", "B- Gamma ray photon", "C- Heat", "D-Ultraviolet photons"], answer: 2,
    why: "The handout: most of the electrons' energy is dissipated as **heat**; the rest produces useful X-rays. That is why the anode needs a high melting point." },
  { id: "s11c", label: "11 · 3", where: slide11, slide: 11, q: "The half-value layer (HVL) for an X-ray beam is the thickness of a given material that will reduce the beam intensity by………………… of its original intensity.", options: ["A-one-half", "B-two halves", "C-tenth", "D-threefold"], answer: 0,
    why: "The half-value layer is the thickness that reduces the intensity of the beam to **half** its original value." },
];

/* ------------------------------------------------------------------ */
const p1 = "Practical revision, p. 1", p2b = "Practical revision, p. 2", p3 = "Practical revision, p. 3", p4 = "Practical revision, p. 4";

export const PRACTICAL_QS: RevQ[] = [
  { id: "pr1", label: "1", where: p1, q: "Cathode ray oscilloscope consists of ………..", options: ["A) electron gun", "B) deflection plates", "C) florescent screen", "D) all of above"], answer: 3,
    why: "The tube has an electron gun, deflecting plates and a fluorescent screen, so all of the above." },
  { id: "pr2", label: "2", where: p1, q: "The function of Electron gun in oscilloscope is…………", options: ["A) Emits a beam of electron", "B) Deflect the direction of electrons", "C) Doesn't provide only beam", "D) Emit light"], answer: 0,
    why: "The electron gun (cathode) emits a beam of electrons, focused to a bright spot on the screen. Deflection is the work of the plates." },
  { id: "pr3", label: "3", where: p1, q: "The inner side of the wide end of cathode ray tube is coated with a …………. Responsible for carrying electron back to cathode", options: ["A) Fluorescent material", "B) Layer of zinc", "C) Layer of emulsion of carbon", "D) Screen"], answer: 2,
    why: "The tutorial says the inner side of the wide end is coated with a layer of emulsion of carbon, connected to the cathode, to carry electrons back. The fluorescent coating (such as zinc sulfide) is what gives the light." },
  { id: "pr4", label: "4", where: p1, q: "The cathode and anode in a cathode ray tube carry which of the following charges:", options: ["A) The cathode is negatively charged, and the anode is positively charged", "B) The cathode is positively charged, and the anode is negatively charged", "C) Both the cathode and anode are negatively charged", "D) Both the cathode and anode are positively charged"], answer: 0,
    why: "The cathode (electron gun) is negative and the anode (target) is positive. The electrons are accelerated from the cathode to the anode." },
  { id: "pr5", label: "5", where: p1, q: "Number of electrons from grid reaching screen determines the ……. ", options: ["A) Brightness level", "B) Picture quality", "C) Sound quality", "D) Both A and B"], answer: 0,
    why: "The number of electrons from the grid reaching the screen determines the **brightness level**. The model answer marks A only." },
  { id: "pr6", label: "6", where: p1, q: "The time needed to complete one cycle of a wave is known as ---------", options: ["A) the time constant", "B) periodic time", "C) the latency time"], answer: 1,
    why: "Periodic time `T` is the time taken to complete one cycle, and `f = 1/T`." },
  { id: "pr7", label: "7", where: p1, q: "If the estimated periodic time was 50ms, the frequency of this wave is --------------", options: ["A) 20 kHz", "B) 20Hz", "C) 0.02Hz"], answer: 1,
    why: "`f = 1/T = 1/(50 xx 10^(-3) text( s)) = 20 text( Hz)`." },
  { id: "pr8", label: "8", where: p1, q: "In a sinusoidal wave, the peak-to-peak distance is 2 div, then the amplitude of this wave is --------------- [Volt/div = 0.5Volt].", options: ["A)3.1V", "B) 0.5V", "C) 6.2V"], answer: 1,
    why: "`V_(pp) = 2 text( div) xx 0.5 text( V/div) = 1 text( V)`, and amplitude `= V_(pp)/2 = 0.5 text( V)`." },
  { id: "pr9", label: "9", where: p2b, q: "The frequency and amplitude values of the given signal are -------- and -------- respectively.", options: ["(a) 50 Hz, 0.1 V", "(b) 50 KHz, 0.05 V", "(c) 50 Hz, 0.05 V", "(d) 50Hz, 5 V"], answer: 3,
    why: "From the figure on the question page: `T/D = 20 text( mS)` and one cycle is 1 division, so `T = 20 text( ms)` and `f = 1/T = 50 text( Hz)`. `V/D = 1 text( V)` and the peak-to-peak height is 10 divisions, so `V_(pp) = 10 text( V)` and the amplitude is `V_(pp)/2 = 5 text( V)`. Model answer: (d)." },
  { id: "pr10", label: "10", where: p2b, q: "Which equation correctly expresses the electrical resistance (R) of a uniform wire in terms of its resistivity (ρ), length (L), and cross-sectional area (A)?", options: ["A) `R = (rho A)/L`", "B) `R = (L A)/rho`", "C) `R = (rho L)/A`", "D) `R = rho L A`"], answer: 2,
    why: "`R = rho L/A` (tutorial p. 75)." },
  { id: "pr11", label: "11", where: p2b, q: "Based on the relationship between resistance (R) and the physical dimensions of a cylindrical wire, how does doubling the diameter (d) of the wire affect its resistance (assuming ρ and L remain constant)?", options: ["A) The resistance is halved (R / 2)", "B) The resistance is doubled (2R)", "C) The resistance increases by a factor of four (4R)", "D) The resistance decreases to one-fourth of its original value (R / 4)"], answer: 3,
    why: "`R = (rho L)/A` and `A = (pi d^2)/4`. Doubling `d` multiplies the area by 4, so the resistance becomes `R/4`. The slide's answer is D." },
  { id: "pr12", label: "12", where: p2b, q: "What is the key distinction between electrical resistance (R) and resistivity (ρ)?", options: ["A) Resistance is an intrinsic material property, whereas resistivity depends on the wire's length and area", "B) Resistance depends on both the material and the specific shape and size of the object, whereas resistivity is an intrinsic property of the material", "C) Resistance is measured in ohm-centimeters (Ω·cm), whereas resistivity is measured in ohms (Ω)", "D) Resistance changes with temperature, whereas resistivity never changes under any conditions"], answer: 1,
    why: "Resistance depends on the material and on the shape and size of the object; resistivity is a property of the material itself. Option C swaps the units: `R` is in ohm (Ω) and `rho` in Ω·cm." },
  { id: "pr13", label: "13", where: p2b, q: "Using the values shown in the simulation diagram (ρ = 0.50 Ω·cm, L = 10.00 cm, and A = 7.50 cm²), what is the resulting resistance (R) of the wire?", options: ["A) 0.375 Ω", "B) 0.667 Ω", "C) 1.500 Ω", "D) 3.750 Ω"], answer: 1,
    why: "`R = (rho L)/A = (0.50 xx 10.00)/7.50 = 0.667 text( Ω)`." },
  { id: "pr14", label: "14", where: p2b, q: "Current voltage graph of ohmic devices is a ……………", options: ["A) Linear graph", "B) Non-linear graph", "C) Parabolic graph", "D) Hyperbola graph"], answer: 0,
    why: "For an ohmic conductor `V = IR` at constant temperature, so the V–I graph is a straight line (a linear graph), as in the tutorial's handwritten graph on p. 76." },
  { id: "pr15", label: "15", where: p3, q: "………………… is due to the interaction of γ-photon with the loosely bound electron of the irradiated medium and producing a recoil electron and scattered photon", options: ["A) Compton scattering", "B) Photoelectric effect", "C) Absorption effect", "D) Pair production"], answer: 0,
    why: "Compton scattering is the interaction with a **loosely bound** electron. The photoelectric effect uses an inner-bound electron, and pair production happens in the field of the nucleus." },
  { id: "pr16", label: "16", where: p3, q: "…………………. Is due to the interaction of γ-photon with energy……….. with field of nucleus and producing positron and electron", options: ["A) Photoelectric effect, 1.022 Mev", "B) Pair production, 1.022 Mev", "C) Photoelectric effect, 0.693 Mev", "D) Pair production, 0.693 Mev"], answer: 1,
    why: "Pair production: a photon with energy `1.022 text( Mev)` interacting with the field of the nucleus produces a positron and an electron." },
  { id: "pr17", label: "17", where: p3, q: "The detector which detects the intensity of radiation is called …………. ", options: ["A) Geiger molar counter", "B) Scintillation counter", "C) None of them", "D) A and B"], answer: 0,
    why: "The tutorial's radiation lab detects the radiation with a Geiger-Müller (GM) tube and measures its intensity with the counter. The model answer marks A only. Note: in physics a scintillation counter is also a radiation detector, but the handout names only the GM tube, so the marked answer is kept here." },
  { id: "pr18", label: "18", where: p3, q: "Which of them has lowest penetrating ability", options: ["A) α- particles", "B) β- particles", "C) γ- ray", "D) x-ray"], answer: 0,
    why: "Alpha particles have the greatest mass, so their ability to penetrate matter is limited: paper or the skin stops them. Gamma rays penetrate most." },
  { id: "pr19", label: "19", where: p3, q: "The half value thickness ……..", options: ["A) Is the thickness which reduce the original intensity of beam Io To half its value", "B) Is the thickness which increase the original intensity of beam Io To double its value", "C) Is the thickness which reduce the transmitted intensity of beam I To half its value", "D) Is the thickness which increase the transmitted intensity of beam I To double its value"], answer: 0,
    why: "The half-value thickness is the thickness that reduces the **original** intensity `I_0` to half its value. In symbols, `text(HVT) = 0.693/mu`." },
  { id: "pr20", label: "20", where: p3, q: "What is viscosity defined as in relation to a fluid?", options: ["A) The tendency of a fluid to expand when heated", "B) The resistance of a fluid to flow due to internal resistance between its layers", "C) The upward buoyant force exerted by a fluid on a submerged object", "D) The ability of a fluid to compress under high pressure"], answer: 1,
    why: "Viscosity is the property of a fluid by which internal resistance opposes the relative motion of its layers: the resistance of a fluid to flow." },
  { id: "pr21", label: "21", where: p4, q: "According to Stoke's Law, what is the formula for the viscous drag force (F) acting on a spherical body of radius r moving with velocity v through a viscous liquid?", options: ["A) `F = 2/9 pi eta r v`", "B) `F = 6 pi eta r^2 v`", "C) `F = 6 pi eta r v`", "D) `F = 4/3 pi r^3 rho g`"], answer: 2,
    why: "Stokes' law: `F = 6 pi eta r v` (tutorial p. 88)." },
  { id: "pr22", label: "22", where: p4, q: "Which formula is used to directly calculate the coefficient of viscosity (η) from Stoke's Law experiment?", options: ["A) `eta = (2/9) (r^2 (rho - sigma) g)/v`", "B) `eta = (9/2) (r^2 (rho - sigma) g)/v`", "C) `eta = (2/9) (v (rho - sigma) g)/r^2`", "D) `eta = 6 pi r v/g`"], answer: 0,
    why: "The tutorial gives `eta = 2/9 (r^2 (rho - sigma) g)/v` (p. 89), where `rho` is the density of the sphere and `sigma` the density of the liquid." },
];
