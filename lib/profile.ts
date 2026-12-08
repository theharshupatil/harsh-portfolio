export const profile = {
  name: "Harshvardhan Patil",
  role: "Electrical Engineering · IIT Bombay",
  email: "theharshvardhanpatil@gmail.com",
  github: "https://github.com/theharshupatil",
  githubLabel: "github.com/theharshupatil",
  linkedin: "https://www.linkedin.com/in/theharshvardhanpatil",
  linkedinLabel: "linkedin.com/in/theharshvardhanpatil",
};

export type Experience = {
  role: string;
  organization: string;
  period: string;
  summary: string;
  points: string[];
  projectSlug?: string;
};

export const experience: Experience[] = [
  {
    role: "Undergraduate Research Assistant",
    organization: "High-Speed ICs & Communication Systems Lab · Prof. Shalabh Gupta, IIT Bombay",
    period: "Oct 2026 – present",
    summary:
      "Moving a laser-alignment system for a free-space optical link from a microcontroller to an FPGA, with a PhD mentor.",
    points: [
      "Building a closed-loop angular-alignment controller on a Xilinx KC705",
      "Gradient search over the received beam's 2D Gaussian profile, driving picomotors",
      "Wrote sfp_snoop to read received power from the SFP transceiver's own diagnostics",
    ],
    projectSlug: "fso-alignment-controller",
  },
  {
    role: "Design Engineer, Accumulator Management System",
    organization: "IIT Bombay Racing · Formula Student EV team",
    period: "Mar 2025 – present",
    summary:
      "Joined as a trainee, became a junior design engineer, and am now a design engineer leading the AMS junior design engineers.",
    points: [
      "Designed and revised the AMS controller PCB in KiCad",
      "Moving AMS firmware from Teensy to STM32 with FreeRTOS and register-level isoSPI drivers",
      "Cell characterization (HPPC), 2RC model and Kalman-filter SoC estimation",
      "Presented the electrical design to judges and at technical scrutineering",
    ],
    projectSlug: "iitb-racing-ams",
  },
  {
    role: "Mentor · Compression Is Intelligence",
    organization: "WiDS 6.0 · Analytics Club, IIT Bombay",
    period: "Dec 2026 – Jan 2027",
    summary:
      "Mentoring a four-week guided project: a lossless compressor where a language model's next-token probabilities drive arithmetic coding.",
    points: [
      "From entropy and Shannon coding to n-gram and neural models",
      "Scored in bits per character and benchmarked against gzip",
    ],
  },
  {
    role: "Summer of Science · Modern Processor Architecture",
    organization: "Mathematics and Physics Club, IIT Bombay",
    period: "May – Jul 2026",
    summary: "A self-study project through how modern processors find and exploit parallelism.",
    points: [
      "Pipelining, superscalar and out-of-order execution; Tomasulo's algorithm and register renaming",
      "Branch prediction, speculative execution, cache hierarchies, virtual memory and TLBs",
      "SIMD, VLIW and systolic arrays; GPUs and TPUs for AI workloads",
    ],
  },
];

export const teamResults = [
  {
    event: "Formula Student Portugal",
    date: "Jul 2026",
    result:
      "1st Overall in both the EV and Driverless Cup · 1st Engineering Design · 1st Efficiency · 2nd EV Endurance",
    note: "First Indian team to win an international Formula Student Driverless event",
  },
  {
    event: "Formula Bharat",
    date: "2026",
    result: "3rd Overall · 1st Engineering Design",
  },
  {
    event: "Formula Student Switzerland",
    date: "Jul 2026",
    result: "13th Overall, EV",
  },
];

export const achievements = [
  { year: "2026", title: "Formula Student Portugal: 1st Overall, EV and Driverless", detail: "With IIT Bombay Racing" },
  { year: "2026", title: "Formula Bharat: 3rd Overall, 1st Engineering Design", detail: "With IIT Bombay Racing" },
  { year: "2025", title: "Codewars: Top 50 of 600+", detail: "Team lead · WnCC, IIT Bombay" },
  {
    year: "2025",
    title: "Chennai Mathematical Institute: fully funded program",
    detail: "Selected to train alongside IMO and IOI medallists",
  },
  { year: "2024", title: "STEMS: Top 30", detail: "Scholastic Test of Excellence in Mathematical Sciences" },
  {
    year: "2024",
    title: "Indian National Chemistry Olympiad qualifier",
    detail: "Top 531 of 40,000+",
  },
  { year: "2023", title: "NSEP: Maharashtra State Topper", detail: "National Standard Examination in Physics" },
  { year: "2023", title: "NSEC: National Top 1%", detail: "National Standard Examination in Chemistry" },
];

export const extracurriculars = [
  "Runner-up, Bazinga! physics quiz (MnP Club)",
  "Capture The Flag competitions on ctftime.org",
  "Led a biodiversity awareness campaign and recyclable-waste collection with NSS",
  "2nd place, Freshiezza group dance competition (InSync)",
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Verilog", "SystemVerilog", "VHDL", "C", "C++", "Embedded C", "Python", "MATLAB", "Assembly", "Tcl", "Bash"],
    note: "Hardware description first, then the languages that drive and test hardware.",
  },
  {
    title: "Digital, ASIC & physical design",
    items: ["Cadence Genus", "Cadence Innovus", "Cadence Xcelium", "Quartus Prime", "Vivado", "Icarus Verilog", "Verilator", "GTKWave", "STA"],
    note: "RTL through synthesis, place-and-route and timing sign-off.",
  },
  {
    title: "Analog & custom IC",
    items: ["Cadence Virtuoso", "NGSpice", "LTspice", "Magic", "Netgen", "DRC / LVS / PEX", "Sky130A", "TSMC 65 nm"],
    note: "Transistor-level design, layout and verification on two PDKs.",
  },
  {
    title: "Boards & embedded",
    items: ["KiCad", "Eagle", "STM32", "Teensy 4.x", "8051", "ESP", "FreeRTOS", "CAN / CAN-FD", "isoSPI", "SPI", "I2C", "UART", "JTAG", "LoRa"],
    note: "From schematic and layout to bring-up and register-level drivers.",
  },
  {
    title: "Architecture & systems",
    items: ["ChampSim", "gem5", "gem5-Aladdin", "perf", "GDB", "CMake", "Git", "Linux", "Docker"],
    note: "Simulating, profiling and tuning how code meets the memory system.",
  },
  {
    title: "ML & data",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "NumPy", "Pandas", "Matplotlib", "Streamlit", "Plotly"],
    note: "Models and the tooling around hardware data.",
  },
];

export const coursework = [
  {
    area: "Electrical",
    items:
      "VLSI Design (EE671), High-Speed Interconnects (EE800), Analog Circuits, Electronic Devices & Circuits, Digital Systems, Microprocessors, Signal Processing, Control Systems",
  },
  {
    area: "Computer science",
    items:
      "Advanced Computer Architecture (CS683), Machine Learning & Data Science (EE353), Computer Programming, Programming in C & Assembly",
  },
  {
    area: "Mathematics",
    items: "Calculus, Linear Algebra, Differential Equations, Probability & Random Processes",
  },
];
