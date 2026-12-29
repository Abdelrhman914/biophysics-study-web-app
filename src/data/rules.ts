/* Every law and formula found in the user's three files.
   All maths is AsciiMath between backticks and is typeset by MathJax 3. */

export interface Rule {
  name: string;
  eq: string;
  also?: string[];               // the same rule rearranged, or its steps
  symbols: [string, string][];
  note?: string;
  source: string;
  lesson?: string;               // lesson id in the lecture handout
  problem?: string;              // worked problem id on the question sheet
  lab?: string;                  // practical tutorial section id
}

export interface RuleGroup { id: string; title: string; rules: Rule[] }

export const RULE_GROUPS: RuleGroup[] = [
  { id: "nerves", title: "Nerves and electrical signals", rules: [
    { name: "Nernst equation", eq: "`E_X = (RT)/(zF) ln {:([X]_o)/([X]_i):}`",
      symbols: [["`R`", "gas constant"], ["`T`", "temperature in kelvin"], ["`z`", "valence of the ion, with its sign"], ["`F`", "Faraday constant"], ["`[X]_o`", "concentration outside"], ["`[X]_i`", "concentration inside"]],
      source: "Lecture handout p. 6, question sheet p. 1", lesson: "potential", problem: "nernst" },
    { name: "Nernst equation at room temperature", eq: "`E_X = (25 text( mV))/z ln {:([X_o])/([X_i]):}`",
      symbols: [["`25 text( mV)`", "value of `(RT)/F` at 25 °C (298 K)"]],
      source: "Lecture handout p. 6", lesson: "potential", problem: "nernst" },
    { name: "RT/F at another temperature", eq: "`(RT)/F = (T xx 25)/298`",
      symbols: [["`T`", "new temperature in kelvin"]],
      note: "At 200 K: `(200 xx 25)/298 = 16.77`", source: "Question sheet p. 1", problem: "nernst" },
    { name: "Celsius to kelvin", eq: "`text(Kelvin) = text(Celsius) + 273`", also: ["`text(Celsius) = text(Kelvin) - 273`"],
      symbols: [["K", "temperature in kelvin"], ["°C", "temperature in Celsius"]],
      source: "Lecture handout p. 6", lesson: "potential" },
    { name: "Membrane time constant", eq: "`tau = CR`",
      symbols: [["`tau`", "time constant"], ["`C`", "capacitance"], ["`R`", "resistance"]],
      note: "Conduction velocity is inversely related to `tau`, so lowering `C` or `R` makes the signal faster.",
      source: "Lecture handout p. 12", lesson: "fibers" },
    { name: "Conduction velocity", eq: "`v = (x text[ (m)])/(t text[ (s)])`", also: ["`x = v t`", "`t = x/v`"],
      symbols: [["`v`", "velocity in m/s"], ["`x`", "distance in m"], ["`t`", "time in s"]],
      note: "Typical velocities are 40 to 60 m/s. Below 10 m/s indicates a problem.",
      source: "Lecture handout pp. 17–19, question sheet p. 1", lesson: "velocity", problem: "velocity" },
  ] },
  { id: "radiation", title: "X-rays and radiation", rules: [
    { name: "Absorption law", eq: "`I = I_0 e^(-mu x)`",
      symbols: [["`I`", "transmitted intensity"], ["`I_0`", "initial intensity"], ["`mu`", "linear absorption coefficient, `text(cm)^(-1)`"], ["`x`", "absorber thickness, cm"]],
      source: "Lecture handout p. 42, tutorial p. 81, question sheet p. 2", lesson: "attenuation", problem: "attenuation", lab: "radiation" },
    { name: "Absorption law as a straight line", eq: "`ln I = ln {:I_0:} - mu x`", also: ["`ln (I/I_0) = ln e^(-mu x)`", "`ln I - ln {:I_0:} = -mu x`", "`mu = -text(slope)`"],
      symbols: [["`ln I`", "plotted on the y-axis"], ["`x`", "plotted on the x-axis, cm"]],
      note: "If the graph is a straight line with a negative slope, the absorption law is fulfilled.",
      source: "Practical tutorial p. 81", lab: "radiation" },
    { name: "Half-value layer (thickness)", eq: "`text(HVL) = 0.693/mu`", also: ["`mu = 0.693/text(HVL)`", "`text(HVT or ) (X_(1//2)) = 0.693/mu`"],
      symbols: [["`text(HVL)`", "thickness that halves the intensity; also called HVT"], ["`mu`", "linear absorption coefficient"]],
      source: "Lecture handout p. 43, tutorial p. 85, question sheet p. 2", lesson: "attenuation", problem: "attenuation", lab: "radiation" },
    { name: "Penumbra width", eq: "`P = (D/L) ℓ`", also: ["`P = (D ℓ)/L`", "`ℓ = (PL)/D`"],
      symbols: [["`P`", "width of the penumbra"], ["`D`", "diameter of the X-ray source"], ["`ℓ`", "patient to film distance"], ["`L`", "source to patient distance"]],
      note: "A smaller `D` or `ℓ` gives a smaller penumbra. So does a larger `L`.",
      source: "Lecture handout p. 47, question sheet p. 3", lesson: "imaging", problem: "penumbra" },
    { name: "X-ray intensity and atomic number", eq: "`text(X-ray intensity) prop Z`",
      symbols: [["`Z`", "atomic number of the target"]],
      note: "Lead (`Z = 82`) converts 1% of the energy to X-rays; aluminium (`Z = 13`) converts 0.1%.",
      source: "Lecture handout p. 37", lesson: "xray" },
    { name: "Mass and energy", eq: "`E = M * C^2`",
      symbols: [["`E`", "energy"], ["`M`", "mass"], ["`C`", "speed of light"]],
      source: "Lecture handout p. 31", lesson: "radiation" },
    { name: "Mass defect", eq: "`m_(text(nucleus)) < m_(text(proton)) + m_(text(neutron))`",
      symbols: [["`m`", "mass"]],
      note: "The difference in mass is the binding energy. The greater it is, the more stable the nucleus.",
      source: "Lecture handout p. 31", lesson: "radiation" },
    { name: "Making an artificial radionuclide", eq: "`{::}_13^27 text(Al) + {::}_2^4 text(He) -> {::}_15^30 text(P) + {::}_0^1 text(n)`",
      symbols: [["`text(Al)`", "stable aluminium"], ["`text(He)`", "alpha particle"], ["`text(P)`", "radioactive phosphorus"], ["`text(n)`", "neutron"]],
      source: "Lecture handout p. 32", lesson: "radiation" },
  ] },
  { id: "heat", title: "Heat therapy", rules: [
    { name: "Heat flow by conduction", eq: "`P = Q/t = kA (Delta T)/(Delta x)`",
      symbols: [["`P`", "heating rate, J/s"], ["`Q`", "quantity of heat"], ["`t`", "time"], ["`k`", "thermal conductivity"], ["`A`", "contact area"], ["`Delta T`", "temperature difference"], ["`Delta x`", "depth"]],
      note: "A difference in °C is the same number in K.",
      source: "Lecture handout p. 55, question sheet p. 2", lesson: "heat", problem: "heat" },
  ] },
  { id: "lab", title: "Practical laboratory", rules: [
    { name: "Slope of a straight line", eq: "`text(Slope) = ((y_2 - y_1))/((x_2 - x_1))`",
      symbols: [["`(x_1, y_1)`", "first point on the line"], ["`(x_2, y_2)`", "second point on the line"]],
      source: "Practical tutorial p. 66", lab: "intro" },
    { name: "Ohm's law", eq: "`V = IR`", also: ["`V prop I`", "`I = V/R`", "`R = V/I`"],
      symbols: [["`V`", "potential difference, volt"], ["`I`", "current, ampere"], ["`R`", "resistance, ohm (Ω)"]],
      note: "Holds for a conductor kept at constant temperature.",
      source: "Practical tutorial p. 75", lab: "ohm" },
    { name: "Resistance of a wire", eq: "`R = rho L/A`", also: ["`rho = (RA)/L`"],
      symbols: [["`rho`", "resistivity of the material"], ["`L`", "length of the wire"], ["`A`", "cross-sectional area"]],
      source: "Practical tutorial p. 75", lab: "ohm" },
    { name: "Peak-to-peak voltage", eq: "`V_(pp) = text(vertical divisions) xx text(volt/div)`",
      symbols: [["volt/div", "voltage setting of one vertical division"]],
      source: "Practical tutorial p. 73", lab: "scope" },
    { name: "Amplitude", eq: "`text(Amplitude) = V_(pp)/2`",
      symbols: [["`V_(pp)`", "peak-to-peak voltage, volt"]],
      source: "Practical tutorial p. 73", lab: "scope" },
    { name: "Periodic time", eq: "`T = text(horizontal divisions) xx text(time/div)`",
      symbols: [["`T`", "time for one cycle, s"], ["time/div", "time setting of one horizontal division"]],
      source: "Practical tutorial p. 73", lab: "scope" },
    { name: "Frequency", eq: "`f = 1/T`", also: ["`T = 1/f`"],
      symbols: [["`f`", "frequency, Hz (`text(s)^(-1)`)"], ["`T`", "periodic time, s"]],
      source: "Practical tutorial p. 73", lab: "scope" },
    { name: "Stokes' law", eq: "`F = 6 pi eta r v`",
      symbols: [["`F`", "viscous drag force"], ["`eta`", "coefficient of viscosity"], ["`r`", "radius of the ball"], ["`v`", "velocity of the ball"]],
      source: "Practical tutorial p. 88", lab: "viscosity" },
    { name: "Coefficient of viscosity", eq: "`eta = 2/9 (r^2 (rho - sigma) g)/v`",
      symbols: [["`rho`", "density of the sphere"], ["`sigma`", "density of the liquid"], ["`g`", "gravity"], ["`r`", "radius of the sphere"], ["`v`", "terminal velocity"]],
      source: "Practical tutorial p. 89", lab: "viscosity" },
    { name: "Viscosity from the graph", eq: "`eta = 2/9 (rho - sigma) g 1/text(slope)`",
      symbols: [["slope", "slope of velocity (y) against `r^2` (x)"]],
      source: "Practical tutorial p. 89", lab: "viscosity" },
    { name: "Ball velocity and radius", eq: "`V = d/t`", also: ["`r = d/2`"],
      symbols: [["`d`", "in `V = d/t`: distance between marks A and B. In `r = d/2`: diameter of the ball"], ["`t`", "time to travel that distance"]],
      source: "Practical tutorial p. 88", lab: "viscosity" },
  ] },
];

export const CONVERSIONS: [string, string][] = [
  ["centi (c)", "`10^(-2)`"], ["milli (m)", "`10^(-3)`"], ["micro (µ)", "`10^(-6)`"], ["nano (n)", "`10^(-9)`"],
  ["angstrom (Å)", "`10^(-10) text( m)`"], ["newton", "`1 text( N) = 10^5 text( dynes)`"], ["joule", "`1 text( J) = 10^7 text( erg)`"],
  ["litre", "`1 text( Liter) = 10^(-3) text( m)^3`"], ["cm³ and ml", "`1 text( cm)^3 = 1 text( ml)`"],
];
