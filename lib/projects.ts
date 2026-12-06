export type ProjectSection = {
  title: string;
  body?: string;
  bullets?: string[];
};

export type ProjectCategory =
  | "FPGA & Digital"
  | "VLSI"
  | "Computer Architecture"
  | "Embedded & Hardware"
  | "Analog & Mixed-Signal"
  | "ML & Software";

export type Project = {
  slug: string;
  /** Short label shown on the fabric tile (max 5 chars). */
  code: string;
  title: string;
  category: ProjectCategory;
  discipline: string;
  period: string;
  context: string;
  status?: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  sections: ProjectSection[];
  technologies: string[];
  repository?: string;
};

export const categories: ProjectCategory[] = [
  "FPGA & Digital",
  "VLSI",
  "Computer Architecture",
  "Embedded & Hardware",
  "Analog & Mixed-Signal",
  "ML & Software",
];

export const projects: Project[] = [
  {
    slug: "sfp-snoop",
    code: "SFP",
    title: "sfp_snoop",
    category: "FPGA & Digital",
    discipline: "FPGA / I2C / OPTICAL DIAGNOSTICS",
    period: "Dec 2026 – present",
    context: "Self project · sensing front-end for the FSO alignment controller",
    status: "In progress",
    featured: true,
    summary:
      "Reads the live diagnostic memory of an SFP+ optical transceiver straight from FPGA fabric — no soft CPU, no vendor IP.",
    highlights: [
      "Received optical power from SFF-8472 DDM registers replaces a photodiode, analog front-end and ADC",
      "Five single-purpose Verilog-2001 modules on a Kintex-7 KC705",
      "Self-checking testbenches, mutation-tested against 7 injected bugs",
    ],
    sections: [
      {
        title: "Why it exists",
        body:
          "The FSO alignment loop needs a measure of received optical power. Instead of adding a separate light sensor, sfp_snoop pulls it from the SFP module's own digital diagnostics, so the transceiver that carries the link also reports how well it is aligned.",
      },
      {
        title: "Architecture",
        bullets: [
          "top.v — 200 MHz LVDS clock buffer, power-on reset, mux reset pin and a free-running microsecond timestamp counter",
          "i2c_master.v — open-drain byte engine (START / WRITE / READ_ACK / READ_NACK / STOP), four quarter-phases per bit, 100 kHz SCL",
          "sfp_ddm_reader.v — SFF-8472 sequencer: mux select → module ID → DDM type → threshold → poll loop, with NACK recovery",
          "report_fmt.v — latches each sample and renders ASCII lines (RX, LOS, OK and an optional timestamp)",
          "uart_tx.v — 8N1 serializer at 115200 baud",
        ],
      },
      {
        title: "Talking to the module",
        body:
          "The I2C master is strictly open-drain: the FPGA never drives a 1, and SDA only changes while SCL is low except for START and STOP. The only data write the design ever makes selects channel 4 on the board's PCA9548 switch; every SFP access after that is a pointer write plus a repeated-START read. Multi-byte values are always read in one 7-byte burst (A2h bytes 104–110), so both halves of a reading come from the same sample. A NACK closes the transaction, raises an error pulse, waits one second and restarts from the mux step.",
      },
      {
        title: "Measuring the DDM refresh rate",
        body:
          "The module only refreshes its diagnostic registers every so often, and that rate caps how fast the alignment loop can run. A fast-poll build (921,600 baud, about 1.4 ms per sample) stamps each sample with a hardware microsecond counter, since PC arrival times jitter with USB batching. A Python analysis finds the gaps between value changes and estimates the update period from the smallest recurring gap; a simulation mode with a known period validates the analysis without hardware.",
      },
      {
        title: "Verification",
        body:
          "A board-level bus model reproduces the KC705: a PCA9548 that powers up with all channels off, an SFP with real A0h/A2h contents on channel 4, and a DDR3 SPD EEPROM at the same address on channel 6, so reading the wrong channel returns plausible garbage. It counts STARTs, STOPs, NACKs, bus contention and illegal writes. The testbenches catch all 7 injected bugs, including an MSB-first UART, SDA moving while SCL is high and a > vs >= slip at the power threshold.",
      },
      {
        title: "Next",
        body:
          "Confirm on hardware (mux ACK on the ILA, vendor string over UART, then live RX power), record the measured DDM update rate, and feed the power signal into the alignment loop: a coarse spiral search followed by gradient ascent.",
      },
    ],
    technologies: [
      "Verilog-2001",
      "Kintex-7 KC705",
      "I2C",
      "SFF-8472",
      "UART",
      "Icarus",
      "Verilator",
      "Python",
    ],
    repository: "https://github.com/theharshupatil/sfp_snoop",
  },
  {
    slug: "fso-alignment-controller",
    code: "FSO",
    title: "FSO Angular-Alignment Controller",
    category: "FPGA & Digital",
    discipline: "FPGA / RESEARCH / FREE-SPACE OPTICS",
    period: "Oct 2026 – present",
    context:
      "Undergraduate research · Prof. Shalabh Gupta's High-Speed ICs & Communication Systems Lab, IIT Bombay",
    status: "In progress",
    featured: true,
    summary:
      "An FPGA-based closed-loop controller that keeps two nodes' lasers aligned in a high-speed free-space optical link.",
    highlights: [
      "Moving a microcontroller-based alignment system to a Xilinx KC705",
      "Gradient search across a 2D Gaussian beam, driving picomotors",
      "Optical power read from the SFP transceiver's own diagnostics",
    ],
    sections: [
      {
        title: "The problem",
        body:
          "A free-space optical link only works while the transmitter's beam stays centred on the receiver. The lab's earlier microcontroller version of the alignment loop was too slow, so the project moves it onto an FPGA and builds out its codebase.",
      },
      {
        title: "Method",
        body:
          "Read the received optical power, run gradient descent across the 2D Gaussian beam profile, and drive picomotors to bring the beam back to centre.",
      },
      {
        title: "Plan",
        bullets: [
          "FPGA ↔ laptop communication over Ethernet",
          "Read the power sensor on the FPGA and stream it to the laptop",
          "Generate motor commands — last, because the motors are costly",
        ],
      },
      {
        title: "A change of sensor",
        body:
          "In December 2026 the design switched from a separate light sensor to the SFP transceiver's digital diagnostics for received power. That decision became its own project, sfp_snoop.",
      },
    ],
    technologies: ["Xilinx KC705", "Kintex-7", "Vivado", "Verilog", "Control loops", "Free-space optics"],
  },
  {
    slug: "ogfpga",
    code: "FPGA",
    title: "ogFPGA — an FPGA fabric as an ASIC",
    category: "VLSI",
    discipline: "VLSI / PHYSICAL DESIGN / FPGA ARCHITECTURE",
    period: "Jul – Nov 2026",
    context: "EE671 VLSI Design course project · Prof. Laxmeesha Somappa · team of 4",
    featured: true,
    summary:
      "A 4×4 island-style FPGA designed in RTL and taken to a fully routed TSMC 65 nm layout meeting 100 MHz.",
    highlights: [
      "4-LUT logic tiles, switch and connection boxes, 32 I/O pads",
      "Owned top-level integration and the Genus → Innovus flow",
      "Bitstream-programmed logic verified on the post-route netlist",
    ],
    sections: [
      {
        title: "The fabric",
        bullets: [
          "4×4 array of logic tiles, each a 4-input LUT with a bypassable D flip-flop",
          "Switch boxes and connection boxes on 8 unidirectional routing tracks",
          "32 I/O pads and a serially loaded (JTAG-style) configuration bitstream of 2,208 bits",
        ],
      },
      {
        title: "My role",
        body:
          "Top-level integration of the fabric, and the full synthesis and place-and-route flow from Cadence Genus to Innovus, ending in a routed TSMC 65 nm layout that meets 100 MHz. Teammates owned the routing RTL, the CLB/tile RTL and the bitstream software.",
      },
      {
        title: "Timing a reconfigurable fabric",
        body:
          "An unprogrammed routing fabric is full of combinational loops, which confuse static timing analysis. These were handled with case analysis and false paths so the tools timed the paths a real configuration would use.",
      },
      {
        title: "Verification and results",
        body:
          "Logic programmed through the bitstream was verified on the post-route netlist, and the design was characterized for area, maximum frequency and power.",
      },
      {
        title: "What it taught me",
        body:
          "Routing switches, not logic blocks, take most of the area and set the clock speed. The next step is a tiled hard-macro implementation: build one tile and repeat it.",
      },
    ],
    technologies: ["Verilog", "Cadence Genus", "Cadence Innovus", "TSMC 65 nm", "STA", "FPGA architecture"],
  },
  {
    slug: "iitb-racing-ams",
    code: "AMS",
    title: "Accumulator Management System",
    category: "Embedded & Hardware",
    discipline: "EMBEDDED / BMS / PCB DESIGN",
    period: "Mar 2025 – present",
    context: "IIT Bombay Racing · Formula Student electric vehicle team",
    status: "Ongoing",
    featured: true,
    summary:
      "The battery management system for a 96s5p Formula Student EV accumulator: board design, firmware, cell modelling and tooling.",
    highlights: [
      "Designed and revised the AMS controller PCB in KiCad",
      "Firmware moving from Teensy to STM32 with FreeRTOS",
      "2RC cell model with Kalman-filter state-of-charge estimation",
    ],
    sections: [
      {
        title: "System",
        body:
          "LTC6813 slave boards monitor the cells and talk to the master over isoSPI; the master talks to the car over CAN, and an IVT sensor measures pack current. The second-generation master board moved the MCU from a Teensy 4.1 to an STM32.",
      },
      {
        title: "Hardware",
        bullets: [
          "Schematic, component selection and layout of the AMS controller PCB in KiCad",
          "isoSPI/CAN stack for distributed multi-slave cell monitoring, telemetry and fault reporting",
          "Brought up the L9963E/L9963T BMS IC over SPI on a custom Teensy board; a loopback test traced the fault to the board, not the chip",
        ],
      },
      {
        title: "Firmware",
        bullets: [
          "Register-level isoSPI drivers for the move to STM32",
          "FreeRTOS for deterministic scheduling, with dual-channel watchdog fault detection",
          "Prototype LoRa link for off-board diagnostics and fault alerts",
        ],
      },
      {
        title: "Battery modelling",
        bullets: [
          "Characterized cells with Hybrid Pulse Power Characterization (HPPC)",
          "Fitted a 2RC equivalent-circuit model and used it for Kalman-filter SoC estimation",
          "Extending it with coulomb-counting state-of-health and capacity-fade tracking",
        ],
      },
      {
        title: "Tools and competition",
        body:
          "Built a Python telemetry dashboard and a discharge-analysis pipeline for multi-slave BMS logs (log parser, Streamlit/Plotly explorer, thermal analysis). Presented the AMS and tractive-system architecture in the Electrical Design Presentation and at technical scrutineering.",
      },
    ],
    technologies: ["KiCad", "STM32", "Teensy 4.1", "FreeRTOS", "isoSPI", "CAN", "LTC6813", "Python", "Kalman filter"],
  },
  {
    slug: "systolic-array-tpu",
    code: "TPU",
    title: "Systolic-Array TPU",
    category: "FPGA & Digital",
    discipline: "DIGITAL DESIGN / ACCELERATORS",
    period: "Jul 2026 – present",
    context: "Self project",
    status: "In progress",
    summary:
      "A parameterizable N×N systolic array of multiply-accumulate units for matrix multiplication, written as synthesizable Verilog.",
    highlights: [
      "Parameterizable N×N grid of MAC processing elements",
      "Systolic dataflow with control FSMs",
      "Targeting FPGA synthesis and timing closure",
    ],
    sections: [
      {
        title: "Motivation",
        body: "To find out how much of an accelerator is really just moving data around.",
      },
      {
        title: "Design",
        bullets: [
          "N×N array of MAC processing elements with systolic dataflow",
          "Control FSMs sequencing operands through the array for matrix multiply",
          "Synthesizable Verilog RTL with testbenches in Icarus Verilog and GTKWave",
          "Next: FPGA synthesis and timing closure in Quartus Prime",
        ],
      },
    ],
    technologies: ["Verilog", "Icarus Verilog", "GTKWave", "Quartus Prime"],
  },
  {
    slug: "standard-cell-library",
    code: "CELL",
    title: "Standard-Cell Library & 16-bit Adder",
    category: "VLSI",
    discipline: "VLSI / CUSTOM LAYOUT / RTL-TO-GDS",
    period: "Jul – Nov 2026",
    context: "EE671 VLSI Design",
    summary:
      "A Sky130A cell library built and characterized from transistors up, plus a registered 16-bit Brent-Kung adder taken from Verilog to a routed layout.",
    highlights: [
      "INV, BUF, NAND and DFF cells sized in NGSpice",
      "Layouts in Magic with DRC/LVS and parasitic extraction",
      "Brent-Kung adder through Genus and Innovus to sign-off",
    ],
    sections: [
      {
        title: "Cell library",
        bullets: [
          "Built INV, BUF, NAND and edge-triggered DFF cells in Sky130A, sized for delay and drive",
          "Drew INVX1/INVX2 layouts in Magic, closed DRC/LVS and extracted parasitics",
          "Compared pre- and post-layout delay, power and input capacitance",
          "Characterized each cell's timing, power and input capacitance so it could be used as a library",
        ],
      },
      {
        title: "16-bit Brent-Kung adder",
        bullets: [
          "Verified the Verilog with testbenches and reviewed Genus area reports",
          "Placed and routed in Innovus; generated post-route timing, area and power reports",
          "Signed off on DRC, antenna and connectivity, then checked the post-route netlist against the RTL",
        ],
      },
    ],
    technologies: ["Sky130A", "NGSpice", "Magic", "Netgen", "Cadence Genus", "Cadence Innovus", "Verilog"],
  },
  {
    slug: "cache-prefetching-replacement",
    code: "CACHE",
    title: "Cache Prefetching & Replacement",
    category: "Computer Architecture",
    discipline: "COMPUTER ARCHITECTURE / MEMORY SYSTEMS",
    period: "Jul – Nov 2026",
    context: "CS683 Advanced Computer Architecture",
    summary:
      "A Signature Path Prefetcher and instruction-aware RRIP replacement in ChampSim, plus hands-on cache tuning of real kernels with perf.",
    highlights: [
      "Signature Path Prefetcher in the L1D",
      "Instruction-aware and set-dueling dynamic I-RRIP in the L2",
      "Convolution and SGEMM tuned and measured with perf",
    ],
    sections: [
      {
        title: "Simulation work in ChampSim",
        bullets: [
          "Signature Path Prefetcher (SPP) in the L1D with stride-pattern detection, accuracy throttling and page-boundary checks",
          "Instruction-aware L2 RRIP and set-dueling dynamic I-RRIP, tracking instruction and data misses separately",
          "Combined SPP with dynamic I-RRIP for prefetch-aware L2 replacement; measured miss rates and IPC across workload traces",
        ],
      },
      {
        title: "Tuning real code",
        bullets: [
          "Sped up 2D convolution with loop reordering, unrolling, cache tiling and SIMD across matrix sizes",
          "Tuned SGEMM software-prefetch distance and cache-fill level, measuring misses and speedup with perf",
        ],
      },
      {
        title: "Takeaway",
        body: "Some good ideas made certain programs slower, and finding out why was the interesting part.",
      },
    ],
    technologies: ["C++", "ChampSim", "perf", "SIMD"],
  },
  {
    slug: "clock-data-recovery",
    code: "CDR",
    title: "10 Gbps Clock & Data Recovery",
    category: "Analog & Mixed-Signal",
    discipline: "MIXED-SIGNAL / HIGH-SPEED LINKS",
    period: "Jul – Nov 2026",
    context: "EE800 High-Speed Interconnects",
    summary:
      "A 10 Gbps receiver test bench with a half-rate phase detector and a delay-locked loop that phase-aligns a jittery clock.",
    highlights: [
      "PRBS data and a half-rate phase detector on a 5 GHz clock",
      "DLL with tunable delay line, charge pump and RC loop filter",
      "Jitter tracking compared against theory",
    ],
    sections: [
      {
        title: "What was built",
        bullets: [
          "10 Gbps receiver test bench with PRBS data generation and a half-rate phase detector on a 5 GHz clock",
          "Delay-locked loop with a tunable delay line, charge pump and RC loop filter",
        ],
      },
      {
        title: "Analysis",
        body:
          "Swept loop-filter capacitance under 1 MHz and 10 MHz sinusoidal jitter and compared theoretical and simulated jitter tracking through the control-voltage response and eye diagrams.",
      },
    ],
    technologies: ["Cadence Virtuoso", "MATLAB", "DLL", "PRBS"],
  },
  {
    slug: "risc-processor",
    code: "RISC",
    title: "8-bit RISC Processor",
    category: "FPGA & Digital",
    discipline: "DIGITAL DESIGN / PROCESSORS",
    period: "Aug – Nov 2025",
    context: "Course project · Prof. Sachin Patkar",
    summary: "A single-cycle 8-bit processor in Verilog on the i281 ISA that runs bubble sort.",
    highlights: [
      "ALU, register file, PC, decoder, 128 B IMEM and 16 B DMEM",
      "Arithmetic, logic and branch instructions",
      "Checked in timing simulation",
    ],
    sections: [
      {
        title: "Design",
        bullets: [
          "Single-cycle datapath: ALU, register file, program counter and instruction decoder",
          "128-byte instruction memory and 16-byte data memory",
          "Control for arithmetic, logic and branch instructions",
        ],
      },
      {
        title: "Result",
        body: "The processor runs bubble sort, verified in timing simulation.",
      },
      {
        title: "Also this semester: Digital Circuits Lab",
        body:
          "A full VHDL workflow in Quartus Prime under Prof. Saurabh Lodha — a multi-bit ALU, a universal rotator and a Hamming-weight detector, deployed on a Xen-10 FPGA and checked through UrJTAG scan chains.",
      },
    ],
    technologies: ["Verilog", "VHDL", "Quartus Prime", "i281 ISA"],
  },
  {
    slug: "i2c-driver-8051",
    code: "I2C",
    title: "Bare-Metal I2C Driver Stack",
    category: "Embedded & Hardware",
    discipline: "EMBEDDED / DRIVERS",
    period: "Jan – Apr 2026",
    context: "Course project · Prof. Sachin Patkar",
    summary:
      "A register-level I2C driver for the 8051, written from the datasheet, with device layers for an RTC, a pressure sensor and an EEPROM — all in 2 KB.",
    highlights: [
      "START/STOP, repeated START, ACK/NACK, burst transfers",
      "Layered drivers for DS1307, BMP280 and AT24Cxx",
      "Debugged timing and a STOP-condition race on real hardware",
    ],
    sections: [
      {
        title: "Driver",
        bullets: [
          "Register-level I2C/TWI driver written from the datasheet",
          "Generic register-access APIs layered under device drivers for a DS1307 RTC, a BMP280 and an AT24Cxx EEPROM",
          "Firmware fit within a 2 KB limit",
        ],
      },
      {
        title: "On real hardware",
        body: "Debugged I2C timing, a STOP-condition race and RTC synchronization.",
      },
    ],
    technologies: ["Embedded C", "Keil C51", "8051", "I2C"],
  },
  {
    slug: "inverted-pendulum",
    code: "LQR",
    title: "Rotary Inverted Pendulum",
    category: "Embedded & Hardware",
    discipline: "CONTROLS / EMBEDDED",
    period: "Oct 2026",
    context: "Self project",
    status: "Balance works · swing-up in redesign",
    summary: "A rotary arm that balances a pendulum upright with an LQR controller.",
    highlights: [
      "Two AMT22 absolute encoders over SPI",
      "LQR balance mode working",
      "Swing-up controller being redesigned",
    ],
    sections: [
      {
        title: "Build",
        body:
          "The arm and pendulum angles come from two AMT22 encoders over SPI, and the motor is driven through an H-bridge.",
      },
      {
        title: "Status",
        body: "The LQR balance mode works well. The swing-up did not work reliably, and a redesigned version is next.",
      },
    ],
    technologies: ["LQR", "SPI", "AMT22", "Embedded C++"],
  },
  {
    slug: "quadcopter",
    code: "UAV",
    title: "Quadcopter UAV & Wireless Joystick",
    category: "Embedded & Hardware",
    discipline: "EMBEDDED / CONTROLS",
    period: "Mar – Apr 2024",
    context: "Course project · Prof. Joseph John · team of 6",
    summary: "A quad-rotor drone and its wireless joystick, both built from scratch.",
    highlights: [
      "Custom PID controller for stable flight",
      "Low-latency ESP wireless link",
      "Generative-design parts in Fusion 360",
    ],
    sections: [
      {
        title: "Build",
        bullets: [
          "Arduino motor control with a custom PID controller for stable flight",
          "Low-latency ESP wireless link between joystick and drone",
          "Lightweight parts made with Fusion 360 generative design; kerf-bent acrylic joystick enclosure",
        ],
      },
    ],
    technologies: ["Arduino", "ESP", "PID", "Fusion 360"],
  },
  {
    slug: "ecg-front-end",
    code: "ECG",
    title: "ECG Analog Front-End",
    category: "Analog & Mixed-Signal",
    discipline: "ANALOG / BIOMEDICAL",
    period: "Aug – Nov 2026",
    context: "Course project · Prof. Sandeep Mondal",
    summary: "An instrumentation-amplifier front-end that conditions millivolt-level ECG signals.",
    highlights: [
      "Multi-stage gain with high CMRR",
      "High-pass, low-pass and 50 Hz notch filtering",
      "Characterized in AC and transient simulation",
    ],
    sections: [
      {
        title: "Design",
        bullets: [
          "Instrumentation-amplifier front-end with multi-stage gain and high CMRR for biopotential signals",
          "High-pass, low-pass and 50 Hz notch filters",
          "Gain, bandwidth, CMRR, SNR and baseline stability characterized through iterative AC and transient simulation",
        ],
      },
    ],
    technologies: ["LTspice", "Instrumentation amplifiers", "Active filters"],
  },
  {
    slug: "ai-for-qkd",
    code: "QKD",
    title: "AI for Quantum Key Distribution",
    category: "ML & Software",
    discipline: "MACHINE LEARNING / QUANTUM SECURITY",
    period: "Sep – Oct 2025",
    context: "AIDAO International AI Competition",
    summary:
      "A model that tunes LDPC error correction in a QKD pipeline block by block, instead of using fixed worst-case settings.",
    highlights: [
      "Predicts per-block decoder settings from QBER and hardware telemetry",
      "Maximizes secret-key length while cutting decoder work",
      "Validated on real-world data in a high-fidelity simulator",
    ],
    sections: [
      {
        title: "Problem",
        body:
          "Quantum key distribution needs error correction, and fixed worst-case LDPC parameters waste key and compute when the channel is quiet.",
      },
      {
        title: "Approach",
        bullets: [
          "Predicted per-block decoding settings from real-time QBER and hardware telemetry",
          "Objective: maximize final secret-key length while cutting decoder iterations and auxiliary data, under soft real-time limits",
          "Validated on real-world data in a high-fidelity simulator",
        ],
      },
    ],
    technologies: ["Python", "PyTorch", "LDPC", "QKD"],
  },
  {
    slug: "codewars",
    code: "GAME",
    title: "Codewars",
    category: "ML & Software",
    discipline: "GAME AI / PYTHON",
    period: "May – Jul 2025",
    context: "WnCC, IIT Bombay · team lead",
    summary:
      "Led a team of four to a top-50 finish among 600+ competitors with a Python decision engine for troop deployment.",
    highlights: ["Top 50 of 600+", "Decision engine on live Clash Royale data", "Team lead"],
    sections: [
      {
        title: "What we built",
        body:
          "A Python decision engine that chose troop deployments from live Clash Royale game data. The team finished in the top 50 of more than 600 competitors.",
      },
    ],
    technologies: ["Python"],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

/** Application-note number, e.g. "AN-003", from a project's position in the list. */
export function noteNumber(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return `AN-${String(index + 1).padStart(3, "0")}`;
}
