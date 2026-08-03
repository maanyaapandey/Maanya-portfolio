/**
 * Resume content — extracted verbatim in substance from
 * Maanya_Pandey_Resume_Updated.pages. Single source of truth for the
 * Resume page. Phone number intentionally omitted from the public site.
 */

export const resume = {
  name: "Maanya Pandey",
  title: "Electrical Engineering Student — Business, Analytics & Sales",
  email: "maanya.a.pandey@gmail.com",
  summary:
    "Incoming Electrical Engineering student who pairs hands-on technical experience — 5+ years designing, programming, and fabricating engineering prototypes — with a strong analytical and business background built through competitive DECA case studies and founding an independent business generating $1,500+ in revenue. Microsoft Excel and CTAE Certified, with proven financial modeling, market analysis, and technical problem-solving skills.",

  education: {
    school: "San José State University",
    degree: "B.S. Electrical Engineering",
    graduation: "Expected Graduation: May 2030",
  },

  certifications: ["Microsoft Excel — Certified", "CTAE — Certified"],

  experience: [
    {
      role: "Independent Engineer & Builder",
      period: "2019 – Present",
      bullets: [
        "Designed, programmed, and fabricated 30+ engineering prototypes, including 15+ self-initiated builds",
        "Built 100+ CAD models in Onshape and AutoCAD; manufactured components via CNC machining, laser cutting, and 3D printing",
        "Programmed Arduino firmware to control servos, motors, and sensors across 30+ hardware-integrated projects",
        "Wrote and corrected Arduino code through iterative testing, refining logic from prototype to final build",
      ],
    },
  ],

  projects: [
    {
      name: "Arduino Sunrise Alarm",
      tools: "Arduino · Light Sensor · Time-Based Logic",
      bullets: [
        "Programmed firmware to simulate gradual sunrise lighting using time- and light-based sensor logic",
        "Corrected logic errors in the Arduino sketch across multiple iterations to achieve the intended sunrise behavior",
      ],
    },
    {
      name: "Automated Hydroponics System",
      tools: "Arduino · Soil Moisture Sensor · PVC Fabrication",
      bullets: [
        "Designed a PVC-based automated hydroponic system from concept to working prototype",
        "Integrated soil-moisture sensors with Arduino control logic to automate irrigation",
      ],
    },
    {
      name: "Arduino Automated Crane",
      tools: "Arduino · Motor Control · Mechanical Design",
      bullets: [
        "Designed, built, and programmed a large Arduino-powered crane, integrating motor control and mechanical design to automate object lifting and movement",
      ],
    },
    {
      name: "Arduino Conveyor Belt System",
      tools: "Arduino · Motors · Sensor-Based Controls",
      bullets: [
        "Designed, built, and programmed a large Arduino-powered conveyor belt system, using motors and sensor-based controls to automate material transport",
      ],
    },
  ],

  additionalProjects:
    "Additional independent projects (15+ total): Water Transport System, Modular Magnetic Display, Rube Goldberg Machine, Glider Project, Down Syndrome Educational Game, Living Building Structural Model.",

  skills: [
    { area: "Programming", detail: "Arduino (5+ yrs)" },
    { area: "Embedded Systems", detail: "Firmware debugging, sensor integration, hardware testing" },
    { area: "Electronics", detail: "Breadboarding, motors, servos, relays, transistors, Bluetooth" },
    { area: "Sensors", detail: "Temperature, light, soil moisture, accelerometer, touch" },
    { area: "CAD & Manufacturing", detail: "Onshape, AutoCAD, Autodesk, 3D printing, CNC, laser cutting" },
    { area: "Creative Software", detail: "Illustrator, Photoshop, Premiere Pro, After Effects, Canva" },
    { area: "Business & Analysis", detail: "Financial modeling, forecasting, market analysis, Microsoft Excel" },
    { area: "Scientific Methods", detail: "Experimental design, statistical analysis, lab documentation" },
  ],

  leadership: [
    {
      role: "DECA — 4-Year Competitor",
      bullets: [
        "Wrote comprehensive business plans for competitive case studies, covering business concept, market opportunity, and operations",
        "Built financial models, including revenue projections, cost structures, and break-even analysis",
        "Developed go-to-market and marketing strategies tailored to target customer segments",
        "Presented and defended business strategy live to a panel of judges under time pressure; qualified for DECA's ICDC three times",
      ],
    },
    {
      role: "Founder, SERANIA",
      bullets: [
        "Conceived, designed, and produced an original handmade bracelet product line from concept to finished inventory",
        "Set pricing and managed production costs to maintain profitability",
        "Marketed the product line to build customer interest and drive sales",
        "Managed order fulfillment and sales, generating $1,500+ in revenue within one month",
      ],
    },
    {
      role: "STEM Makerspace Fabricator",
      bullets: [
        "Manufactured CNC- and laser-cut components in a school makerspace, applying hands-on fabrication skills to independent builds",
      ],
    },
    {
      role: "EPIC STEM Ambassador & Peer Tutor",
      bullets: [
        "Represented EPIC, a state-certified STEM ambassador program, mentoring middle schoolers",
      ],
    },
  ],

  awards: [
    "DECA ICDC Qualifier (3×)",
    "DECA State Finalist (4×)",
    "DECA State Qualifier (Multiple Years)",
    "AP Scholar with Distinction",
    "AP Scholar with Honor (2×)",
    "EPIC STEM Ambassador (State-Certified Program)",
    "National Honor Society",
  ],
};
