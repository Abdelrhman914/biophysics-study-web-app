/* Practical tutorial content from "biophysics practical tutorial .pdf".
   All maths is AsciiMath between backticks, with the pages' numbers and symbols. */
export interface LabBlock {
  h: string;
  points?: string[];
  table?: { head: string[]; rows: string[][] };
  figs?: { src: string; caption: string; page: number }[];
  check?: string;
}
export interface LabSection { id: string; title: string; label: string; pages: string; blocks: LabBlock[] }

const f = (src: string, caption: string, page: number) => ({ src: `lab_${src}`, caption, page });

export const LAB: LabSection[] = [
  { id: "intro", label: "Section 1", title: "Units and graphs", pages: "64–67", blocks: [
    { h: "Unit systems", table: { head: ["Quantity", "M.K.S (SI)", "c.g.s"], rows: [
      ["length (l)", "meter (m)", "centimeter (cm)"], ["mass (m)", "kilogram (kg)", "gram (g)"], ["time (t)", "second (s)", "second (s)"], ["force (F)", "newton (N)", "dyne"], ["energy, work (W)", "joule (J)", "erg"],
    ] } },
    { h: "Converting units", points: [
      "A **small number with a large unit** equals a **large number with a small unit**.",
      "`200 text( kg) = 200 xx 10^3 text( g)` `= 200 xx 10^3 xx 10^3 text( mg)` `= 200 xx 10^6 text( mg)`",
      "`5 text( cm) = 5 xx 10^(-2) text( m)` `= 5 xx 10^(-2) xx 10^9 text( nm)` `= 5 xx 10^7 text( nm)`",
      "`20 text( N) = 20 xx 10^5 text( dynes)`",
      "`5 text( erg) = 5 xx 10^(-7) text( J)`",
      "An area of `3 text( cm)^2 = 3 xx (10^(-2) text( m))^2` `= 3 xx 10^(-4) text( m)^2`",
      "A volume of `2 text( cm)^3 = 2 xx (10^(-2) text( m))^3` `= 2 xx 10^(-6) text( m)^3`",
      "**cm³ and ml are the same.** A volume of `2 text( ml) = 2 xx 10^(-3) text( Liter)` `= 2 xx 10^(-6) text( m)^3`, so `1 text( Liter) = 10^(-3) text( m)^3`.",
    ], table: { head: ["Prefix or unit", "Value"], rows: [
      ["centi (c)", "`10^(-2)`"], ["milli (m)", "`10^(-3)`"], ["micro (µ)", "`10^(-6)`"], ["nano (n)", "`10^(-9)`"], ["angstrom (Å)", "`10^(-10)`"], ["1 newton", "`10^5 text( dynes)`"], ["1 joule", "`10^7 text( erg)`"],
    ] } },
    { h: "Drawing a graph", points: [
      "Example: temperature T on the x-axis and electromotive force (emf) on the y-axis.",
      "**x-axis:** the range is 10–100 and we start from 0, so 11 lines of step 10 °C are a good choice. With more lines available, 22 lines of step 5 °C are better.",
      "**y-axis:** the range is 0–2.8, so use 28 lines of step 0.1 mv, or 14 lines of step 0.2 mv if you do not have enough.",
      "Each experimental point has an error, so the points usually **do not lie exactly on a straight line**.",
    ], table: { head: ["T (°C)", "emf (mv)"], rows: [["30", "0.2"], ["40", "0.5"], ["50", "0.9"], ["60", "1"], ["70", "1.3"], ["80", "2.5"], ["90", "2.1"], ["100", "3"]] } },
    { h: "The best line", points: [
      "The best line **passes through most of the points**, with the rest distributed equally on both sides.",
      "Draw a small circle around each point to represent the experimental error.",
      "To decrease the error, **repeat the experiment at least three times** and plot the average of each point.",
    ], figs: [f("bestline", "Drawing the best line", 65)] },
    { h: "Slope of a straight line", points: [
      "Choose any two points on the line, `(x_1, y_1)` and `(x_2, y_2)`.",
      "Calculate `(x_2 - x_1)` and `(y_2 - y_1)`, then divide: `text(Slope) = ((y_2 - y_1))/((x_2 - x_1))`",
      "Example: `text(Slope) = (y_2 - y_1)/(x_2 - x_1) = (2.5 - 0.5)/(90 - 42)` `= 2/48 = 0.042 text[ (mv/°C)]`",
    ], figs: [f("slope", "Calculating the slope", 66)] },
    { h: "Finding an unknown value", points: [
      "To find the temperature for 1.5 mv, draw a line perpendicular to the y-axis from 1.5 mv to the straight line.",
      "From that point, draw a line perpendicular to the x-axis. It reaches the unknown temperature, about **67 °C**.",
    ], figs: [f("unknown", "Reading an unknown temperature", 67)] },
  ] },

  { id: "scope", label: "Sections 2 and 3", title: "Cathode ray tube (oscilloscope)", pages: "69–73", blocks: [
    { h: "Aim", points: ["Determine the **amplitude, periodic time and frequency** of a given signal.", "Sketch the given signal."], figs: [f("signal", "A signal on the screen", 69)] },
    { h: "The tube", points: [
      "A **vacuum tube** containing a gas at a pressure of **0.01 mmHg**.",
      "An **electron gun** is at its narrow end.",
      "The inner side of the wide end is coated with a **fluorescent material such as zinc sulfide**.",
      "The electron gun (cathode) emits a beam of electrons, focused to a bright spot on the screen.",
      "Part of the electrons' **kinetic energy** passes to the fluorescent material, which gives **light**.",
      "The color of the light depends on the coating and on the energy of the falling electrons.",
    ] },
    { h: "Deflecting system", points: [
      "Two pairs of metal plates, `(x_1, x_2)` and `(y_1, y_2)`, produce two electric fields.",
      "The fields are perpendicular to each other and to the direction of the electrons.",
      "If the **vertical plates** `(x_1, x_2)` are connected to an alternating source, the field is in a horizontal plane and moves from right to left and back.",
      "If the frequency is **more than 16 Hz**, the eye sees a straight line because of **persistence of vision**.",
      "A voltage to be investigated is connected to the **horizontal plates** `(y_1, y_2)`.",
      "A carbon layer inside the wide end carries the electrons back to the cathode, so charge does not build up on the screen.",
    ], figs: [f("crt", "Electron gun, deflecting plates and screen", 70)] },
    { h: "Definitions", points: [
      "**Frequency** (`f`): the number of complete cycles per unit time.",
      "**Periodic time** (`T`): the time taken to complete one cycle of the wave.",
      "**Amplitude** (`A`): the maximum displacement of the wave.",
    ] },
    { h: "Task", points: [
      "Connect the generator to channel 1 or channel 2 of the oscilloscope to produce sine waves.",
      "Draw the sine wave you see on the screen.",
      "Read `V_(pp)` from the vertical divisions and volt/div. `text(Amplitude) = V_(pp)/2`",
      "Read `T` from the horizontal divisions and time/div. `text(Frequency) = 1/T`",
      "Try touching the electrodes with your hands to see electrical signals from your body.",
    ], figs: [f("scope", "Digital oscilloscope", 72)] },
  ] },

  { id: "ohm", label: "Section 4", title: "Ohm's law and resistivity", pages: "75–76", blocks: [
    { h: "Ohm's law", points: [
      "It relates the **potential difference** (`V`) across a conductor to the **current** (`I`) through it.",
      "At constant temperature, the current is **directly proportional** to the potential difference: `V prop I`, so `V = IR`.",
      "Most metals, such as brass, copper and stainless steel, are **ohmic**.",
      "`R` depends on the material and on its shape and size. For a wire, `R = rho L/A`, where `rho` is the resistivity.",
    ] },
    { h: "Task", points: [
      "Draw the relation between resistance and diameter.",
      "Predict how changing each variable affects the resistance.",
      "Explain the difference between **resistance and resistivity**.",
    ], table: { head: ["`D`", "`I` (A)", "`V` (V)", "`R` (Ω)"], rows: [["", "", "", ""], ["", "", "", ""], ["", "", "", ""]] } },
    { h: "Worked graph (handwritten)", table: { head: ["V (Volt)", "I (Amp)"], rows: [["2", "0.2"], ["4", "0.4"], ["6", "0.6"], ["8", "0.8"]] },
      points: [
        "`text(slope) = (Delta y)/(Delta x) = (y_2 - y_1)/(x_2 - x_1)` `= (0.6 - 0.4)/(6 - 4) = 0.1 text( V/A)`",
        "`text(Resistance) -> 1/text(slope) = 1/0.1 = 10 text( ohm)`",
      ],
      figs: [f("ohm", "Current against voltage", 76)],
      check: "The page writes the slope's unit as V/A. Current is on the y-axis, so the unit is A/V. The resistance of 10 Ω is correct." },
  ] },

  { id: "radiation", label: "Sections 5 to 7", title: "Radiation lab", pages: "78–85", blocks: [
    { h: "Aim", points: [
      "RadiationLab is an interactive simulation of a radioactivity experiment.",
      "Detect radiation using a **Geiger-Müller (GM) tube**.",
      "Verify the **absorption law** of γ-radiation.",
      "Find the **linear absorption coefficient** (`mu`) and **half-value thickness (HVT)** of different materials.",
    ], figs: [f("radlab", "The RadiationLab simulation", 78)] },
    { h: "Alpha, beta and gamma", points: [
      "**Alpha (α)** particles are two protons and two neutrons. They have the greatest mass, so they penetrate least: they cannot pass through paper or skin.",
      "**Beta (β)** particles are electrons with much lower mass. They pass through paper but are stopped by a thin sheet of metal.",
      "**Gamma (γ)** rays are electromagnetic radiation with great penetrating power. Stopping them needs thick lead or a concrete wall.",
      "**Ionizing radiation** has enough energy to remove an electron from an atom. This is called ionization.",
    ], figs: [f("penetrate", "Penetrating power", 79)] },
    { h: "Geiger-Müller tube", points: [
      "An **ionizing radiation detector**. It works by the ionization that the radiation produces in the filling gas.",
      "Handwritten note: the gas atoms are ionized by the **photoelectric effect, Compton scattering or pair production**.",
    ], figs: [f("gm", "GM tube and counter", 79)] },
    { h: "How γ-rays interact with matter", points: [
      "**Photoelectric effect:** the photon interacts with an **inner-bound electron**, producing an outgoing electron.",
      "**Compton scattering:** the photon interacts with a **loosely bound electron**, producing a recoil electron and a scattered photon.",
      "**Pair production:** a photon with energy **1.022 MeV** interacts with the field of the nucleus, producing a positron and an electron.",
    ], figs: [f("photo", "Photoelectric effect and Compton scattering", 80), f("pair", "Pair production", 80)] },
    { h: "Absorption law", points: [
      "`I = I_0 e^(-mu x)`, where `I` is the transmitted intensity and `I_0` the original intensity.",
      "`mu` is the linear absorption coefficient in `text(cm)^(-1)`; it depends on the type of absorber. `x` is the thickness in cm.",
      "Taking logarithms: `ln (I/I_0) = ln e^(-mu x)`",
      "`ln I - ln {:I_0:} = -mu x`",
      "`ln I = ln {:I_0:} - mu x`",
    ] },
    { h: "Procedure", points: [
      "Set the counter at the operating voltage (**890 V**).",
      "Put the source in front of the counter at a suitable distance.",
      "Place the material midway between source and counter and measure the counts per minute.",
      "Repeat with increasing thickness of absorber sheets.",
      "Plot `ln I` against the thickness `x` (cm). A straight line with a negative slope shows the absorption law is fulfilled.",
      "Then `mu = -text(slope)`, in `text(cm)^(-1)`.",
    ] },
    { h: "Half-value thickness", points: [
      "The thickness that reduces the original intensity `I_0` to **half** its value.",
      "`text(HVT or ) (X_(1//2)) = 0.693/mu`",
    ] },
  ] },

  { id: "viscosity", label: "Section 8", title: "Viscosity of a liquid (Stokes' method)", pages: "87–89", blocks: [
    { h: "Aim and theory", points: [
      "Find the **coefficient of viscosity** of a liquid by measuring the **terminal velocity** of a sphere.",
      "**Viscosity** is the property of a fluid by which internal resistance opposes the relative motion of its layers. It is the resistance of a fluid to flow.",
      "When liquid flows over a flat surface, a backward viscous force acts tangentially on every layer.",
      "The force depends on the area of the layer, its velocity and its distance from the surface.",
    ], figs: [f("viscosity", "Viscosity of a liquid simulation", 87)] },
    { h: "Stokes' law", points: [
      "Established by Sir George G. Stokes (1819–1903).",
      "A sphere falling through a very viscous liquid drags the layer touching it and feels a retarding force: `F = 6 pi eta r v`",
    ] },
    { h: "Procedure", points: [
      "Find the diameter `d` of the ball. Its radius is `r = d/2`.",
      "Place a meter scale vertically beside the jar.",
      "Mark points A and B with threads, **60 cm apart**. A is well below the surface, so the ball has reached terminal velocity there.",
      "Drop the ball gently. It falls with uniform velocity.",
      "Start the stopwatch at A and stop it at B. The velocity is `V = d/t`, where `d` is now the distance moved.",
    ] },
    { h: "Calculating the viscosity", points: [
      "`eta = 2/9 (r^2 (rho - sigma) g)/v`, where `rho` is the density of the sphere, `sigma` the density of the liquid and `g` gravity.",
      "Repeat with balls of different diameters and calculate `r^2/v` each time.",
      "Plot `r^2` on the x-axis and velocity on the y-axis. Then `eta = 2/9 (rho - sigma) g 1/text(slope)`",
      "Handwritten on the page: `rho = 2600` (the ball) and `sigma = 1260` (the liquid), the densities in kg/m³ used in the simulation.",
    ] },
  ] },
];
