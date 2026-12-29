/* ------------------------------------------------------------------ */
/*  All study content below comes from the user's own handout           */
/*  ("biophysics data .pdf"). Page numbers are the printed ones.        */
/*  **double stars** mark the phrases emphasised in the handout.        */
/* ------------------------------------------------------------------ */

const figs = import.meta.glob("../assets/fig/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
export const fig = (name: string) => figs[`../assets/fig/${name}.jpg`];

export interface Fig { src: string; caption: string; page: number }
export interface Section { h: string; points: string[]; figs?: Fig[] }
export interface Lesson {
  id: string; num: string; part: 1 | 2 | 3; lecture?: string; pages: string;
  title: string; short: string; cover: Fig;
  sections: Section[];
  numbers: [string, string][];
  handwritten?: string[];
  check?: string;
}

const f = (src: string, caption: string, page: number): Fig => ({ src, caption, page });

export const PARTS = [
  { n: 1 as const, title: "Electricity within the body" },
  { n: 2 as const, title: "Diagnostic radiation physics" },
  { n: 3 as const, title: "Heat therapy" },
];

export const LESSONS: Lesson[] = [
  {
    id: "intro", num: "01", part: 1, pages: "2–4", title: "Biophysics and the neuron",
    short: "What biophysics is, how the nervous system is divided, and the parts of a neuron.",
    cover: f("neuron", "The neuron and its parts", 4),
    sections: [
      { h: "What is biophysics?", points: [
        "Biophysics is a **bridge between biology and physics**.",
        "It applies the theories and methods of physics to understand how biological systems work, for example **medical imaging**.",
        "It develops physics theories and methods to solve problems of biological systems, for example **heat therapy and laser therapy**.",
        "Its active fields are **bioelectricity**, **medical imaging**, bio-equivalent materials, and molecular dynamics and drug design.",
      ] },
      { h: "Electricity within the body", points: [
        "Essentially **all functions and activities of the body involve electricity** in some way. Electricity generated inside the body controls and operates nerves, muscles and organs.",
        "The action of the brain is electrical: all nerve signals to and from the brain involve the **flow of electrical currents**.",
        "Information is transmitted as **electrical signals** along various nerves.",
        "The nervous system plays a fundamental role in nearly every body function. It can handle **many millions of pieces of information** at one time with great speed.",
      ] },
      { h: "Divisions of the nervous system", points: [
        "The nervous system has two parts: the **central nervous system** (brain and spinal cord) and the **peripheral nervous system**.",
        "The peripheral part contains the sensory somatic system. **Sensory (afferent) nerves** transmit sensory information **to the brain**.",
        "**Motor (efferent) nerves** transmit information from the brain or spinal cord **to the appropriate muscles or organ**.",
        "The **autonomic nervous system** controls internal organs such as the heart, intestines and glands. Its control is essentially **involuntary**.",
      ], figs: [f("divisions", "Divisions of the nervous system", 4)] },
      { h: "The neuron", points: [
        "The neuron is the **basic structural unit** of the nervous system.",
        "It is a nerve cell specialised for the **reception, interpretation and transmission** of electrical signals.",
        "It consists of a **cell body, axon and terminals**, and receives electrical messages from other neurons through contacts called **synapses**.",
        "A strong stimulus is transmitted along the **axon** to muscles, glands or other neurons.",
      ] },
    ],
    numbers: [["Parts of the nervous system", "2 (central, peripheral)"], ["Sensory nerves", "afferent, to the brain"], ["Motor nerves", "efferent, to muscle or organ"]],
  },
  {
    id: "potential", num: "02", part: 1, pages: "5–6", title: "Electrical potential of nerves",
    short: "Why there is a voltage across the membrane, and how the Nernst equation calculates it.",
    cover: f("voltmeter", "Measuring the potential across the membrane", 5),
    sections: [
      { h: "Source of electricity in the body", points: [
        "The source is the **potential difference around the neuron (cell) membrane**.",
        "Across every neuron membrane there is a voltage because there are **more negative ions on the inside of the membrane than on the outside**.",
      ] },
      { h: "Resting membrane potential", points: [
        "The potential difference across the neuron membrane is about **−70 to −90 mV**.",
        "At rest, the neuron membrane is said to be **polarized**.",
        "This potential difference is called the **resting membrane potential** of the neuron.",
      ], figs: [f("ions", "Ion concentrations inside and outside the cell", 5)] },
      { h: "The Nernst equation", points: [
        "The equilibrium membrane potential for any ion X is calculated from the **Nernst equation**: `E_X = (RT)/(zF) ln {:([X]_o)/([X]_i):}`",
        "`R` is the gas constant, `T` the temperature in kelvin, `z` the valence of the ion and `F` the Faraday constant.",
        "`[X]_o` and `[X]_i` are the concentrations of the ion outside and inside the cell.",
        "At room temperature (25 °C, 298 K), `(RT)/F = 25 text( mV)`, so `E_X = (25 text( mV))/z ln {:([X_o])/([X_i]):}`",
      ] },
    ],
    numbers: [["Resting potential", "−70 to −90 mV"], ["`(RT)/F` at 25 °C", "`25 text( mV)`"], ["K⁺ (inside, outside)", "150, 5.5"], ["Na⁺ (inside, outside)", "15, 150"], ["Cl⁻ (inside, outside)", "9, 125"], ["Kelvin", "`text(Celsius) + 273`"]],
    handwritten: ["`R` is the gas constant. `T` is the temperature in kelvin (`C + 273`). `Z` is the valence of the ion. `F` is the Faraday constant."],
  },
  {
    id: "action", num: "03", part: 1, pages: "7–10", title: "Action potential and resting model",
    short: "How a signal passes through a neuron, and the K⁺ model that explains the resting potential.",
    cover: f("ap", "The action potential over time", 7),
    sections: [
      { h: "Depolarization", points: [
        "At stimulation, the membrane walls become **porous to Na⁺ ions**, which pass through the membrane and cause it to **depolarize**.",
        "The inside goes **positive, to about 50 mV**.",
        "The stimulation may be **physical** (heat, cold, light, sound) or **chemical** (odors).",
      ], figs: [f("depol", "Na⁺ channels open during depolarization", 7)] },
      { h: "The action potential", points: [
        "When the neuron is stimulated, the large change in the resting potential at the point of stimulation is called the **action potential**.",
        "A change in potential of about **20 mV** across the membrane is needed to initiate it.",
        "The **positive current flow** stimulates the neighbouring regions, so depolarization takes place there and the potential change propagates.",
        "Meanwhile the original point has recovered (**repolarized**), because **K⁺ ions have moved out** to restore the resting potential.",
        "In neurons the action potential lasts a **few milliseconds**. In cardiac muscle it may last **150 to 300 ms**.",
      ] },
      { h: "A model of the resting potential", points: [
        "First assumption: the membrane separates a concentrated solution of **K⁺ and M⁻** (massive negative proteins) from one that is less concentrated.",
        "Second assumption: the membrane **permits K⁺ to pass** but **does not permit M⁻**.",
        "K⁺ diffuses from the **high concentration region (cytosol)** to the **low concentration region (extracellular)**, producing a charge difference called the **dipole layer**.",
        "There is then an excess of positive charge outside and negative charge in the cytosol. The dipole layer produces an **electrical force that retards the flow of K⁺** out of the cell.",
        "**Equilibrium** is reached when K⁺ movement due to diffusion is balanced by K⁺ movement due to the electrical force.",
        "The resting potential exists because the membrane is **impermeable to the large negative protein** while it is **permeable to the small ions**.",
      ], figs: [f("resting", "K⁺ diffuses through the semipermeable membrane", 9), f("donnan", "Donnan membrane equilibrium", 10)] },
    ],
    numbers: [["Change needed to start it", "about 20 mV"], ["Inside potential when depolarized", "about +50 mV"], ["Duration, neuron", "a few ms"], ["Duration, cardiac muscle", "150–300 ms"]],
    handwritten: ["Give a reason: the first point repolarizes because K⁺ ions have moved out to restore the resting potential.", "In the model, only the potassium ion passes."],
    check: "The text on page 7 says the inside reaches about 50 mV, while the graph on the same page peaks at +40 mV. The graph also puts the threshold at −55 mV, which is 15 mV above rest, not 20 mV. Ask which values your lecturer wants.",
  },
  {
    id: "fibers", num: "04", part: 1, lecture: "Lecture 3", pages: "10–12", title: "Types of nerve fibers",
    short: "Myelinated and unmyelinated axons, and what controls the speed of the signal.",
    cover: f("myelin", "Myelin sheath, Schwann cells and nodes of Ranvier", 10),
    sections: [
      { h: "Two types of fiber", points: [
        "The electron microscope shows **two different types of nerve fibers**, myelinated and unmyelinated.",
        "In **myelinated** fibers, the axon membrane is covered with a **fatty insulating layer called myelin**.",
        "Small un-insulated gaps called **nodes of Ranvier** repeat every few millimeters.",
      ] },
      { h: "What controls the speed", points: [
        "Two factors affect the speed of propagation: the **resistance** within the core of the membrane and the **capacitance** (the charge stored) across it.",
        "A **decrease in either** will **increase** the propagation velocity.",
        "The **greater the stored charge**, the **longer it takes to depolarize** the membrane, and the slower the propagation.",
        "A myelinated section stores very little charge (**low capacitance**) compared with an unmyelinated fiber of the same diameter and length, so conduction in it is **many times faster**.",
      ] },
      { h: "Saltatory conduction", points: [
        "The action potential's amplitude **decreases** through the myelinated segment, as an electrical signal is attenuated along a cable.",
        "The reduced signal acts as a **stimulus at the next node of Ranvier**, which restores the action potential to its original size and shape.",
        "The action potential seems to **jump from one node to the next**. This is **saltatory conduction**.",
      ] },
      { h: "Velocity and time constant", points: [
        "**Unmyelinated axons** (~1 µm in diameter) have velocities of **20 to 50 m/s**.",
        "**Myelinated fibers** in man (~10 µm in diameter) have velocities of **~100 m/s**.",
        "The **time constant** controls the rate at which the potential changes: `tau = CR`.",
        "Conduction velocity is **inversely related** to the time constant of the membrane.",
      ] },
    ],
    numbers: [["Unmyelinated, ~1 µm", "20–50 m/s"], ["Myelinated, ~10 µm", "~100 m/s"], ["Time constant", "`tau = CR`"]],
    handwritten: ["If the capacitance or the resistance decreases, the propagation increases.", "Saltatory conduction: the action potential looks like it is jumping from one node to another.", "What controls the rate of the action potential? Resistance, capacitance and time constant."],
    check: "Page 10 prints the nodes of Ranvier next to “unmyelinated nerve fiber”. The figure on that page and the text on page 12 show the nodes as gaps between myelinated segments.",
  },
  {
    id: "emg", num: "05", part: 1, pages: "13–16", title: "Muscle signals: the EMG",
    short: "Motor units, recording electrodes, and the H and M responses.",
    cover: f("motor", "A motor neuron and its muscle fibers", 13),
    sections: [
      { h: "The motor unit", points: [
        "A motor system (nervous system and skeletal muscles) is made up of **many motor units**.",
        "A motor unit is a **branch of a neuron** from the brain or spinal cord connected to **25–2000 muscle fibers** through motor end plates (the **neuromuscular junction**).",
        "Transmission of the action potential from the axon into the muscle causes muscle **contraction**.",
      ] },
      { h: "Recording the EMG", points: [
        "Diagnostic information about muscles is obtained by **measuring their electrical activity**.",
        "The record of the potentials from muscles during movement is the **electromyogram (EMG)**.",
        "The measurement uses a **very tiny electrode (microelectrode)** thrust through the muscle fibers.",
        "A **surface electrode** attached to the skin measures signals from **many motor units**.",
        "A **concentric needle electrode** inserted under the skin measures **single motor unit activity**, using insulated wires connected to its point.",
      ], figs: [f("emg", "Recording the EMG during stimulation", 14)] },
      { h: "Response to different stimulus strength", points: [
        "The action potential appears in the EMG after a **latency period**, the time between stimulation and the beginning of the response.",
        "The reflex system is studied by observing the reflex response at the muscle **with different stimulating levels**.",
        "**Low level:** some sensory nerves are activated but the motor nerves are not. The signal goes to the spinal cord and generates a reflex, giving a delayed **Hoffman (H) response**. **No M response** is seen.",
        "**Increased level:** both motor and sensory nerves are stimulated, and **both M and H** are seen.",
        "**Large level:** only the **M response** is seen.",
      ], figs: [f("hm", "H and M responses", 15), f("hreflex", "M-wave and H-reflex pathways", 16)] },
    ],
    numbers: [["Muscle fibers per motor unit", "25–2000"], ["Low stimulus", "H yes, M no"], ["Increased stimulus", "H yes, M yes"], ["Large stimulus", "H no, M yes"]],
    handwritten: ["M means direct activation of the motor nerve.", "Low level: H happens, M does not. Normal level: both happen. Large level: M happens, H does not."],
  },
  {
    id: "velocity", num: "06", part: 1, lecture: "Lecture 4", pages: "16–19", title: "Measuring conduction velocity",
    short: "Finding the speed of the signal in motor and sensory nerves.",
    cover: f("vmotor", "Two stimulus points on a motor nerve", 17),
    sections: [
      { h: "Motor nerves", points: [
        "Stimuli are applied at **two locations**, and the **time from each stimulus to the recording** of the nerve signal at the muscle is measured.",
        "This is the time the signal needs to travel the distance x between the stimulus point and the recording point.",
        "Conduction velocity is the distance divided by the time: `v = (x text[ (m)])/(t text[ (s)])`, in m/s.",
        "In the example the latency is **4 ms** for stimulus 1 and **8 ms** for stimulus 2. The two points are **0.25 m** apart, so `v = x/t = (0.25 text( m))/(0.004 text( s)) = 62.5 text( m/s)`.",
      ] },
      { h: "Sensory nerves", points: [
        "The stimulus is applied at **one site**, and recording electrodes are placed at **several locations** at known distances.",
        "The response travels `Delta x` between two successive electrodes in time `Delta t`, so `v = (Delta x)/(Delta t)`.",
        "Electrode 1 to 2: `(0.25 text( m))/(4.3 xx 10^(-3) text( s)) = 58 text( m/s)`",
        "Electrode 2 to 3: `(0.20 text( m))/(4 xx 10^(-3) text( s)) = 50 text( m/s)`",
      ], figs: [f("vsensory", "One stimulus and three recording electrodes", 18)] },
      { h: "What the result means", points: [
        "Nerve damage often results in a **decreased conduction velocity**.",
        "Typical velocities are **40 to 60 m/s**. A velocity **below 10 m/s would indicate a problem**.",
      ] },
    ],
    numbers: [["Typical velocity", "40–60 m/s"], ["Indicates a problem", "below 10 m/s"], ["Motor example", "62.5 m/s"], ["Sensory 1→2", "58 m/s"], ["Sensory 2→3", "50 m/s"]],
    handwritten: ["`10 text( m/sec) < text(Result)`: normal person.", "`10 text( m/sec) > text(Result)`: abnormal person."],
  },
  {
    id: "ecg", num: "07", part: 1, pages: "19–22", title: "Heart signals: the ECG",
    short: "The SA and AV nodes, the heart's electrical cycle, and each part of the ECG.",
    cover: f("ecg", "The ECG trace", 21),
    sections: [
      { h: "The heart as a pump", points: [
        "The heart is a **double pump with four chambers**. The left and right atria contract simultaneously.",
        "The **right atrium** receives blood from the body and pumps it to the **right ventricle**, which pumps it to the lungs.",
        "Blood then flows into the **left atrium**, which moves it to the **left ventricle**, which pumps it into the general circulation.",
      ], figs: [f("heart", "Chambers and nodes of the heart", 19)] },
      { h: "The SA node", points: [
        "The **sinoatrial (SA) node, or pacemaker**, is a group of special cells in the **right atrium**.",
        "It fires at regular intervals, about **72 times per minute**.",
        "Its signal initiates the **depolarization of the atria**, which contract and pump blood into the ventricles.",
      ] },
      { h: "The AV node", points: [
        "The **atrioventricular (AV) node** initiates the **depolarization of the right and left ventricles**.",
        "They contract and force blood into the **pulmonary and general circulations**.",
        "The ventricle nerves and muscles then **repolarize**, and the sequence begins again.",
      ], figs: [f("heartav", "The AV node and its branches", 20)] },
      { h: "Reading the ECG", points: [
        "The nodes of the heart can be regarded as **sources of electricity**. The heart's potentials are measured with **surface electrodes**.",
        "The record of the heart's potentials **on the skin** is the **electrocardiogram (ECG)**.",
        "**P wave:** atrial depolarization and contraction.",
        "**P–Q segment:** time of blood movement from atria to ventricles.",
        "**QRS complex:** ventricular depolarization.",
        "**Between S and T:** ventricular contraction.",
        "**T wave:** ventricular repolarization.",
      ] },
      { h: "Heart block", points: [
        "If the normal SA signal is not conducted into the ventricle, a pulse from the **AV node** controls the heartbeat at **30 to 50 beats/min**.",
        "This is much lower than normal (**70 to 80 beats/min**).",
        "Heart block could make a patient a semi-invalid, but an **implanted pacemaker** could allow a reasonably normal life.",
      ] },
    ],
    numbers: [["SA node rate", "~72 per minute"], ["Normal heartbeat", "70–80 beats/min"], ["AV node rate", "30–50 beats/min"]],
    handwritten: ["The SA node is the starter of the pump.", "Atrial: depolarization and contraction are the P wave. Atrial repolarization does not appear separately; it happens during the QRS complex.", "Ventricular: depolarization is QRS, contraction is between S and T, repolarization is the T wave."],
  },
  {
    id: "eeg", num: "08", part: 1, lecture: "Lecture 5", pages: "22–25", title: "Brain signals: the EEG",
    short: "Electrode placement, the four frequency bands, and what the EEG is used for.",
    cover: f("eeg1020", "EEG traces and electrode locations", 23),
    sections: [
      { h: "What is recorded", points: [
        "Electrodes on the head pick up **very weak, complex electrical signals** due to the electrical activity of the brain's neurons.",
        "The recording is called the **electroencephalogram (EEG)**.",
        "Electrode locations depend on the part of the brain to be studied. The international standard system uses **20 electrodes**.",
        "The **reference electrode** is usually attached to the **ear (A1 or A2)**.",
      ] },
      { h: "Channels and symmetry", points: [
        "In routine exams, **18 channels** are recorded simultaneously.",
        "**Right side signals are often compared with left side signals** of the same patient.",
        "**Asymmetrical activity** is often an indication of **brain disease**.",
      ], figs: [f("eegtrace", "EEG channels", 23)] },
      { h: "Amplitude and frequency", points: [
        "The amplitude is very low (**~50 µV**), so **interference** from external signals causes serious problems.",
        "The frequencies seem to depend on **mental activity**.",
        "**Delta (δ), slow:** 0.5 to 3.5 Hz.",
        "**Theta (θ), intermediate slow:** 4 to 7 Hz.",
        "**Alpha (α), normal:** 8 to 13 Hz.",
        "**Beta (β), fast:** greater than 13 Hz.",
      ] },
      { h: "Importance of the EEG", points: [
        "It is used to diagnose diseases such as **epilepsy** (a burst of uncontrolled electrical activity within brain cells), especially with epileptic seizures.",
        "It helps confirm **brain tumors**, since electrical activity is **reduced** in the region of a tumor.",
        "It is a monitor in surgery, indicating the patient's **anesthesia level**.",
      ] },
      { h: "Sleep", points: [
        "As a person becomes drowsy, the frequencies range from **8 to 13 Hz** (alpha).",
        "From light to deep sleep, **amplitude increases and frequency decreases**.",
        "**Paradoxical sleep, or rapid eye movement (REM) sleep,** is a high frequency pattern. The eyes move during it, and it appears to be associated with **dreaming**.",
      ], figs: [f("sleep", "Brain activity during sleep stages", 25)] },
    ],
    numbers: [["Electrodes", "20"], ["Channels", "18"], ["Amplitude", "~50 µV"], ["Delta", "0.5–3.5 Hz"], ["Theta", "4–7 Hz"], ["Alpha", "8–13 Hz"], ["Beta", "above 13 Hz"]],
    handwritten: ["The table of frequency bands is very important.", "A1 and A2 are the left and right ear.", "The balance between the two sides changes from one patient to another."],
  },
  {
    id: "eye", num: "09", part: 1, pages: "25–26", title: "Eye signals: ERG and EOG",
    short: "Recording the retina's response to light, and the potential changes from eye movement.",
    cover: f("ergwave", "General form of an ERG", 26),
    sections: [
      { h: "Electroretinogram (ERG)", points: [
        "The ERG records potential changes produced by the eye when the **retina is exposed to a flash of light**.",
        "One electrode is in a **contact lens over the cornea**. The other is attached to the **ear**.",
        "The **B wave** is the most interesting clinically, since it arises in the retina.",
        "The B wave is **absent** in a patient with **inflammation of the retina**.",
        "The **A wave** reflects the activity of the **photoreceptors**.",
        "The **B wave** indicates the activity of the **amacrine, horizontal, bipolar and Müller cells**.",
      ], figs: [f("ergsetup", "Recording an ERG", 25), f("retina", "Cells of the retina", 26)] },
      { h: "Electrooculogram (EOG)", points: [
        "The EOG records potential changes **due to eye movement**.",
        "A **pair of electrodes** is attached near the eye.",
        "The EOG potential is defined as **zero** when the eye is fixed on the reference spot labelled **0°**.",
        "The potential changes with **horizontal movement** of the eyeball.",
      ], figs: [f("eog", "EOG electrodes and visual angle", 26)] },
    ],
    numbers: [["ERG stimulus", "flash of light"], ["EOG cause", "eye movement"], ["EOG at 0°", "zero"]],
    handwritten: ["The A wave tells whether the patient can see properly or not."],
  },
  {
    id: "radiation", num: "10", part: 2, lecture: "Lecture 6", pages: "29–33", title: "Radiation and the nucleus",
    short: "Ionizing radiation, binding energy, isotopes, artificial radionuclides and decay.",
    cover: f("abg", "Alpha, beta and gamma radiation", 30),
    sections: [
      { h: "What is radiation?", points: [
        "Radiation is **energy transmitted by particles or electromagnetic waves**.",
        "**Ionization potential** is the energy required to remove one electron from the outer energy level of an element.",
        "**Ionizing radiation** (part of ultraviolet, X-rays and gamma rays) has enough photon energy to produce ionization and break the atomic bonds that hold molecules in cells together.",
        "**Non-ionizing radiation** has weak energies. It includes part of ultraviolet, infrared, radiofrequency and microwave fields.",
      ], figs: [f("spectrum", "The electromagnetic spectrum", 30)] },
      { h: "Types of ionizing radiation", points: [
        "**Gamma and X-ray photons:** mass 0, charge 0.",
        "**Electron (beta particle, β⁻):** 0.000548 amu, charge −1.",
        "**Positron (e⁺, β⁺):** 0.000548 amu, charge +1.",
        "**Neutron:** 1.008986 amu, charge 0.",
        "**Alpha particle (helium-4 nucleus):** 4.033166 amu, charge +2.",
        "**Proton:** 1.007597 amu, charge +1.",
      ] },
      { h: "Unstable nuclei and binding energy", points: [
        "Ionizing radiation comes from the **excited (unstable) nuclei** of radioactive elements (**radionuclides**).",
        "They emit it to **reach stability** by getting rid of excess energy.",
        "One main reason for the excess is an **unbalanced number of protons and neutrons**, where the repulsion between protons is not balanced by the available neutrons.",
        "**Binding energy** holds the nucleons (protons and neutrons) together.",
        "The mass of the nucleus is **less than the sum of the masses of its parts**: `m_(text(nucleus)) < m_(text(proton)) + m_(text(neutron))`. This difference, the **mass defect**, is the binding energy.",
        "The **greater the difference, the greater the stability**. **Iron-56** has the highest binding energy per nucleon.",
        "Mass and energy are related by `E = M * C^2`.",
      ], figs: [f("binding", "Binding energy per nucleon", 31)] },
      { h: "Isotopes and artificial radionuclides", points: [
        "**Isotopes** have the same number of protons but a **different number of neutrons**: same atomic number, different mass numbers.",
        "They have the **same number of electrons**, so the same chemical properties. They **cannot be separated chemically**, but physical devices such as **centrifugation** can separate them.",
        "Man-made radionuclides are produced by **bombarding stable nuclei** with neutrons, high energy protons, alpha particles or gamma rays.",
        "Aluminium-27 and an alpha particle give radioactive phosphorus-30 and a neutron: `{::}_13^27 text(Al) + {::}_2^4 text(He) -> {::}_15^30 text(P) + {::}_0^1 text(n)`",
        "The projectiles come from devices such as the **cyclotron and nuclear reactors**.",
        "Collisions are very unlikely, because the nucleus has a cross-section of only about `10^(-25) text( cm)^2`. A long time and an intense beam are needed.",
      ], figs: [f("artificial", "Aluminium-27 bombarded with an alpha particle", 32)] },
      { h: "Decay", points: [
        "**Decay** is the ejection of a particle from an unbalanced nucleus. It continues until a **stable isotope** is reached.",
        "Each radionuclide has its **own rate of decay** (decay per unit time).",
        "The rate is described by the **decay constant** (`lambda`). The greater `lambda` is, the **faster the decay** and the shorter the time needed to become stable.",
      ], figs: [f("u238", "The U-238 series", 33)] },
    ],
    numbers: [["Alpha particle", "4.033166 amu, +2"], ["Beta particle", "0.000548 amu, −1"], ["Neutron", "1.008986 amu, 0"], ["Proton", "1.007597 amu, +1"], ["Nucleus cross-section", "about `10^(-25) text( cm)^2`"]],
    handwritten: ["The difference between ionizing and non-ionizing radiation is only their energy. Ionizing radiation turns an atom into an ion.", "The questions on page 31 are marked as essay questions, and the binding energy ones are marked important.", "The table of particle masses is marked “for knowledge”."],
  },
  {
    id: "xray", num: "11", part: 2, lecture: "Lectures 7–8", pages: "35–40", title: "Producing X-rays",
    short: "The X-ray tube, bremsstrahlung, characteristic X-rays and the X-ray spectrum.",
    cover: f("tube", "The X-ray tube", 35),
    sections: [
      { h: "The X-ray tube", points: [
        "**Cathode:** a heated metal filament supplies electrons by **thermionic emission**. The filament is **tungsten**, chosen for its high melting point.",
        "The cathode has a **negatively charged focusing cup** that directs electrons to a well-defined area of the anode, the **focal spot**.",
        "**Evacuated chamber:** a high potential across it accelerates the negative electrons.",
        "**Anode (the target):** a metal that converts electron energy into X-ray photons with high efficiency.",
      ], figs: [f("tube2", "Filament, vacuum and target", 36)] },
      { h: "Choosing the anode", points: [
        "It needs **high conversion efficiency**. High atomic numbers (`Z`) are favored, since X-ray intensity is **directly proportional to** `Z`.",
        "**Lead** (`Z = 82`) converts **1%** of the energy into X-rays. **Aluminium** (`Z = 13`) converts only **0.1%**.",
        "It needs a **high melting point**, so the heat causes minimal damage.",
        "Most of the electrons' energy is dissipated as **heat**. The rest produces useful X-rays.",
      ] },
      { h: "Bremsstrahlung (braking radiation)", points: [
        "It is the result of the interaction between a **high-speed electron and a nucleus**.",
        "Near the nucleus, the electron suffers a **sudden deflection and deceleration**. Part of its energy leaves as an **X-ray photon**.",
        "The amount depends on the **atomic number of the target**: more protons slow down more electrons.",
        "It also depends on the **potential difference on the tube**: higher potential gives faster electrons and more X-rays.",
      ] },
      { h: "Characteristic X-rays", points: [
        "An electron strikes a **K-electron** in a target atom and **knocks it out of its orbit**.",
        "The vacancy in the K shell is filled almost immediately by an electron from an outer shell.",
        "**Kα:** an electron falls from the **L shell to the K shell**.",
        "**Kβ:** an electron falls from the **M shell to the K shell**.",
      ], figs: [f("kshell", "Producing K characteristic radiation", 39)] },
      { h: "The spectrum", points: [
        "The **broad smooth curve** is due to **bremsstrahlung**. The **peaks** represent **characteristic X-rays**.",
        "Many low energy (**soft**) X-ray photons are absorbed in the **glass walls of the tube**.",
      ], figs: [f("xspectrum", "The spectrum of X-rays", 40)] },
    ],
    numbers: [["Filament material", "tungsten"], ["Lead, `Z = 82`", "converts 1%"], ["Aluminium, `Z = 13`", "converts 0.1%"], ["Kα", "`text(L) -> text(K)`"], ["Kβ", "`text(M) -> text(K)`"]],
    handwritten: ["Kα has high intensity and low energy. Kβ has low intensity and high energy."],
  },
  {
    id: "attenuation", num: "12", part: 2, lecture: "Lectures 7–8", pages: "41–43", title: "X-ray absorption and attenuation",
    short: "Which tissues absorb X-rays, the absorption law, and the half-value layer.",
    cover: f("curve", "Transmitted intensity against thickness", 42),
    sections: [
      { h: "How X-rays are absorbed", points: [
        "X-rays are **not absorbed equally** by all materials. If they were, they would not be very useful in diagnosis.",
        "**Heavy elements** such as calcium (bones) absorb **much better than light elements** such as carbon, oxygen and hydrogen (soft tissue), so bones stand out clearly.",
        "**Soft tissues** (fat, muscles and tumors) all absorb X-rays equally, so they are **difficult to distinguish** on an image.",
        "**Air** is a poor absorber of X-rays.",
      ] },
      { h: "The absorption law", points: [
        "**Attenuation** is the reduction of the beam due to the absorption of some of its photons.",
        "The un-attenuated (initial) intensity is `I_0`. After the patient is placed in the beam, it falls to `I`, the **transmitted intensity**.",
        "For a mono-energetic beam: `I = I_0 e^(-mu x)`, where `e = 2.718`.",
        "`x` is the thickness of the attenuator. `mu` is the linear attenuation (absorption) coefficient, which depends on the **type of material**.",
        "Heavy material (bone) has a **greater attenuation coefficient** than light material (soft tissue).",
        "The intensity **decreases exponentially** with the thickness of the absorber.",
      ], figs: [f("beam", "Initial and transmitted intensity", 41)] },
      { h: "Half-value layer", points: [
        "The **half-value layer (HVL)** is the thickness of a material that **reduces the beam intensity by one-half**.",
        "It is related to the absorption coefficient by `text(HVL) = 0.693/mu`.",
      ] },
    ],
    numbers: [["Absorption law", "`I = I_0 e^(-mu x)`"], ["Half-value layer", "`text(HVL) = 0.693/mu`"], ["Constant `e`", "`2.718`"]],
    handwritten: ["Transmitted intensity depends on the thickness, the type of material (absorption coefficient) and the amount of the initial beam.", "The reduction is in the intensity, not the energy.", "0.693 is `ln 2`, a constant."],
  },
  {
    id: "imaging", num: "13", part: 2, lecture: "Lectures 9–10", pages: "45–51", title: "Making an X-ray image",
    short: "Film, the three causes of blurring, and contrast media.",
    cover: f("penumbra", "How the penumbra forms", 47),
    sections: [
      { h: "Shadows on film", points: [
        "All that is needed is an **X-ray source and an X-ray film**. A good image at minimum exposure needs considerable knowledge and modern technology.",
        "X-rays **cannot be focused** as with a camera. The images are basically **shadows cast on film**.",
        "The film has a radiation-sensitive emulsion (**95% silver bromide and 5% silver iodide**) coated with **gelatin** to protect it from mechanical damage.",
        "Exposure causes chemical changes that blacken the film. The degree of blackening depends on the **amount of exposed X-ray**.",
        "**Bone** (high density) absorbs more X-rays, so it appears **more bright**. **Soft tissue** absorbs little, so its brightness decreases.",
      ], figs: [f("hand", "X-ray image of a hand", 45), f("bone", "Attenuation of bone, muscle and fat", 46)] },
      { h: "Problem 1: penumbra", points: [
        "The **penumbra** is the **blurred edge of the shadow**. It means “next to the shadow”.",
        "Its width is `P = (D/L) ℓ`, where `D` is the diameter of the X-ray source, `L` the distance from source to patient, and `ℓ` the distance from patient to film.",
        "Reduce it by using a **smaller diameter X-ray source**, or by moving the **object closer to the film**.",
      ], figs: [f("spot", "Effect of source size and distance", 48)] },
      { h: "Problem 2: scattered radiation", points: [
        "The amount of scatter depends on **tissue thickness**: the thicker the tissue, the greater the scatter.",
        "It is reduced with a **grid consisting of a series of lead strips**.",
        "Un-scattered X-rays go through the strips, while most scattered radiation **strikes the lead and is absorbed**.",
        "An image taken with the grid is **clearer because of the reduced scatter**.",
      ], figs: [f("grid", "Antiscatter grid design", 49), f("gridab", "Without the grid (A) and with it (B)", 49)] },
      { h: "Problem 3: motion", points: [
        "The technologist asks you to **hold your breath**, since reducing motion reduces blurring.",
        "Heart motion cannot be held, so X-rays of the heart are **somewhat blurred**.",
        "This is reduced by making the **exposure as short as possible**.",
      ] },
      { h: "Contrast media", points: [
        "Radiologists use **contrast media** (high Z, or sometimes low Z, materials) to produce contrast between tissues of the **same absorption coefficient**.",
        "They are often **injected into the bloodstream** to show the arteries.",
        "**Barium compounds** are given orally to see parts of the **gastrointestinal tract (GIT)**.",
        "Gases are poorer absorbers than liquids and solids, so **air** can also be used as a contrast medium.",
      ], figs: [f("contrast", "Arteries shown with contrast media", 50), f("barium", "Barium and air as contrast media", 51)] },
    ],
    numbers: [["Film emulsion", "95% AgBr, 5% AgI"], ["Penumbra width", "`P = (D/L) ℓ`"], ["Causes of blurring", "penumbra, scatter, motion"]],
    handwritten: ["`L` (capital) is the source to patient distance. `ℓ` (small) is the patient to film distance."],
  },
  {
    id: "heat", num: "14", part: 3, lecture: "Lecture 11", pages: "54–57", title: "Conductive and infrared heat",
    short: "What heat does to tissue, and two ways of heating the body's surface.",
    cover: f("vaso", "Vasodilation in a heated area", 54),
    sections: [
      { h: "Therapeutic effects of heat", points: [
        "**Relaxation of the capillary system** (vasodilatation).",
        "**Increase in blood flow**, as blood moves to cool the heated area.",
        "**Enhancement of cellular growth**.",
        "Relaxation and increased blood flow benefit damaged tissue, although the details are not well understood.",
        "Physical methods of producing heat: **conductive heating, infrared (IR) radiant heating and diathermy**.",
      ] },
      { h: "The conductive method", points: [
        "If two objects at different temperatures are in contact, heat transfers **by conduction** from the **warmer object to the cooler one**.",
        "The heat flow rate `P` (heat `Q` transferred per unit time `t`) is `P = Q/t = kA (Delta T)/(Delta x)`.",
        "It depends on the **contact area** `A`, the **temperature difference** `Delta T`, the **thermal conductivity** `k` and the **distance (depth)** `Delta x`.",
        "Hot baths, hot packs, electric heating pads and occasionally hot paraffin transfer heat this way.",
        "It leads to **local surface heating**, since circulating blood removes heat that penetrates deep into the tissue.",
        "It is used for **superficial neuritis, sinusitis and back pain** (due to muscle spasm).",
      ], figs: [f("pack", "A hot pack heats by conduction", 55)] },
      { h: "Radiant infrared (IR) heat", points: [
        "It is also used for **surface heating** of the body.",
        "Man-made sources are glowing wire coils or **250 watt lamps**.",
        "The wavelengths used are between **800 and 1000 nm**. The handout gives a skin penetration of about **5–3 cm**.",
        "Water molecules absorb IR, which increases their **vibration motion** and raises the temperature.",
        "Excessive exposure causes **reddening (erythema)** and sometimes **swelling (edema)**. Very prolonged exposure causes **browning or hardening** of the skin.",
        "It is used for the same conditions as conductive heating, but is considered **more effective because the heat penetrates deeper**.",
      ], figs: [f("erythema", "Reddening and swelling from excess IR", 57)] },
    ],
    numbers: [["Heat flow rate", "`P = kA (Delta T)/(Delta x)`"], ["IR lamps", "250 W"], ["IR wavelengths", "800–1000 nm"], ["IR penetration (as printed)", "5–3 cm"]],
    handwritten: ["`P` is the heating rate, `Q` the quantity of heat, `k` the thermal conductivity of the material, `A` the contact surface area.", "The conductive method's formula page is starred."],
    check: "Page 56 prints an IR penetration depth of “5–3 cm” while also calling IR surface heating. The number is copied exactly as printed, so confirm the unit with your lecturer.",
  },
  {
    id: "diathermy", num: "15", part: 3, lecture: "Lecture 11", pages: "58–62", title: "Diathermy and ultrasonic waves",
    short: "Heating deep tissue with electric fields, microwaves and mechanical waves.",
    cover: f("swmol", "Three types of molecule in an electric field", 59),
    sections: [
      { h: "Shortwave diathermy", points: [
        "It heats **deeply located tissue** using **electric or magnetic fields** that alternate at high frequency (**27 MHz**).",
        "A high frequency AC signal is applied to the patient through an **induction coil or electrodes**, producing an alternating field in the tissue.",
        "The field acts on three types of molecule: **charged, dipolar and non-polar**.",
      ], figs: [f("swfield", "Producing the field with a coil or electrodes", 58)] },
      { h: "Molecules in an electric field", points: [
        "**Charged molecules (ions)** migrate along field lines. Repeated accelerations and collisions convert electrical energy to heat. At these frequencies they **oscillate about a mean position**, and heating is localized.",
        "**Dipolar molecules**, such as water, orient in the field. An alternating field makes them **rotate backwards and forwards**, and some rotational energy becomes heat.",
        "**Non-polar molecules** undergo a **distortion of their electron clouds**. The molecule as a whole does not move or rotate, so **minimal or no heat** is produced.",
      ], figs: [f("dipole", "Water is a dipolar molecule", 60), f("nonpolar", "Distorted electron cloud", 60)] },
      { h: "Microwave diathermy", points: [
        "It uses another form of **electromagnetic energy** and is usually **easier to apply** than shortwave diathermy.",
        "Microwaves are produced in a special tube called a **magnetron** and emitted from the applicator (**antenna**).",
        "The antenna is usually placed **several inches** from the region to be treated.",
        "The waves penetrate deep into the tissue, causing a **temperature rise and deep heating**.",
        "They increase the **rotational motion** of water molecules.",
        "It is used in treating injuries, **tendons and arthritis**.",
      ], figs: [f("microwave", "Microwave diathermy units", 61), f("magnetron", "A magnetron", 61)] },
      { h: "Ultrasonic waves", points: [
        "They are used for **deep heating** of body tissue.",
        "They are **completely different from electromagnetic waves**. They produce **mechanical motion like sound waves**, at a much higher frequency (**1 MHz**).",
        "The sound source is **directly in contact with the body**.",
        "Tissue particles move back and forth, similar to a **micro-massage**, which heats the tissue.",
        "It is useful in **relieving the scarring that often occurs in joint disease**, and greatly aids joints with limited motion.",
        "It deposits heat in **bones**, because they absorb ultrasound energy more effectively than soft tissue.",
      ], figs: [f("ultra", "Ultrasonic waves entering the skin", 62)] },
    ],
    numbers: [["Shortwave frequency", "27 MHz"], ["Ultrasonic frequency", "1 MHz"], ["Microwave source", "magnetron"], ["Antenna distance", "several inches"]],
    handwritten: ["AC means alternating current.", "Microwaves increase rotational motion.", "Ultrasonic waves are mechanical waves."],
  },
];

/* ------------------------------------------------------------------ */
/*  QUESTIONS                                                           */
/*  source "handout": printed in the PDF (pp. 27 and 52).               */
/*  source "notes": written from the PDF's text; correct answer first,  */
/*  then shuffled when a quiz starts.                                   */
/* ------------------------------------------------------------------ */
export interface Question {
  id: string; lesson: string; source: "handout" | "notes";
  q: string; options: string[]; answer: number; why: string; page: number;
}

const TF = ["True", "False"];
const h = (id: string, lesson: string, q: string, options: string[], answer: number, why: string, page: number): Question =>
  ({ id, lesson, source: "handout", q, options, answer, why, page });

const HANDOUT: Question[] = [
  h("h1", "intro", "True or false: neurons receive electrical messages through contacts called synapses.", TF, 0, "A neuron receives electrical messages from other neurons through contacts called synapses (p. 4).", 27),
  h("h2", "fibers", "True or false: the conduction speed of a neuron increases with decreasing the capacitance across its membrane.", TF, 0, "A decrease in either resistance or capacitance increases the propagation velocity (p. 11).", 27),
  h("h3", "intro", "True or false: the nerve fibers that transmit information from the brain to organs are called afferent nerves.", TF, 1, "Those are motor (efferent) nerves. Afferent nerves carry sensory information to the brain (p. 3).", 27),
  h("h4", "eeg", "True or false: occasionally an EEG taken during sleep shows a high frequency pattern called paradoxical sleep or rapid eye movement (REM).", TF, 0, "The eyes move during this period, and it appears to be associated with dreaming (p. 25).", 27),
  h("h5", "emg", "In the electromyogram (EMG), a … is inserted under the skin to measure single motor unit activity.", ["surface electrode", "concentric needle electrode", "corneal electrode", "silver electrode"], 1, "The concentric needle electrode measures single motor unit activity. A surface electrode measures many motor units (p. 14).", 27),
  h("h6", "action", "The action potential starts with a large amount of … passing to the inside of the cell.", ["Cl⁻", "K⁺", "protein ions", "Na⁺"], 3, "At stimulation the membrane becomes porous to Na⁺ ions, which pass through it and depolarize it (p. 7).", 27),
  h("h7", "potential", "At rest, …", ["the concentration of K⁺ ions is higher outside than inside", "the neuron is more negative inside than outside", "both A and B", "none of these"], 1, "There are more negative ions inside than outside. K⁺ is higher inside (150) than outside (5.5), so A is wrong (p. 5).", 27),
  h("h8", "attenuation", "True or false: during X-ray absorption, the half-value layer is inversely proportional to the attenuation coefficient.", TF, 0, "`text(HVL) = 0.693/mu`, so a larger `mu` gives a smaller HVL (p. 43).", 52),
  h("h9", "imaging", "True or false: to reduce the penumbra, we should increase the distance between the patient and the X-ray film.", TF, 1, "The penumbra is reduced by moving the object closer to the film (p. 48).", 52),
  h("h10", "imaging", "True or false: the technologist tells you to hold your breath to reduce the time of imaging.", TF, 1, "Holding your breath reduces motion, which reduces blurring (p. 50).", 52),
  h("h11", "xray", "… results when an electron passes near a nucleus.", ["Pair production", "Bremsstrahlung X-ray radiation", "Characteristic X-ray radiation", "None of these"], 1, "Near a nucleus the electron is deflected and decelerated, and loses energy as bremsstrahlung (p. 38).", 52),
  h("h12", "attenuation", "For a material with a half-value layer (HVL) of 8 cm, the linear attenuation coefficient (`mu`) is …", ["`0.087 text( mm)^(-1)`", "`0.87 text( cm)^(-1)`", "`0.087 text( cm)^(-1)`", "`0.87 text( mm)^(-1)`"], 2, "`mu = 0.693/text(HVL) = 0.693/8` `= 0.086625 text( cm)^(-1)`, so about 0.087 (pp. 43, 52).", 52),
  h("h13", "attenuation", "Light (low Z) elements are … absorbers of X-rays.", ["good", "poor", "intermediate", "not"], 1, "Heavy elements such as calcium absorb much better than light ones (p. 41).", 52),
];

type Row = [q: string, options: string[], why: string, page: number];
const NOTES: Record<string, Row[]> = {
  intro: [
    ["Biophysics is a bridge between …", ["biology and physics", "chemistry and physics", "biology and chemistry", "medicine and mathematics"], "This is the handout's first definition of the field.", 2],
    ["The central nervous system consists of …", ["the brain and the spinal cord", "the sensory and motor nerves", "the heart, intestines and glands", "the axon and terminals"], "The other division is the peripheral nervous system.", 3],
    ["Motor nerves are also called …", ["efferent nerves", "afferent nerves", "autonomic nerves", "sensory nerves"], "They carry information from the brain or spinal cord to the muscles or organ.", 3],
    ["Control by the autonomic nervous system is essentially …", ["involuntary", "voluntary", "sensory", "chemical"], "It controls internal organs such as the heart, intestines and glands.", 4],
    ["What is the basic structural unit of the nervous system?", ["The neuron", "The synapse", "The spinal cord", "The motor unit"], "The neuron receives, interprets and transmits electrical signals.", 4],
  ],
  potential: [
    ["The potential difference across the neuron membrane at rest is about …", ["−70 to −90 mV", "+70 to +90 mV", "−20 to −50 mV", "0 mV"], "This is the resting membrane potential.", 5],
    ["At rest, the neuron membrane is said to be …", ["polarized", "depolarized", "repolarized", "stimulated"], "Depolarization happens only after stimulation.", 5],
    ["In the Nernst equation, `z` stands for …", ["the valence of the ion", "the temperature in kelvin", "the Faraday constant", "the gas constant"], "`R` is the gas constant, `T` the temperature and `F` the Faraday constant.", 6],
    ["At room temperature (298 K), `(RT)/F` equals …", ["25 mV", "70 mV", "20 mV", "50 mV"], "This gives the short form `E_X = (25 text( mV))/z ln {:([X_o])/([X_i]):}`", 6],
    ["Which ion has the higher concentration outside the cell?", ["Na⁺", "K⁺", "The charged proteins", "None of them"], "Na⁺ is 150 outside and 15 inside. K⁺ is 150 inside and 5.5 outside.", 5],
  ],
  action: [
    ["About how large a change in potential is needed to initiate the action potential?", ["20 mV", "5 mV", "90 mV", "150 mV"], "The text gives about 20 mV across the membrane.", 7],
    ["The point of original stimulation repolarizes because …", ["K⁺ ions have moved out", "Na⁺ ions have moved in", "M⁻ ions have moved out", "Cl⁻ ions have moved in"], "K⁺ moving out restores the resting potential.", 8],
    ["The action potential of cardiac muscle may last …", ["150 to 300 ms", "a few milliseconds", "15 to 30 ms", "1 to 3 seconds"], "In neurons it lasts only a few milliseconds.", 8],
    ["In the model of the resting potential, the membrane does not permit the passage of …", ["M⁻ (massive negative proteins)", "K⁺ (potassium ions)", "all small ions", "any ion"], "The membrane permits K⁺ but not M⁻.", 8],
    ["In the model, equilibrium is produced when K⁺ movement due to diffusion is balanced by movement due to …", ["the electrical force of the dipole layer", "the pressure of the cytosol", "the flow of M⁻ ions", "the heat of the cell"], "The dipole layer's electrical force retards the flow of K⁺.", 10],
  ],
  fibers: [
    ["Which two factors affect the propagation speed of the action potential?", ["Resistance and capacitance", "Temperature and pressure", "Length and color", "Voltage and frequency"], "A decrease in either one increases the speed.", 11],
    ["The action potential travelling from one node to the next is called …", ["saltatory conduction", "thermionic emission", "repolarization", "latency"], "It seems to jump from node to node.", 12],
    ["Myelinated fibers in man (~10 µm) conduct at about …", ["100 m/s", "20 m/s", "50 m/s", "10 m/s"], "Unmyelinated axons (~1 µm) conduct at 20 to 50 m/s.", 12],
    ["The time constant of the membrane is given by …", ["`tau = CR`", "`tau = C/R`", "`tau = R/C`", "`tau = C + R`"], "`C` is capacitance and `R` is resistance.", 12],
    ["Compared with an unmyelinated fiber of the same size, a myelinated section has …", ["low capacitance", "high capacitance", "equal capacitance", "more stored charge"], "It stores very little charge, so it depolarizes sooner.", 11],
    ["What restores the action potential to its original size?", ["The next node of Ranvier", "The myelin layer", "The Schwann cell nucleus", "The synapse"], "The reduced signal acts as a stimulus at the next node.", 12],
  ],
  emg: [
    ["A motor unit connects a branch of a neuron to …", ["25–2000 muscle fibers", "1–5 muscle fibers", "exactly 100 muscle fibers", "10,000 or more muscle fibers"], "They connect through motor end plates, the neuromuscular junction.", 13],
    ["At a low stimulating level, which response is seen?", ["H only", "M only", "Both H and M", "Neither"], "Some sensory nerves are activated but the motor nerves are not.", 15],
    ["At a large stimulating level, which response is seen?", ["M only", "H only", "Both H and M", "Neither"], "Both responses are seen at the level between low and large.", 16],
    ["The latency period is the time between …", ["stimulation and the beginning of the response", "two heartbeats", "depolarization and repolarization", "the M response and the H response"], "The action potential appears in the EMG after this period.", 15],
    ["A surface electrode attached to the skin measures signals from …", ["many motor units", "a single motor unit", "one muscle fiber", "the spinal cord"], "A concentric needle electrode is used for a single motor unit.", 14],
  ],
  velocity: [
    ["Two stimulus points are 0.25 m apart and the signal takes 4 ms between them. The velocity is …", ["62.5 m/s", "6.25 m/s", "100 m/s", "1 m/s"], "`v = x/t = 0.25/0.004 = 62.5 text( m/s)`", 17],
    ["Typical nerve conduction velocities are …", ["40 to 60 m/s", "1 to 10 m/s", "150 to 300 m/s", "5 to 15 m/s"], "A velocity below 10 m/s would indicate a problem.", 19],
    ["For sensory nerves, the stimulus is applied …", ["at one site, with several recording electrodes", "at two sites, with one recording electrode", "at every electrode", "at the spinal cord only"], "Two stimulus sites are used for motor nerves.", 18],
    ["Nerve damage often results in …", ["a decreased conduction velocity", "an increased conduction velocity", "a larger H response", "a higher resting potential"], "This is why the velocity is measured.", 19],
    ["In a sensory nerve the signal travels 0.20 m in 4 ms. The velocity is …", ["50 m/s", "58 m/s", "62.5 m/s", "80 m/s"], "`0.20/0.004 = 50 text( m/s)`", 18],
  ],
  ecg: [
    ["The SA node (pacemaker) is located in the …", ["right atrium", "left atrium", "right ventricle", "left ventricle"], "It fires about 72 times per minute.", 20],
    ["The P wave represents …", ["atrial depolarization and contraction", "ventricular depolarization", "ventricular repolarization", "ventricular contraction"], "It is the first event of the heart cycle.", 21],
    ["The QRS complex represents …", ["ventricular depolarization", "atrial depolarization", "ventricular repolarization", "blood moving from atria to ventricles"], "Atrial repolarization happens at the same time and is not seen separately.", 21],
    ["The T wave represents …", ["ventricular repolarization", "ventricular depolarization", "atrial contraction", "atrial depolarization"], "Ventricular contraction occurs just before it, between S and T.", 21],
    ["If the SA signal does not reach the ventricle, the AV node controls the heartbeat at …", ["30 to 50 beats/min", "70 to 80 beats/min", "72 beats/min", "100 to 120 beats/min"], "This is much lower than the normal 70 to 80 beats/min.", 22],
    ["Which chamber pumps blood into the general circulation?", ["Left ventricle", "Right ventricle", "Left atrium", "Right atrium"], "The right ventricle pumps blood to the lungs.", 19],
  ],
  eeg: [
    ["Alpha waves have a frequency of …", ["8 to 13 Hz", "4 to 7 Hz", "0.5 to 3.5 Hz", "greater than 13 Hz"], "Alpha is the normal band.", 24],
    ["Which waves are the slowest?", ["Delta", "Theta", "Alpha", "Beta"], "Delta waves are 0.5 to 3.5 Hz.", 24],
    ["The amplitude of EEG signals is about …", ["50 µV", "50 mV", "1 mV", "5 V"], "It is so low that external interference is a serious problem.", 24],
    ["In routine exams, how many EEG channels are recorded simultaneously?", ["18", "20", "2", "12"], "The standard system uses 20 electrodes, recorded on 18 channels.", 23],
    ["In the region of a brain tumor, electrical activity is …", ["reduced", "increased", "unchanged", "always in the beta band"], "The EEG can therefore help to confirm a tumor.", 24],
    ["From light sleep to deep sleep, the EEG signal's …", ["amplitude increases and frequency decreases", "amplitude decreases and frequency increases", "amplitude and frequency both increase", "amplitude and frequency both decrease"], "Paradoxical (REM) sleep is different: it shows a high frequency pattern.", 24],
  ],
  eye: [
    ["The ERG records potential changes when the retina is exposed to …", ["a flash of light", "a loud sound", "an electric field", "eye movement"], "Eye movement is recorded by the EOG.", 25],
    ["Which ERG wave is absent in a patient with inflammation of the retina?", ["B wave", "A wave", "C wave", "P wave"], "The B wave arises in the retina.", 26],
    ["The A wave of the ERG reflects the activity of the …", ["photoreceptors", "bipolar cells", "Müller cells", "amacrine cells"], "The other three are indicated by the B wave.", 26],
    ["The EOG records potential changes due to …", ["eye movement", "a flash of light", "sleep", "muscle contraction in the arm"], "A pair of electrodes is attached near the eye.", 26],
    ["The EOG potential is zero when the eye is …", ["fixed on the 0° reference spot", "closed", "moving horizontally", "exposed to light"], "The potential changes with horizontal movement of the eyeball.", 26],
  ],
  radiation: [
    ["Which of these is ionizing radiation?", ["X-rays", "Infrared", "Microwaves", "Radiofrequency"], "Part of ultraviolet, X-rays and gamma rays are ionizing.", 29],
    ["Isotopes of an element have the same number of … but different numbers of …", ["protons; neutrons", "neutrons; protons", "neutrons; electrons", "nucleons; protons"], "They have the same atomic number and different mass numbers.", 32],
    ["The difference between the mass of a nucleus and the sum of its parts is called the …", ["mass defect", "decay constant", "ionization potential", "half-value layer"], "This difference is the binding energy.", 31],
    ["Which element has the highest binding energy per nucleon?", ["Iron-56", "Uranium-238", "Carbon-12", "Helium-4"], "The binding energy curve on page 31 peaks at iron-56.", 31],
    ["How can isotopes be separated?", ["By physical devices such as centrifugation", "By chemical techniques", "By heating only", "They cannot be separated"], "They share chemical properties but have different atomic masses.", 32],
    ["A greater decay constant (`lambda`) means …", ["faster decay", "slower decay", "a heavier nucleus", "no decay"], "Less time is needed for the nuclei to become stable.", 33],
    ["The charge of an alpha particle is …", ["+2", "+1", "0", "−1"], "It is a helium-4 nucleus.", 30],
  ],
  xray: [
    ["The filament of the X-ray tube is made of …", ["tungsten", "lead", "aluminium", "copper"], "Tungsten is chosen for its high melting point.", 35],
    ["The cathode supplies electrons by …", ["thermionic emission", "bremsstrahlung", "radioactive decay", "conduction"], "The filament is heated to release electrons.", 35],
    ["A Kα X-ray is emitted when an electron falls from …", ["the L shell to the K shell", "the M shell to the K shell", "the K shell to the L shell", "the M shell to the L shell"], "M to K gives Kβ.", 40],
    ["In the X-ray spectrum, the peaks represent …", ["characteristic X-rays", "bremsstrahlung", "soft X-rays", "scattered X-rays"], "The broad smooth curve is bremsstrahlung.", 40],
    ["Most of the energy of the electrons striking the target becomes …", ["heat", "X-rays", "light", "electric current"], "So the anode needs a high melting point.", 37],
    ["Increasing the potential difference on the tube gives …", ["faster electrons and more X-rays", "slower electrons and more X-rays", "faster electrons and fewer X-rays", "no change in X-rays"], "The electrons penetrate further into the region of the nucleus.", 39],
    ["The function of the focusing cup is to …", ["direct electrons to the focal spot", "cool the anode", "absorb soft X-rays", "heat the filament"], "It is negatively charged.", 36],
  ],
  attenuation: [
    ["The absorption law for a mono-energetic X-ray beam is …", ["`I = I_0 e^(-mu x)`", "`I = I_0 mu x`", "`I = I_0/(mu x)`", "`I = I_0 + e^(mu x)`"], "`I_0` is the initial intensity, `mu` the coefficient and `x` the thickness.", 42],
    ["The half-value layer is the thickness that reduces the beam intensity …", ["by one-half", "to zero", "by one-quarter", "by 0.693"], "It is given by `text(HVL) = 0.693/mu`.", 43],
    ["Which has the greater attenuation coefficient?", ["Bone", "Fat", "Muscle", "Air"], "Heavy material has a greater coefficient than light material.", 42],
    ["Why are fat, muscles and tumors hard to distinguish on an X-ray image?", ["They absorb X-rays equally", "They absorb no X-rays", "They contain calcium", "They scatter no X-rays"], "Contrast media are used to solve this problem.", 41],
  ],
  imaging: [
    ["The penumbra is …", ["the blurred edge of the shadow", "the brightest part of the film", "the coating of the film", "the focal spot"], "It means “next to the shadow”.", 47],
    ["The amount of scattered radiation is reduced by using …", ["a grid of lead strips", "a larger source", "gelatin", "barium compounds"], "Scattered radiation strikes the lead strips and is absorbed.", 48],
    ["The emulsion of modern X-ray film contains …", ["95% silver bromide and 5% silver iodide", "95% silver iodide and 5% silver bromide", "50% of each", "100% silver bromide"], "Gelatin protects it from mechanical damage.", 45],
    ["Blurring from heart motion can be reduced by …", ["making the exposure as short as possible", "holding your breath", "using a larger source", "moving away from the film"], "Heart motion itself cannot be held.", 50],
    ["Which contrast medium is given orally to see the gastrointestinal tract?", ["Barium compounds", "Silver bromide", "Lead", "Calcium"], "Air can also be used as a contrast medium.", 51],
    ["Which change reduces the penumbra?", ["A smaller diameter X-ray source", "A larger diameter X-ray source", "Moving the patient away from the film", "A thicker tissue"], "From `P = (D/L) ℓ`, a smaller `D` gives a smaller `P`.", 48],
  ],
  heat: [
    ["In conduction, heat transfers …", ["from the warmer object to the cooler one", "from the cooler object to the warmer one", "only through a vacuum", "only when temperatures are equal"], "The two objects must be in contact.", 55],
    ["Conductive heating leads to …", ["local surface heating", "deep heating of bones", "heating of the whole body", "no change in temperature"], "Circulating blood removes heat that penetrates deep into the tissue.", 56],
    ["The IR wavelengths used in heat therapy are between …", ["800 and 1000 nm", "80 and 100 nm", "400 and 700 nm", "1 and 27 MHz"], "The lamps used are 250 watts.", 56],
    ["When water molecules absorb IR, they increase their …", ["vibration motion", "rotational motion", "electric charge", "binding energy"], "Microwaves are the ones that increase rotational motion.", 56],
    ["Reddening of the skin from excessive IR exposure is called …", ["erythema", "edema", "neuritis", "vasodilatation"], "Edema is the swelling.", 57],
    ["If the contact area `A` doubles and nothing else changes, the heat flow rate `P` …", ["doubles", "halves", "stays the same", "becomes zero"], "`P = kA (Delta T)/(Delta x)`, so `P prop A`.", 55],
  ],
  diathermy: [
    ["Shortwave diathermy uses fields that alternate at …", ["27 MHz", "1 MHz", "250 MHz", "72 Hz"], "It heats deeply located tissue.", 58],
    ["Which molecules produce minimal or no heat in an alternating electric field?", ["Non-polar molecules", "Dipolar molecules", "Charged molecules", "Water molecules"], "Only their electron clouds are distorted.", 60],
    ["Microwaves are produced in a special tube called a …", ["magnetron", "cyclotron", "cathode", "microelectrode"], "They are then emitted from the antenna.", 61],
    ["Ultrasonic waves are …", ["mechanical waves", "electromagnetic waves", "X-rays", "magnetic fields"], "They are like sound waves at a much higher frequency (1 MHz).", 62],
    ["Ultrasound is useful for heating bones because bones …", ["absorb ultrasound better than soft tissue", "reflect all ultrasound", "contain more water", "are closer to the skin"], "Soft tissue absorbs ultrasound energy less effectively.", 62],
    ["In an alternating field, dipolar molecules such as water …", ["rotate backwards and forwards", "stay still", "lose electrons", "migrate out of the tissue"], "Some of their rotational energy is converted to heat.", 60],
  ],
};

export const QUESTIONS: Question[] = [
  ...HANDOUT,
  ...Object.entries(NOTES).flatMap(([lesson, rows]) =>
    rows.map(([q, options, why, page], i): Question => ({ id: `${lesson}-${i}`, lesson, source: "notes", q, options, answer: 0, why, page }))),
];

/* ------------------------------------------------------------------ */
/*  TERMS — used by both the flashcards and the glossary                */
/* ------------------------------------------------------------------ */
export interface Term { id: string; term: string; lesson: string; def: string; page: number }
const T = (lesson: string, rows: [string, string, number][]): Term[] =>
  rows.map(([term, def, page], i) => ({ id: `${lesson}-t${i}`, term, lesson, def, page }));

export const TERMS: Term[] = [
  ...T("intro", [
    ["Biophysics", "A bridge between biology and physics. It applies physics to understand how biological systems work.", 2],
    ["Afferent nerves", "Sensory nerves, which transmit sensory information to the brain.", 3],
    ["Efferent nerves", "Motor nerves, which transmit information from the brain or spinal cord to the muscles or organ.", 3],
    ["Autonomic nervous system", "Controls internal organs such as the heart, intestines and glands. It is essentially involuntary.", 4],
    ["Neuron", "A nerve cell, the basic structural unit of the nervous system. It receives, interprets and transmits electrical signals.", 4],
    ["Synapse", "The contact through which a neuron receives electrical messages from other neurons.", 4],
  ]),
  ...T("potential", [
    ["Resting membrane potential", "The potential difference across the neuron membrane at rest, about −70 to −90 mV.", 5],
    ["Nernst equation", "`E_X = (RT)/(zF) ln {:([X]_o)/([X]_i):}`. It gives the equilibrium membrane potential for any ion.", 6],
  ]),
  ...T("action", [
    ["Depolarization", "At stimulation, Na⁺ ions pass through the membrane and the inside goes positive.", 7],
    ["Repolarization", "Recovery of the resting potential, because K⁺ ions have moved out.", 8],
    ["Action potential", "The large change in the resting potential at the point of stimulation.", 7],
    ["Dipole layer", "The charge layers around the membrane made by K⁺ diffusion. Its electrical force retards the flow of K⁺.", 9],
  ]),
  ...T("fibers", [
    ["Myelin", "A fatty insulating layer that covers the membrane of some axons.", 10],
    ["Node of Ranvier", "A small un-insulated gap, repeated every few millimeters along the axon.", 10],
    ["Saltatory conduction", "The action potential seems to jump from one node of Ranvier to the next.", 12],
    ["Time constant (`tau`)", "`tau = CR`. It controls the rate at which the membrane potential changes. Velocity is inversely related to it.", 12],
  ]),
  ...T("emg", [
    ["Motor unit", "A branch of a neuron connected to 25–2000 muscle fibers.", 13],
    ["Electromyogram (EMG)", "The record of the potentials from muscles during movement.", 13],
    ["Latency period", "The time between stimulation and the beginning of the response.", 15],
    ["H response", "The delayed Hoffman response. It is a reflex, seen at low and increased stimulus levels.", 15],
    ["M response", "Direct activation of the motor nerve. It is seen at increased and large stimulus levels.", 15],
  ]),
  ...T("velocity", [
    ["Conduction velocity", "`v = x/t`. It is typically 40 to 60 m/s, and below 10 m/s indicates a problem.", 19],
  ]),
  ...T("ecg", [
    ["SA node", "The sinoatrial node, or pacemaker. Special cells in the right atrium that fire about 72 times per minute.", 20],
    ["AV node", "The atrioventricular node. It initiates the depolarization of the right and left ventricles.", 20],
    ["Electrocardiogram (ECG)", "The record of the heart's potentials on the skin.", 21],
    ["P wave", "Atrial depolarization and contraction.", 21],
    ["QRS complex", "Ventricular depolarization.", 21],
    ["T wave", "Ventricular repolarization.", 21],
  ]),
  ...T("eeg", [
    ["Electroencephalogram (EEG)", "The recording of the electrical signals from the brain, about 50 µV in amplitude.", 22],
    ["Delta waves", "Slow EEG waves, 0.5 to 3.5 Hz.", 24],
    ["Theta waves", "Intermediate slow EEG waves, 4 to 7 Hz.", 24],
    ["Alpha waves", "Normal EEG waves, 8 to 13 Hz.", 24],
    ["Beta waves", "Fast EEG waves, greater than 13 Hz.", 24],
    ["Epilepsy", "A burst of uncontrolled electrical activity within brain cells.", 24],
    ["Paradoxical sleep (REM)", "A high frequency EEG pattern during sleep. The eyes move, and it is associated with dreaming.", 25],
  ]),
  ...T("eye", [
    ["Electroretinogram (ERG)", "The recording of potential changes in the eye when the retina is exposed to a flash of light.", 25],
    ["Electrooculogram (EOG)", "The recording of potential changes due to eye movement.", 26],
  ]),
  ...T("radiation", [
    ["Radiation", "Energy transmitted by particles or electromagnetic waves.", 29],
    ["Ionization potential", "The energy required to remove one electron from the outer energy level of an element.", 29],
    ["Binding energy", "The energy that binds the protons and neutrons together inside the nucleus.", 31],
    ["Mass defect", "The difference between the mass of the nucleus and the sum of the masses of its constituents.", 31],
    ["Isotopes", "Atoms with the same number of protons but different numbers of neutrons.", 32],
    ["Decay", "The ejection of a particle from an unbalanced nucleus. It continues until a stable isotope is reached.", 33],
    ["Decay constant (`lambda`)", "Describes the rate of decay of a radionuclide. The greater it is, the faster the decay.", 33],
  ]),
  ...T("xray", [
    ["Thermionic emission", "The way the heated filament of the cathode supplies electrons.", 35],
    ["Focal spot", "The well-defined area of the target that the electrons strike.", 36],
    ["Bremsstrahlung", "Braking radiation. X-rays produced when a high-speed electron is deflected and decelerated near a nucleus.", 38],
    ["Characteristic X-rays", "X-rays produced when a knocked-out K-electron is replaced by an electron from an outer shell.", 39],
  ]),
  ...T("attenuation", [
    ["Attenuation", "The reduction of an X-ray beam due to the absorption of some of its photons.", 41],
    ["Half-value layer (HVL)", "The thickness of a material that reduces the beam intensity by one-half. `text(HVL) = 0.693/mu`.", 43],
  ]),
  ...T("imaging", [
    ["Penumbra", "The blurred edge of the shadow. `P = (D/L) ℓ`.", 47],
    ["Antiscatter grid", "A series of lead strips that absorbs scattered radiation and gives a clearer image.", 48],
    ["Contrast media", "Materials that produce contrast between tissues of the same absorption coefficient.", 50],
  ]),
  ...T("heat", [
    ["Vasodilatation", "Relaxation of the capillary system in a heated area.", 54],
    ["Conductive heating", "Heat transfer by contact, from the warmer object to the cooler one. It heats the surface.", 55],
    ["Erythema", "Reddening of the skin from excessive IR exposure.", 57],
    ["Edema", "Swelling, sometimes caused by excessive IR exposure.", 57],
  ]),
  ...T("diathermy", [
    ["Shortwave diathermy", "Heating of deep tissue using electric or magnetic fields that alternate at 27 MHz.", 58],
    ["Microwave diathermy", "Deep heating with microwaves, which increase the rotational motion of water molecules.", 61],
    ["Magnetron", "The special tube that produces microwaves.", 61],
    ["Ultrasonic waves", "Mechanical waves of about 1 MHz, used for deep heating of tissue.", 62],
  ]),
];

/* ------------------------------------------------------------------ */
/*  WORKED PROBLEMS AND WRITTEN QUESTIONS FROM THE LECTURE HANDOUT      */
/* ------------------------------------------------------------------ */
export const PROBLEMS: { q: string; steps: string[]; answer: string; page: number; solvedInHandout: boolean }[] = [
  { q: "The outside and inside concentrations of the `text(Ca)^(+2)` ion are 20 and 40 g/l. Find its equilibrium membrane potential, given that `(RT)/F` is 25 mV.", steps: ["`E_X = (25 text( mV))/z ln {:([X_o])/([X_i]):}`, with `z = +2`", "`E_X = 25/(+2) ln(20/40)`", "`E_X = 12.5 xx (-0.693)`"], answer: "`E_X ~~ -8.7 text( mV)`", page: 6, solvedInHandout: false },
  { q: "Stimulus points 1 and 2 on a motor nerve are 0.25 m apart. Their latencies are 4 ms and 8 ms. Find the conduction velocity.", steps: ["`t = 8 - 4 = 4 text( ms) = 0.004 text( s)`", "`v = x/t = (0.25 text( m))/(0.004 text( s))`"], answer: "`v = 62.5 text( m/s)`", page: 17, solvedInHandout: true },
  { q: "In a sensory nerve, the response travels 0.25 m from electrode 1 to electrode 2 in 4.3 ms. Find the velocity.", steps: ["`v = (0.25 text( m))/(4.3 xx 10^(-3) text( s))`"], answer: "`v = 58 text( m/s)`", page: 18, solvedInHandout: true },
  { q: "For the same sensory nerve, calculate the conduction velocity between points 1 and 3. The responses arrive at 2.7 ms and 11 ms.", steps: ["`x = 0.25 + 0.20 = 0.45 text( m)`", "`t = 11 - 2.7 = 8.3 text( ms) = 0.0083 text( s)`", "`v = x/t = 0.45/0.0083`"], answer: "`v ~~ 54 text( m/s)`", page: 19, solvedInHandout: false },
  { q: "Calculate the transmitted intensity of an X-ray beam after passing through 7 mm of tissue. The initial intensity is 1000 photon/cm² and `mu = 0.69 text( cm)^(-1)`.", steps: ["`x = 7 text( mm) = 0.7 text( cm)`", "`I = I_0 e^(-mu x)`", "`I = 1000 xx 2.718^(-0.69 xx 0.7)`"], answer: "`I = 617 text( photon/cm)^2`", page: 43, solvedInHandout: true },
  { q: "A material has a half-value layer of 8 cm. Find its linear attenuation coefficient.", steps: ["`text(HVL)/1 = 0.693/mu`", "`text(HVL) xx mu = 0.693`", "`mu = 0.693/text(HVL) = 0.693/8` `= 0.086625 text( cm)^(-1)`"], answer: "`mu = 0.087 text( cm)^(-1)`", page: 52, solvedInHandout: true },
];

export const WRITTEN: { q: string; a: string; page: number; img?: Fig }[] = [
  { q: "Draw the ECG and define each part of the signal.", a: "P wave: atrial depolarization and contraction. P–Q segment: time of blood movement from atria to ventricles. QRS complex: ventricular depolarization. Between S and T: ventricular contraction. T wave: ventricular repolarization.", page: 27, img: f("ecg", "The ECG trace", 21) },
  { q: "Where does ionizing radiation come from?", a: "It comes from the excited (unstable) nuclei of atoms of some radioactive elements (radionuclides).", page: 31 },
  { q: "Why do these nuclei emit radiation?", a: "To reach stability by getting rid of the excess energy that they have.", page: 31 },
  { q: "Why do these nuclei have excess energy?", a: "One main reason is an unbalanced number of protons and neutrons, where the repulsion between protons is not balanced by the available neutrons. So they do not have sufficient binding energy.", page: 31 },
  { q: "What holds the constituents of a nucleus together?", a: "The binding energy binds the nucleons (protons and neutrons) inside the nucleus.", page: 31 },
  { q: "Where did the binding energy come from?", a: "The mass of the nucleus is less than the sum of the masses of its parts. `m_(text(nucleus)) < m_(text(proton)) + m_(text(neutron))`. The difference in mass is the binding energy. The greater the difference, the greater the stability of the nucleus.", page: 31 },
  { q: "Can we chemically separate isotopes?", a: "No. They have the same number of electrons and so the same chemical properties. They have different atomic masses, so physical devices such as centrifugation can separate them.", page: 32 },
  { q: "How can we artificially produce radionuclides?", a: "By bombarding stable nuclei with projectiles such as neutrons, high energy protons, alpha particles or gamma rays, produced with devices such as the cyclotron and nuclear reactors. Collisions are very unlikely, so a long time and an intense beam are needed. Example: `{::}_13^27 text(Al) + {::}_2^4 text(He) -> {::}_15^30 text(P) + {::}_0^1 text(n)`", page: 32 },
  { q: "What is saltatory conduction?", a: "The action potential seems to jump from one node of Ranvier to the next. The reduced signal acts as a stimulus at each node, which restores it to its original size and shape.", page: 12 },
];

/* ------------------------------------------------------------------ */
/*  PALETTES                                                            */
/* ------------------------------------------------------------------ */
export interface Palette { id: string; name: string; note: string; swatches: string[] }
export const PALETTES: Palette[] = [
  { id: "field",  name: "Forest green", note: "The original palette from your style.", swatches: ["#203C31", "#2D513C", "#DCE7C6", "#F8F9F4", "#677D54"] },
  { id: "marine", name: "Marine teal",  note: "Deep teal on cool paper.",               swatches: ["#17303B", "#1F5059", "#D3E5DF", "#F4F8F7", "#4E7D74"] },
  { id: "sepia",  name: "Sepia",        note: "Umber brown on aged paper.",             swatches: ["#3A2E21", "#6B4E29", "#EBDFC6", "#F7F3EA", "#8A6C38"] },
  { id: "plum",   name: "Plum",         note: "Dark plum with rose labels.",            swatches: ["#33222E", "#5B2E44", "#EBDAE1", "#F8F6F5", "#7C4A63"] },
  { id: "slate",  name: "Slate",        note: "Steel blue on cool grey.",               swatches: ["#1F2B33", "#2F4A5A", "#D8E2E6", "#F5F8F9", "#54707E"] },
  { id: "terra",  name: "Terracotta",   note: "Sienna on warm sand.",                   swatches: ["#38231B", "#7C4626", "#EFDECB", "#F9F5EF", "#945F36"] },
];

/* ------------------------------------------------------------------ */
/*  SAVED PROGRESS (this browser only)                                  */
/* ------------------------------------------------------------------ */
export interface QuizRecord {
  date: string; scope: string; total: number; correct: number;
  byLesson: Record<string, [correct: number, total: number]>;
}
export interface StudyRecord { quizzes: QuizRecord[]; known: string[]; read: string[] }
export const EMPTY_RECORD: StudyRecord = { quizzes: [], known: [], read: [] };

const KEY = "bp-handout-record";
export function loadRecord(): StudyRecord {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    const arr = (v: unknown) => (Array.isArray(v) ? v : []);
    return { quizzes: arr(p.quizzes), known: arr(p.known), read: arr(p.read) };
  } catch { return EMPTY_RECORD; }
}
export function saveRecord(r: StudyRecord) {
  try { localStorage.setItem(KEY, JSON.stringify(r)); } catch { /* storage unavailable */ }
}
export function loadTheme(): string {
  try { return localStorage.getItem("bp-theme") || "field"; } catch { return "field"; }
}
/* Reading display: text size in percent and bold text */
export interface DisplayPrefs { scale: number; bold: boolean }
export const DEFAULT_DISPLAY: DisplayPrefs = { scale: 100, bold: false };
const DISPLAY_KEY = "bp-display";
export function loadDisplay(): DisplayPrefs {
  try {
    const p = JSON.parse(localStorage.getItem(DISPLAY_KEY) ?? "{}");
    const scale = Number(p.scale);
    return { scale: scale >= 90 && scale <= 150 ? scale : 100, bold: p.bold === true };
  } catch { return DEFAULT_DISPLAY; }
}
export function saveDisplay(d: DisplayPrefs) {
  try { localStorage.setItem(DISPLAY_KEY, JSON.stringify(d)); } catch { /* storage unavailable */ }
}

export function saveTheme(t: string) {
  try { localStorage.setItem("bp-theme", t); } catch { /* storage unavailable */ }
}

/* ------------------------------------------------------------------ */
/*  HELPERS                                                             */
/* ------------------------------------------------------------------ */
export const lessonById = (id: string) => LESSONS.find(l => l.id === id);

/** scope: "all", "part-1".."part-3", or a lesson id */
export const inScope = (scope: string, lessonId: string) =>
  scope === "all" || scope === lessonId || scope === `part-${lessonById(lessonId)?.part}`;

export const scopeTitle = (scope: string) => {
  if (scope === "all") return "Whole handout";
  if (scope.startsWith("part-")) {
    const p = PARTS.find(x => `part-${x.n}` === scope);
    return p ? `Chapter ${p.n}: ${p.title}` : scope;
  }
  return lessonById(scope)?.title ?? scope;
};
