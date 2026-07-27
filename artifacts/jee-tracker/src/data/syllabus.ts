export interface Topic {
  id: string;
  name: string;
}

export interface Unit {
  id: string;
  number: number;
  name: string;
  topics: Topic[];
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  units: Unit[];
}

export const syllabus: Subject[] = [
  {
    id: "mathematics",
    name: "Mathematics",
    color: "blue",
    units: [
      {
        id: "math-1",
        number: 1,
        name: "Sets, Relations and Functions",
        topics: [
          { id: "math-1-1", name: "Sets and their representation" },
          { id: "math-1-2", name: "Union, intersection and complement of sets and their algebraic properties" },
          { id: "math-1-3", name: "Power set" },
          { id: "math-1-4", name: "Relations and types of relations" },
          { id: "math-1-5", name: "Equivalence relations" },
          { id: "math-1-6", name: "Functions: one-one, into and onto functions" },
          { id: "math-1-7", name: "Composition of functions" },
        ],
      },
      {
        id: "math-2",
        number: 2,
        name: "Complex Numbers and Quadratic Equations",
        topics: [
          { id: "math-2-1", name: "Complex numbers as ordered pairs of reals" },
          { id: "math-2-2", name: "Representation in form a+ib and Argand diagram" },
          { id: "math-2-3", name: "Algebra of complex numbers" },
          { id: "math-2-4", name: "Modulus and argument of a complex number" },
          { id: "math-2-5", name: "Quadratic equations in real and complex number systems" },
          { id: "math-2-6", name: "Relations between roots and coefficients, nature of roots" },
          { id: "math-2-7", name: "Formation of quadratic equations with given roots" },
        ],
      },
      {
        id: "math-3",
        number: 3,
        name: "Matrices and Determinants",
        topics: [
          { id: "math-3-1", name: "Matrices and algebra of matrices" },
          { id: "math-3-2", name: "Types of matrices" },
          { id: "math-3-3", name: "Determinants of order two and three" },
          { id: "math-3-4", name: "Evaluation of determinants and area of triangles" },
          { id: "math-3-5", name: "Adjoint and inverse of a square matrix" },
          { id: "math-3-6", name: "Test of consistency and solution of simultaneous linear equations" },
        ],
      },
      {
        id: "math-4",
        number: 4,
        name: "Permutations and Combinations",
        topics: [
          { id: "math-4-1", name: "Fundamental principle of counting" },
          { id: "math-4-2", name: "Permutations: meaning of P(n,r)" },
          { id: "math-4-3", name: "Combinations: meaning of C(n,r)" },
          { id: "math-4-4", name: "Simple applications" },
        ],
      },
      {
        id: "math-5",
        number: 5,
        name: "Binomial Theorem and Its Simple Applications",
        topics: [
          { id: "math-5-1", name: "Binomial theorem for positive integral index" },
          { id: "math-5-2", name: "General term and middle term" },
          { id: "math-5-3", name: "Simple applications" },
        ],
      },
      {
        id: "math-6",
        number: 6,
        name: "Sequence and Series",
        topics: [
          { id: "math-6-1", name: "Arithmetic progressions" },
          { id: "math-6-2", name: "Geometric progressions" },
          { id: "math-6-3", name: "Insertion of arithmetic and geometric means between two numbers" },
          { id: "math-6-4", name: "Relation between A.M and G.M" },
        ],
      },
      {
        id: "math-7",
        number: 7,
        name: "Limit, Continuity and Differentiability",
        topics: [
          { id: "math-7-1", name: "Real-valued functions and algebra of functions" },
          { id: "math-7-2", name: "Polynomial, rational, trigonometric, logarithmic and exponential functions" },
          { id: "math-7-3", name: "Inverse functions and graphs of simple functions" },
          { id: "math-7-4", name: "Limits, continuity and differentiability" },
          { id: "math-7-5", name: "Differentiation of sum, difference, product and quotient of two functions" },
          { id: "math-7-6", name: "Differentiation of trigonometric, inverse trigonometric, logarithmic, exponential and composite functions" },
          { id: "math-7-7", name: "Derivatives of order up to two" },
          { id: "math-7-8", name: "Applications of derivatives: Rate of change, monotonic functions" },
          { id: "math-7-9", name: "Maxima and minima of functions of one variable" },
        ],
      },
      {
        id: "math-8",
        number: 8,
        name: "Integral Calculus",
        topics: [
          { id: "math-8-1", name: "Integral as anti-derivative" },
          { id: "math-8-2", name: "Fundamental integrals involving algebraic, trigonometric, exponential and logarithmic functions" },
          { id: "math-8-3", name: "Integration by substitution, by parts and by partial fractions" },
          { id: "math-8-4", name: "Integration using trigonometric identities" },
          { id: "math-8-5", name: "Fundamental theorem of calculus and properties of definite integrals" },
          { id: "math-8-6", name: "Evaluation of definite integrals" },
          { id: "math-8-7", name: "Determining areas of regions bounded by simple curves" },
        ],
      },
      {
        id: "math-9",
        number: 9,
        name: "Differential Equations",
        topics: [
          { id: "math-9-1", name: "Ordinary differential equations: order and degree" },
          { id: "math-9-2", name: "Solution by method of separation of variables" },
          { id: "math-9-3", name: "Solution of homogeneous differential equations" },
          { id: "math-9-4", name: "Solution of linear differential equations dy/dx + P(x)y = Q(x)" },
        ],
      },
      {
        id: "math-10",
        number: 10,
        name: "Co-ordinate Geometry",
        topics: [
          { id: "math-10-1", name: "Cartesian system: distance formula, section formula, locus" },
          { id: "math-10-2", name: "Slope of a line, parallel and perpendicular lines" },
          { id: "math-10-3", name: "Straight line: various forms of equations, intersection, angles between lines" },
          { id: "math-10-4", name: "Distance of a point from a line, centroid, orthocentre, circumcentre" },
          { id: "math-10-5", name: "Circle: standard and general form, radius and centre" },
          { id: "math-10-6", name: "Conic sections: parabola, ellipse and hyperbola in standard forms" },
        ],
      },
      {
        id: "math-11",
        number: 11,
        name: "Three Dimensional Geometry",
        topics: [
          { id: "math-11-1", name: "Coordinates in space, distance between two points" },
          { id: "math-11-2", name: "Section formula" },
          { id: "math-11-3", name: "Direction ratios and direction cosines" },
          { id: "math-11-4", name: "Angle between two intersecting lines" },
          { id: "math-11-5", name: "Equation of a line, skew lines and shortest distance" },
        ],
      },
      {
        id: "math-12",
        number: 12,
        name: "Vector Algebra",
        topics: [
          { id: "math-12-1", name: "Vectors and scalars" },
          { id: "math-12-2", name: "Addition of vectors" },
          { id: "math-12-3", name: "Components of a vector in 2D and 3D spaces" },
          { id: "math-12-4", name: "Scalar and vector products" },
        ],
      },
      {
        id: "math-13",
        number: 13,
        name: "Statistics and Probability",
        topics: [
          { id: "math-13-1", name: "Measures of dispersion: mean, median, mode of grouped and ungrouped data" },
          { id: "math-13-2", name: "Standard deviation, variance and mean deviation" },
          { id: "math-13-3", name: "Probability of an event" },
          { id: "math-13-4", name: "Addition and multiplication theorems of probability" },
          { id: "math-13-5", name: "Baye's theorem" },
          { id: "math-13-6", name: "Probability distribution of a random variable" },
        ],
      },
      {
        id: "math-14",
        number: 14,
        name: "Trigonometry",
        topics: [
          { id: "math-14-1", name: "Trigonometrical identities and functions" },
          { id: "math-14-2", name: "Inverse trigonometrical functions and their properties" },
        ],
      },
    ],
  },
  {
    id: "physics",
    name: "Physics",
    color: "green",
    units: [
      {
        id: "phy-1",
        number: 1,
        name: "Units and Measurements",
        topics: [
          { id: "phy-1-1", name: "Units of measurements, System of units, SI Units" },
          { id: "phy-1-2", name: "Fundamental and derived units" },
          { id: "phy-1-3", name: "Least count, significant figures" },
          { id: "phy-1-4", name: "Errors in measurements" },
          { id: "phy-1-5", name: "Dimensions of physical quantities, dimensional analysis and applications" },
        ],
      },
      {
        id: "phy-2",
        number: 2,
        name: "Kinematics",
        topics: [
          { id: "phy-2-1", name: "Frame of reference, motion in a straight line" },
          { id: "phy-2-2", name: "Speed, velocity, uniform and non-uniform motion" },
          { id: "phy-2-3", name: "Uniformly accelerated motion, velocity-time and position-time graphs" },
          { id: "phy-2-4", name: "Relations for uniformly accelerated motion, relative velocity" },
          { id: "phy-2-5", name: "Motion in a plane, projectile motion" },
          { id: "phy-2-6", name: "Uniform circular motion" },
        ],
      },
      {
        id: "phy-3",
        number: 3,
        name: "Laws of Motion",
        topics: [
          { id: "phy-3-1", name: "Force, inertia, Newton's first law of motion" },
          { id: "phy-3-2", name: "Momentum, Newton's second law of motion, impulse" },
          { id: "phy-3-3", name: "Newton's third law, conservation of linear momentum and applications" },
          { id: "phy-3-4", name: "Equilibrium of concurrent forces" },
          { id: "phy-3-5", name: "Static and kinetic friction, laws of friction, rolling friction" },
          { id: "phy-3-6", name: "Dynamics of uniform circular motion, centripetal force and applications" },
        ],
      },
      {
        id: "phy-4",
        number: 4,
        name: "Work, Energy and Power",
        topics: [
          { id: "phy-4-1", name: "Work done by constant and variable forces" },
          { id: "phy-4-2", name: "Kinetic and potential energies, work-energy theorem" },
          { id: "phy-4-3", name: "Power" },
          { id: "phy-4-4", name: "Potential energy of spring, conservation of mechanical energy" },
          { id: "phy-4-5", name: "Conservative and non-conservative forces, motion in vertical circle" },
          { id: "phy-4-6", name: "Elastic and inelastic collisions in 1D and 2D" },
        ],
      },
      {
        id: "phy-5",
        number: 5,
        name: "Rotational Motion",
        topics: [
          { id: "phy-5-1", name: "Centre of mass of two-particle system and rigid body" },
          { id: "phy-5-2", name: "Basic concepts of rotational motion: torque, angular momentum" },
          { id: "phy-5-3", name: "Conservation of angular momentum and applications" },
          { id: "phy-5-4", name: "Moment of inertia and radius of gyration" },
          { id: "phy-5-5", name: "Values of moments of inertia for simple geometrical objects" },
          { id: "phy-5-6", name: "Parallel and perpendicular axes theorems and applications" },
          { id: "phy-5-7", name: "Equilibrium of rigid bodies, rigid body rotation" },
          { id: "phy-5-8", name: "Equations of rotational motion, comparison with linear motion" },
        ],
      },
      {
        id: "phy-6",
        number: 6,
        name: "Gravitation",
        topics: [
          { id: "phy-6-1", name: "Universal law of gravitation" },
          { id: "phy-6-2", name: "Acceleration due to gravity and its variation with altitude and depth" },
          { id: "phy-6-3", name: "Kepler's law of planetary motion" },
          { id: "phy-6-4", name: "Gravitational potential energy and potential" },
          { id: "phy-6-5", name: "Escape velocity" },
          { id: "phy-6-6", name: "Motion of satellite: orbital velocity, time period and energy" },
        ],
      },
      {
        id: "phy-7",
        number: 7,
        name: "Properties of Solids and Liquids",
        topics: [
          { id: "phy-7-1", name: "Elastic behaviour, stress-strain relationship, Hooke's Law" },
          { id: "phy-7-2", name: "Young's modulus, bulk modulus and modulus of rigidity" },
          { id: "phy-7-3", name: "Fluid pressure, Pascal's law, effect of gravity on fluid pressure" },
          { id: "phy-7-4", name: "Viscosity, Stoke's law, terminal velocity, streamline and turbulent flow" },
          { id: "phy-7-5", name: "Bernoulli's principle and applications" },
          { id: "phy-7-6", name: "Surface energy, surface tension, angle of contact" },
          { id: "phy-7-7", name: "Application of surface tension: drops, bubbles and capillary rise" },
          { id: "phy-7-8", name: "Heat, temperature, thermal expansion, specific heat capacity, calorimetry" },
          { id: "phy-7-9", name: "Change of state, latent heat" },
          { id: "phy-7-10", name: "Heat transfer: conduction, convection and radiation" },
        ],
      },
      {
        id: "phy-8",
        number: 8,
        name: "Thermodynamics",
        topics: [
          { id: "phy-8-1", name: "Thermal equilibrium, concept of temperature, zeroth law" },
          { id: "phy-8-2", name: "Heat, work and internal energy" },
          { id: "phy-8-3", name: "First law of thermodynamics, isothermal and adiabatic processes" },
          { id: "phy-8-4", name: "Second law of thermodynamics: reversible and irreversible processes" },
        ],
      },
      {
        id: "phy-9",
        number: 9,
        name: "Kinetic Theory of Gases",
        topics: [
          { id: "phy-9-1", name: "Equation of state of a perfect gas" },
          { id: "phy-9-2", name: "Kinetic theory of gases: assumptions, concept of pressure" },
          { id: "phy-9-3", name: "Kinetic interpretation of temperature, RMS speed" },
          { id: "phy-9-4", name: "Degrees of freedom, law of equipartition of energy" },
          { id: "phy-9-5", name: "Applications to specific heat capacities of gases" },
          { id: "phy-9-6", name: "Mean free path, Avogadro's number" },
        ],
      },
      {
        id: "phy-10",
        number: 10,
        name: "Oscillations and Waves",
        topics: [
          { id: "phy-10-1", name: "Oscillations and periodic motion: time period, frequency, displacement" },
          { id: "phy-10-2", name: "Simple harmonic motion and its equation, phase" },
          { id: "phy-10-3", name: "Oscillations of a spring: restoring force, energy in SHM" },
          { id: "phy-10-4", name: "Simple pendulum: derivation of time period" },
          { id: "phy-10-5", name: "Wave motion: longitudinal and transverse waves, speed of travelling wave" },
          { id: "phy-10-6", name: "Principle of superposition, reflection of waves" },
          { id: "phy-10-7", name: "Standing waves in strings and organ pipes, fundamental mode and harmonics" },
          { id: "phy-10-8", name: "Beats" },
        ],
      },
      {
        id: "phy-11",
        number: 11,
        name: "Electrostatics",
        topics: [
          { id: "phy-11-1", name: "Electric charges: conservation, Coulomb's law, superposition principle" },
          { id: "phy-11-2", name: "Electric field: due to point charge, field lines, electric dipole" },
          { id: "phy-11-3", name: "Electric flux, Gauss's law and applications" },
          { id: "phy-11-4", name: "Electric potential: calculation for point charge, dipole and system of charges" },
          { id: "phy-11-5", name: "Potential difference, equipotential surfaces, electrical potential energy" },
          { id: "phy-11-6", name: "Conductors, insulators, dielectrics and electric polarization" },
          { id: "phy-11-7", name: "Capacitors and capacitance: series and parallel combinations" },
          { id: "phy-11-8", name: "Parallel plate capacitor with and without dielectric, energy stored" },
        ],
      },
      {
        id: "phy-12",
        number: 12,
        name: "Current Electricity",
        topics: [
          { id: "phy-12-1", name: "Electric current: drift velocity, mobility, Ohm's law" },
          { id: "phy-12-2", name: "I-V characteristics, electrical energy and power, resistivity and conductivity" },
          { id: "phy-12-3", name: "Series and parallel combinations of resistors, temperature dependence" },
          { id: "phy-12-4", name: "Internal resistance, potential difference and emf, combination of cells" },
          { id: "phy-12-5", name: "Kirchhoff's laws and applications" },
          { id: "phy-12-6", name: "Wheatstone bridge and Metre Bridge" },
        ],
      },
      {
        id: "phy-13",
        number: 13,
        name: "Magnetic Effects of Current and Magnetism",
        topics: [
          { id: "phy-13-1", name: "Biot-Savart law and application to current carrying circular loop" },
          { id: "phy-13-2", name: "Ampere's law and applications to straight wire and solenoid" },
          { id: "phy-13-3", name: "Force on moving charge in magnetic and electric fields" },
          { id: "phy-13-4", name: "Force on current-carrying conductor, force between parallel currents" },
          { id: "phy-13-5", name: "Torque on current loop: Moving coil galvanometer, sensitivity, conversion" },
          { id: "phy-13-6", name: "Current loop as magnetic dipole, bar magnet as equivalent solenoid" },
          { id: "phy-13-7", name: "Magnetic field lines, torque on magnetic dipole" },
          { id: "phy-13-8", name: "Para-, dia- and ferromagnetic substances, effect of temperature" },
        ],
      },
      {
        id: "phy-14",
        number: 14,
        name: "Electromagnetic Induction and Alternating Currents",
        topics: [
          { id: "phy-14-1", name: "Electromagnetic induction: Faraday's law, induced emf and current" },
          { id: "phy-14-2", name: "Lenz's law, eddy currents, self and mutual inductance" },
          { id: "phy-14-3", name: "Alternating currents: peak and RMS value, reactance and impedance" },
          { id: "phy-14-4", name: "LCR series circuit, resonance, power in AC circuits, wattless current" },
          { id: "phy-14-5", name: "AC generator and transformer" },
        ],
      },
      {
        id: "phy-15",
        number: 15,
        name: "Electromagnetic Waves",
        topics: [
          { id: "phy-15-1", name: "Displacement current" },
          { id: "phy-15-2", name: "Electromagnetic waves and their characteristics, transverse nature" },
          { id: "phy-15-3", name: "Electromagnetic spectrum (radio, microwave, infrared, visible, UV, X-rays, gamma)" },
          { id: "phy-15-4", name: "Applications of electromagnetic waves" },
        ],
      },
      {
        id: "phy-16",
        number: 16,
        name: "Optics",
        topics: [
          { id: "phy-16-1", name: "Reflection of light, spherical mirrors, mirror formula" },
          { id: "phy-16-2", name: "Refraction at plane and spherical surfaces, thin lens formula, lens maker formula" },
          { id: "phy-16-3", name: "Total internal reflection and applications" },
          { id: "phy-16-4", name: "Magnification, power of a lens, combination of thin lenses" },
          { id: "phy-16-5", name: "Refraction through prism, microscope and astronomical telescope" },
          { id: "phy-16-6", name: "Wave optics: wavefront, Huygens' principle, laws of reflection and refraction" },
          { id: "phy-16-7", name: "Interference: Young's double-slit experiment, fringe width, coherent sources" },
          { id: "phy-16-8", name: "Diffraction due to single slit, width of central maximum" },
          { id: "phy-16-9", name: "Polarization: plane-polarized light, Brewster's law, uses of Polaroid" },
        ],
      },
      {
        id: "phy-17",
        number: 17,
        name: "Dual Nature of Matter and Radiation",
        topics: [
          { id: "phy-17-1", name: "Dual nature of radiation, photoelectric effect" },
          { id: "phy-17-2", name: "Hertz and Lenard's observations, Einstein's photoelectric equation" },
          { id: "phy-17-3", name: "Particle nature of light" },
          { id: "phy-17-4", name: "Matter waves: wave nature of particle, de-Broglie relation" },
        ],
      },
      {
        id: "phy-18",
        number: 18,
        name: "Atoms and Nuclei",
        topics: [
          { id: "phy-18-1", name: "Alpha-particle scattering, Rutherford's model of atom" },
          { id: "phy-18-2", name: "Bohr model, energy levels, hydrogen spectrum" },
          { id: "phy-18-3", name: "Composition and size of nucleus, atomic masses" },
          { id: "phy-18-4", name: "Mass-energy relation, mass defect, binding energy per nucleon" },
          { id: "phy-18-5", name: "Nuclear fission and fusion" },
        ],
      },
      {
        id: "phy-19",
        number: 19,
        name: "Electronic Devices",
        topics: [
          { id: "phy-19-1", name: "Semiconductors, semiconductor diode: I-V characteristics, forward and reverse bias" },
          { id: "phy-19-2", name: "Diode as rectifier" },
          { id: "phy-19-3", name: "I-V characteristics of LED, photodiode, solar cell" },
          { id: "phy-19-4", name: "Zener diode as voltage regulator" },
          { id: "phy-19-5", name: "Logic gates (OR, AND, NOT, NAND and NOR)" },
        ],
      },
      {
        id: "phy-20",
        number: 20,
        name: "Experimental Skills",
        topics: [
          { id: "phy-20-1", name: "Vernier calipers: internal, external diameter and depth" },
          { id: "phy-20-2", name: "Screw gauge: thickness/diameter of thin sheet/wire" },
          { id: "phy-20-3", name: "Simple pendulum: dissipation of energy" },
          { id: "phy-20-4", name: "Metre scale: mass by principle of moments" },
          { id: "phy-20-5", name: "Young's modulus of elasticity of metallic wire" },
          { id: "phy-20-6", name: "Surface tension of water by capillary rise" },
          { id: "phy-20-7", name: "Coefficient of viscosity by terminal velocity" },
          { id: "phy-20-8", name: "Speed of sound using resonance tube" },
          { id: "phy-20-9", name: "Specific heat capacity by method of mixtures" },
          { id: "phy-20-10", name: "Resistivity of material using metre bridge" },
          { id: "phy-20-11", name: "Resistance using Ohm's law" },
          { id: "phy-20-12", name: "Resistance and figure of merit of galvanometer" },
          { id: "phy-20-13", name: "Focal length of convex/concave mirror and convex lens using parallax" },
          { id: "phy-20-14", name: "Angle of deviation vs angle of incidence for triangular prism" },
          { id: "phy-20-15", name: "Refractive index of glass slab using travelling microscope" },
          { id: "phy-20-16", name: "Characteristic curves of p-n junction diode" },
          { id: "phy-20-17", name: "Characteristic curves of Zener diode, reverse breakdown voltage" },
          { id: "phy-20-18", name: "Identification of diode, LED, resistor, capacitor from mixed collection" },
        ],
      },
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    color: "orange",
    units: [
      {
        id: "chem-1",
        number: 1,
        name: "Some Basic Concepts in Chemistry",
        topics: [
          { id: "chem-1-1", name: "Matter and its nature, Dalton's atomic theory" },
          { id: "chem-1-2", name: "Concept of atom, molecule, element and compound" },
          { id: "chem-1-3", name: "Laws of chemical combination" },
          { id: "chem-1-4", name: "Atomic and molecular masses, mole concept, molar mass" },
          { id: "chem-1-5", name: "Percentage composition, empirical and molecular formulae" },
          { id: "chem-1-6", name: "Chemical equations and stoichiometry" },
        ],
      },
      {
        id: "chem-2",
        number: 2,
        name: "Atomic Structure",
        topics: [
          { id: "chem-2-1", name: "Nature of electromagnetic radiation, photoelectric effect" },
          { id: "chem-2-2", name: "Spectrum of hydrogen atom, Bohr model: postulates, energy and radii" },
          { id: "chem-2-3", name: "Limitations of Bohr's model" },
          { id: "chem-2-4", name: "Dual nature of matter, de Broglie's relationship, Heisenberg uncertainty principle" },
          { id: "chem-2-5", name: "Quantum mechanical model of atom, atomic orbitals as wave functions" },
          { id: "chem-2-6", name: "Quantum numbers (principal, angular momentum, magnetic) and significance" },
          { id: "chem-2-7", name: "Shapes of s, p and d orbitals, electron spin" },
          { id: "chem-2-8", name: "Rules for filling electrons: Aufbau, Pauli's exclusion, Hund's rule" },
          { id: "chem-2-9", name: "Electronic configuration and extra stability of half/fully filled orbitals" },
        ],
      },
      {
        id: "chem-3",
        number: 3,
        name: "Chemical Bonding and Molecular Structure",
        topics: [
          { id: "chem-3-1", name: "Ionic bonding: formation, factors affecting, lattice enthalpy" },
          { id: "chem-3-2", name: "Covalent bonding: electronegativity, Fajan's rule, dipole moment" },
          { id: "chem-3-3", name: "VSEPR theory and shapes of simple molecules" },
          { id: "chem-3-4", name: "Valence bond theory and hybridization (s, p and d orbitals)" },
          { id: "chem-3-5", name: "Resonance" },
          { id: "chem-3-6", name: "Molecular Orbital Theory: LCAOs, bonding/antibonding, sigma and pi bonds" },
          { id: "chem-3-7", name: "MOT: electronic configurations of homonuclear diatomic molecules, bond order" },
          { id: "chem-3-8", name: "Metallic bonding, hydrogen bonding and applications" },
        ],
      },
      {
        id: "chem-4",
        number: 4,
        name: "Chemical Thermodynamics",
        topics: [
          { id: "chem-4-1", name: "Fundamentals: system, surroundings, extensive/intensive properties, state functions" },
          { id: "chem-4-2", name: "First law: work, heat, internal energy and enthalpy, heat capacity" },
          { id: "chem-4-3", name: "Hess's law, enthalpies of bond dissociation, combustion, formation etc." },
          { id: "chem-4-4", name: "Second law: spontaneity, entropy, ΔG as criteria" },
          { id: "chem-4-5", name: "Standard Gibbs energy change and equilibrium constant" },
        ],
      },
      {
        id: "chem-5",
        number: 5,
        name: "Solutions",
        topics: [
          { id: "chem-5-1", name: "Methods for expressing concentration: molality, molarity, mole fraction" },
          { id: "chem-5-2", name: "Vapour pressure of solutions, Raoult's Law, ideal and non-ideal solutions" },
          { id: "chem-5-3", name: "Colligative properties: relative lowering of vapour pressure, depression of freezing point" },
          { id: "chem-5-4", name: "Elevation of boiling point and osmotic pressure" },
          { id: "chem-5-5", name: "Determination of molecular mass using colligative properties" },
          { id: "chem-5-6", name: "Abnormal molar mass, van't Hoff factor" },
        ],
      },
      {
        id: "chem-6",
        number: 6,
        name: "Equilibrium",
        topics: [
          { id: "chem-6-1", name: "Dynamic equilibrium, physical processes equilibria" },
          { id: "chem-6-2", name: "Henry's law" },
          { id: "chem-6-3", name: "Law of chemical equilibrium, equilibrium constants Kp and Kc" },
          { id: "chem-6-4", name: "Significance of ΔG and ΔG°, factors affecting equilibrium, Le Chatelier's principle" },
          { id: "chem-6-5", name: "Ionic equilibrium: weak and strong electrolytes, ionization" },
          { id: "chem-6-6", name: "Acid-base concepts (Arrhenius, Bronsted-Lowry, Lewis), ionization constants" },
          { id: "chem-6-7", name: "Ionization of water, pH scale, common ion effect, hydrolysis of salts" },
          { id: "chem-6-8", name: "Solubility of sparingly soluble salts, solubility products, buffer solutions" },
        ],
      },
      {
        id: "chem-7",
        number: 7,
        name: "Redox Reactions and Electrochemistry",
        topics: [
          { id: "chem-7-1", name: "Electronic concepts of oxidation/reduction, redox reactions, oxidation number" },
          { id: "chem-7-2", name: "Balancing of redox reactions" },
          { id: "chem-7-3", name: "Electrolytic and metallic conduction, conductance, molar conductivities" },
          { id: "chem-7-4", name: "Kohlrausch's law and applications" },
          { id: "chem-7-5", name: "Electrochemical cells: electrolytic and galvanic, types of electrodes" },
          { id: "chem-7-6", name: "Electrode potentials, EMF measurement, Nernst equation" },
          { id: "chem-7-7", name: "Relationship between cell potential and Gibbs' energy, dry cell, lead accumulator, fuel cells" },
        ],
      },
      {
        id: "chem-8",
        number: 8,
        name: "Chemical Kinetics",
        topics: [
          { id: "chem-8-1", name: "Rate of chemical reaction, factors affecting rate" },
          { id: "chem-8-2", name: "Elementary and complex reactions, order and molecularity" },
          { id: "chem-8-3", name: "Rate law, rate constant and its units" },
          { id: "chem-8-4", name: "Zero and first-order reactions: differential and integral forms, half-lives" },
          { id: "chem-8-5", name: "Effect of temperature on rate, Arrhenius theory, activation energy" },
          { id: "chem-8-6", name: "Collision theory of bimolecular gaseous reactions" },
        ],
      },
      {
        id: "chem-9",
        number: 9,
        name: "Classification of Elements and Periodicity in Properties",
        topics: [
          { id: "chem-9-1", name: "Modern periodic law, periodic table, s, p, d and f block elements" },
          { id: "chem-9-2", name: "Periodic trends: atomic and ionic radii, ionization enthalpy" },
          { id: "chem-9-3", name: "Electron gain enthalpy, valence, oxidation states and chemical reactivity" },
        ],
      },
      {
        id: "chem-10",
        number: 10,
        name: "p-Block Elements",
        topics: [
          { id: "chem-10-1", name: "Group 13 to Group 18 elements: electronic configuration and trends" },
          { id: "chem-10-2", name: "Physical and chemical properties across periods and down groups" },
          { id: "chem-10-3", name: "Unique behaviour of the first element in each group" },
        ],
      },
      {
        id: "chem-11",
        number: 11,
        name: "d and f Block Elements",
        topics: [
          { id: "chem-11-1", name: "Transition elements: general introduction, electronic configuration, occurrence" },
          { id: "chem-11-2", name: "General trends: physical properties, ionization enthalpy, oxidation states, atomic radii, colour" },
          { id: "chem-11-3", name: "Catalytic behaviour, magnetic properties, complex formation, interstitial compounds, alloy formation" },
          { id: "chem-11-4", name: "Preparation, properties and uses of K2Cr2O7 and KMnO4" },
          { id: "chem-11-5", name: "Lanthanoids: electronic configuration, oxidation states, lanthanoid contraction" },
          { id: "chem-11-6", name: "Actinoids: electronic configuration and oxidation states" },
        ],
      },
      {
        id: "chem-12",
        number: 12,
        name: "Coordination Compounds",
        topics: [
          { id: "chem-12-1", name: "Introduction to coordination compounds, Werner's theory" },
          { id: "chem-12-2", name: "Ligands, coordination number, denticity, chelation" },
          { id: "chem-12-3", name: "IUPAC nomenclature of mononuclear coordination compounds" },
          { id: "chem-12-4", name: "Isomerism, bonding: valence bond approach and crystal field theory" },
          { id: "chem-12-5", name: "Colour, magnetic properties and importance of coordination compounds" },
        ],
      },
      {
        id: "chem-13",
        number: 13,
        name: "Purification and Characterisation of Organic Compounds",
        topics: [
          { id: "chem-13-1", name: "Purification: crystallization, sublimation, distillation, differential extraction, chromatography" },
          { id: "chem-13-2", name: "Qualitative analysis: detection of nitrogen, sulphur, phosphorus and halogens" },
          { id: "chem-13-3", name: "Quantitative analysis: estimation of C, H, N, halogens, S and P" },
          { id: "chem-13-4", name: "Calculations of empirical and molecular formulae" },
        ],
      },
      {
        id: "chem-14",
        number: 14,
        name: "Some Basic Principles of Organic Chemistry",
        topics: [
          { id: "chem-14-1", name: "Tetravalency of carbon, hybridization, shapes of molecules" },
          { id: "chem-14-2", name: "Classification of organic compounds by functional groups" },
          { id: "chem-14-3", name: "Homologous series, isomerism: structural and stereoisomerism" },
          { id: "chem-14-4", name: "Nomenclature (Trivial and IUPAC)" },
          { id: "chem-14-5", name: "Covalent bond fission: homolytic and heterolytic, free radicals, carbocations, carbanions" },
          { id: "chem-14-6", name: "Stability of carbocations and free radicals, electrophiles and nucleophiles" },
          { id: "chem-14-7", name: "Electronic displacement: inductive, electromeric, resonance, hyperconjugation" },
          { id: "chem-14-8", name: "Common types of organic reactions: substitution, addition, elimination, rearrangement" },
        ],
      },
      {
        id: "chem-15",
        number: 15,
        name: "Hydrocarbons",
        topics: [
          { id: "chem-15-1", name: "Alkanes: conformations, mechanism of halogenation" },
          { id: "chem-15-2", name: "Alkenes: geometrical isomerism, mechanism of electrophilic addition" },
          { id: "chem-15-3", name: "Alkenes: addition of H2, halogens, water, HX (Markownikoff's and peroxide effect), ozonolysis" },
          { id: "chem-15-4", name: "Alkynes: acidic character, addition of H2, halogens, water and HX" },
          { id: "chem-15-5", name: "Aromatic hydrocarbons: nomenclature, benzene structure and aromaticity" },
          { id: "chem-15-6", name: "Mechanism of electrophilic substitution: halogenation, nitration" },
          { id: "chem-15-7", name: "Friedel-Craft's alkylation and acylation, directive influence of functional groups" },
        ],
      },
      {
        id: "chem-16",
        number: 16,
        name: "Organic Compounds Containing Halogens",
        topics: [
          { id: "chem-16-1", name: "General methods of preparation, properties and reactions" },
          { id: "chem-16-2", name: "Nature of C-X bond, mechanisms of substitution reactions" },
          { id: "chem-16-3", name: "Uses and environmental effects of chloroform, iodoform, freons and DDT" },
        ],
      },
      {
        id: "chem-17",
        number: 17,
        name: "Organic Compounds Containing Oxygen",
        topics: [
          { id: "chem-17-1", name: "Alcohols: identification of primary, secondary and tertiary, mechanism of dehydration" },
          { id: "chem-17-2", name: "Phenols: acidic nature, electrophilic substitution, Reimer-Tiemann reaction" },
          { id: "chem-17-3", name: "Ethers: structure" },
          { id: "chem-17-4", name: "Aldehydes and ketones: nature of carbonyl group, nucleophilic addition" },
          { id: "chem-17-5", name: "Aldehyde/ketone reactions: HCN, NH3 derivatives, Grignard reagent, oxidation, reduction" },
          { id: "chem-17-6", name: "Aldol condensation, Cannizzaro reaction, Haloform reaction" },
          { id: "chem-17-7", name: "Chemical tests to distinguish aldehydes and ketones" },
          { id: "chem-17-8", name: "Carboxylic acids: acidic strength and factors affecting it" },
        ],
      },
      {
        id: "chem-18",
        number: 18,
        name: "Organic Compounds Containing Nitrogen",
        topics: [
          { id: "chem-18-1", name: "Amines: nomenclature, classification, structure and basic character" },
          { id: "chem-18-2", name: "Identification of primary, secondary and tertiary amines" },
          { id: "chem-18-3", name: "Diazonium salts and importance in synthetic organic chemistry" },
        ],
      },
      {
        id: "chem-19",
        number: 19,
        name: "Biomolecules",
        topics: [
          { id: "chem-19-1", name: "Carbohydrates: classification, aldoses and ketoses, monosaccharides" },
          { id: "chem-19-2", name: "Constituent monosaccharides of oligosaccharides (sucrose, lactose, maltose)" },
          { id: "chem-19-3", name: "Proteins: amino acids, peptide bond, polypeptides, protein structure" },
          { id: "chem-19-4", name: "Denaturation of proteins, enzymes" },
          { id: "chem-19-5", name: "Vitamins: classification and functions" },
          { id: "chem-19-6", name: "Nucleic acids: DNA and RNA, biological functions" },
          { id: "chem-19-7", name: "Hormones (general introduction)" },
        ],
      },
      {
        id: "chem-20",
        number: 20,
        name: "Principles Related to Practical Chemistry",
        topics: [
          { id: "chem-20-1", name: "Detection of extra elements (N, S, halogens) in organic compounds" },
          { id: "chem-20-2", name: "Detection of hydroxyl, carbonyl, carboxyl and amino groups" },
          { id: "chem-20-3", name: "Preparation of Mohr's salt, potash alum" },
          { id: "chem-20-4", name: "Preparation of acetanilide, p-nitro acetanilide, aniline yellow, iodoform" },
          { id: "chem-20-5", name: "Titrimetric exercises: acids, bases, oxalic acid vs KMnO4, Mohr's salt vs KMnO4" },
          { id: "chem-20-6", name: "Qualitative salt analysis: cations (Pb2+, Cu2+, Al3+, Fe3+, Zn2+, Ni2+, Ca2+, Ba2+, Mg2+, NH4+)" },
          { id: "chem-20-7", name: "Qualitative salt analysis: anions (CO32-, S2-, SO42-, NO3-, NO2-, Cl-, Br-, I-)" },
          { id: "chem-20-8", name: "Enthalpy of solution of CuSO4 and neutralization experiments" },
          { id: "chem-20-9", name: "Preparation of lyophilic and lyophobic sols" },
          { id: "chem-20-10", name: "Kinetic study of iodide ions with hydrogen peroxide" },
        ],
      },
    ],
  },
];

export function getTotalTopics(subject?: Subject): number {
  const subjects = subject ? [subject] : syllabus;
  return subjects.reduce(
    (total, s) => total + s.units.reduce((ut, u) => ut + u.topics.length, 0),
    0
  );
}

export function getCompletedTopics(
  completedIds: Set<string>,
  subject?: Subject
): number {
  const subjects = subject ? [subject] : syllabus;
  return subjects.reduce(
    (total, s) =>
      total +
      s.units.reduce(
        (ut, u) =>
          ut + u.topics.filter((t) => completedIds.has(t.id)).length,
        0
      ),
    0
  );
}

export function getAllTopicIds(): string[] {
  return syllabus.flatMap((s) => s.units.flatMap((u) => u.topics.map((t) => t.id)));
}

