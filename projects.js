/* EDIT THIS FILE TO UPDATE THE PORTFOLIO. No build step needed. */
window.PORTFOLIO = {
  owner: "Dylan Sheridan",
  // Add real URLs when ready. Empty values are deliberately not displayed.
  links: { github: "https://github.com/DylShero", linkedin: "https://www.linkedin.com/in/dylan-sheridan2000/", email: "dsdylansheridan17@gmail.com", cv: "" },
  about: [
    "I'm an electronic and computer engineering graduate from DCU, with an MSc in High-Performance Computing (Distinction) from Trinity College Dublin.",
    "My interests span FPGA and digital design, software engineering, numerical computing and machine learning. I enjoy building systems from the underlying architecture up and exploring how software and hardware can work together."
  ],
  categories: [
    { id: "hardware", name: "Chip design", icon: "chip", color: "#e5b775", description: "FPGA architectures, RTL and digital logic.", response: "Show me your chip designs.", dialogue: "Ah, the forge of logic! Here are the designs where bits, clocks and architectures become something tangible." },
    { id: "software", name: "Software engineering", icon: "code", color: "#9dc6af", description: "Backend systems, APIs and computational tools.", response: "Tell me about your software.", dialogue: "A different sort of spell: systems that communicate, compute and serve. These are the tools built beyond the silicon." },
    { id: "ml", name: "Machine learning", icon: "spark", color: "#b3b4e8", description: "Models, experiments and data-driven methods.", response: "What have you learned about ML?", dialogue: "Patterns hidden in the data, waiting to be uncovered. Come, examine these experiments in learning and prediction." }
  ],
  projects: [
    {
      id: "fpga-rng", category: "hardware", title: "FPGA random number generation", type: "MSc dissertation", status: "Completed",
      summary: "Hardware implementation and performance comparison of four pseudorandom number generators for Monte Carlo European option pricing.",
      description: "My MSc dissertation investigated FPGA-based random number generation in the context of Monte Carlo pricing of European options. I implemented four PRNG architectures in SystemVerilog and compared their random-number output performance against CPU implementations. The work focused on the RNG component rather than accelerating the entire pricing pipeline.",
      highlights: ["Implemented LFSR, XorShift128, Taus88 and MT19937 architectures in SystemVerilog.", "Compared FPGA and CPU random-number generation performance.", "Explored hardware acceleration in a quantitative finance workload."],
      stack: ["SystemVerilog", "FPGA", "RTL", "Vivado", "Monte Carlo"], links: [], image: ""
    },
    {
      id: "fasttrack", category: "software", title: "FastTrack ordering platform", type: "Personal project", status: "Prototype",
      summary: "A two-sided ordering platform with payment processing, live order updates and a staff dashboard.",
      description: "FastTrack is a bar-ordering platform prototype with separate customer and staff interfaces. Customers can browse menus and submit orders, while staff manage the queue and order status. The backend integrates payment processing and real-time order status updates.",
      highlights: ["Developed a Django REST backend and React frontends for customers and staff.", "Integrated Stripe Checkout and payment webhooks.", "Experimented with server-sent events and PostgreSQL LISTEN/NOTIFY for live status updates."],
      stack: ["Python", "Django", "React", "PostgreSQL", "Stripe", "SSE", "Azure"], links: [], image: ""
    },
    {
      id: "ray-tracing", category: "software", title: "Building footprints for ray tracing", type: "BEng final-year project", status: "Completed",
      summary: "A geospatial processing pipeline that transforms building footprints into simulation-ready geometry.",
      description: "My undergraduate final-year project converted building-footprint data into a format suitable for a ray-tracing simulation. The pipeline extracted building edges and heights, projected geographic coordinates into metres and produced geometry for use in simulation.",
      highlights: ["Processed Microsoft Building Footprints GeoJSON data and validated building geometries.", "Used coordinate transformations, convex hulls and intersection checks.", "Exported edge and height records for ray-tracing experiments."],
      stack: ["Python", "GeoPandas", "Shapely", "pyproj", "MATLAB"], links: [], image: ""
    },
    {
      id: "ml-classification", category: "ml", title: "Classification and model selection", type: "MSc coursework", status: "Completed",
      summary: "Explored classification models, regularisation, cross-validation and decision boundaries on experimental datasets.",
      description: "A collection of machine learning coursework experiments comparing linear and nonlinear classifiers. The work explored feature engineering, model selection, class imbalance and visualisation to better understand how models generalise.",
      highlights: ["Compared logistic regression, linear SVM and k-nearest neighbours.", "Experimented with polynomial features, L1/L2 regularisation and cross-validation.", "Used decision-boundary visualisations, ROC curves and classification metrics to evaluate models."],
      stack: ["Python", "scikit-learn", "NumPy", "Matplotlib"], links: [], image: ""
    }
  ]
};
