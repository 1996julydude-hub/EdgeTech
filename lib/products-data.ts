export const productsData = [
  {
    slug: "edgeauto-pro",
    name: "EdgeAuto Pro Series",
    category: "Automation Systems",
    description:
      "Modular automation platform delivering 99.8% uptime for high-volume production environments with advanced process control.",
    features: [
      {
        title: "Modular Architecture",
        description: "Scalable design allows incremental capacity increases without production downtime.",
      },
      {
        title: "Predictive Maintenance",
        description: "AI-driven analytics predict component failures 72 hours in advance, minimizing unplanned stops.",
      },
      {
        title: "Multi-Protocol Integration",
        description:
          "Native support for OPC UA, Ethernet/IP, PROFINET, and Modbus TCP for seamless system integration.",
      },
      {
        title: "Certified Safety Systems",
        description: "SIL 3 rated safety controllers meet IEC 61508 standards for critical applications.",
      },
    ],
    specifications: {
      performance: {
        "Cycle Time": "< 2.5 seconds",
        "System Uptime": "99.8%",
        MTBF: "45,000 hours",
        "Processing Speed": "500 parts/hour",
      },
      physical: {
        Dimensions: "2400 x 1800 x 2200 mm",
        Weight: "1,850 kg",
        "Operating Temp": "-10°C to 45°C",
        "Power Requirements": "480V 3-phase, 32A",
      },
      compliance: {
        "Safety Rating": "SIL 3 (IEC 61508)",
        "CE Marking": "EN ISO 12100",
        "NFPA 79": "Compliant",
        RoHS: "Directive 2011/65/EU",
      },
      connectivity: {
        Protocols: "OPC UA, EtherNet/IP, PROFINET",
        "I/O Capacity": "512 digital, 128 analog",
        "Network Speed": "1 Gbps Ethernet",
        "Remote Access": "Secure VPN, HTTPS",
      },
    },
    applications: [
      {
        industry: "Pharmaceutical",
        useCase: "Aseptic filling and capping lines with full 21 CFR Part 11 compliance and batch genealogy tracking.",
      },
      {
        industry: "Automotive",
        useCase: "High-speed assembly operations with inline quality inspection and real-time process adjustment.",
      },
      {
        industry: "Electronics",
        useCase: "Precision pick-and-place operations for SMT assembly with vision-guided positioning.",
      },
    ],
  },
  {
    slug: "precisionmill",
    name: "PrecisionMill CNC",
    category: "CNC Machining",
    description:
      "5-axis simultaneous machining center achieving ±2μm positional accuracy for aerospace and medical device manufacturing.",
    features: [
      {
        title: "Thermal Compensation",
        description:
          "Real-time temperature monitoring and automatic axis compensation maintains accuracy across production runs.",
      },
      {
        title: "Advanced Tool Management",
        description: "Tool life prediction and automated replacement scheduling reduces scrapped parts by 40%.",
      },
      {
        title: "In-Process Verification",
        description: "Integrated touch probe validates critical dimensions without removing workpiece.",
      },
      {
        title: "High-Speed Machining",
        description: "24,000 RPM spindle with direct-drive technology for complex surface finishing.",
      },
    ],
    specifications: {
      machining: {
        Axes: "5-axis simultaneous",
        "Travel (X/Y/Z)": "800 x 650 x 600 mm",
        "Positioning Accuracy": "±2 μm",
        Repeatability: "±1 μm",
      },
      spindle: {
        "Speed Range": "100 - 24,000 RPM",
        Power: "30 kW",
        "Tool Taper": "HSK-A63",
        "Tool Capacity": "60 positions",
      },
      performance: {
        "Rapid Traverse": "60 m/min",
        "Max Cutting Feed": "20 m/min",
        Acceleration: "1.2 g",
        "Chip-to-Chip Time": "< 2.8 seconds",
      },
      control: {
        "CNC System": "Siemens 840D sl",
        Programming: "ISO, Siemens, Conversational",
        Simulation: "Real-time collision detection",
        "Data Interface": "Ethernet, USB, DNC",
      },
    },
    applications: [
      {
        industry: "Aerospace",
        useCase: "Turbine blade manufacturing with complex 5-axis contours and tight tolerance requirements.",
      },
      {
        industry: "Medical Devices",
        useCase: "Implant production requiring bio-compatible materials and FDA documentation standards.",
      },
      {
        industry: "Mold & Die",
        useCase: "High-precision cavity machining with mirror-finish surface requirements.",
      },
    ],
  },
  {
    slug: "visionpro",
    name: "VisionPro Inspection",
    category: "Quality Systems",
    description:
      "AI-powered vision inspection system achieving 99.97% defect detection across diverse product types with minimal setup time.",
    features: [
      {
        title: "Deep Learning Classification",
        description: "Neural network trained on 10M+ images identifies cosmetic and dimensional defects in real-time.",
      },
      {
        title: "Multi-Camera Arrays",
        description: "Up to 12 synchronized cameras capture 360° product views at line speeds up to 120 parts/minute.",
      },
      {
        title: "Adaptive Lighting",
        description: "Programmable LED illumination optimizes contrast for different materials and surface finishes.",
      },
      {
        title: "Statistical Reporting",
        description: "Automatic SPC charting and trend analysis with configurable alert thresholds.",
      },
    ],
    specifications: {
      imaging: {
        Resolution: "12 MP per camera",
        "Frame Rate": "120 fps",
        "Field of View": "50 - 800 mm",
        "Camera Options": "Monochrome, Color, IR, UV",
      },
      performance: {
        "Detection Accuracy": "99.97%",
        "False Positive Rate": "< 0.3%",
        "Inspection Speed": "120 parts/min",
        "Setup Time": "< 30 minutes",
      },
      processing: {
        GPU: "NVIDIA RTX A5000",
        "AI Framework": "TensorFlow, PyTorch",
        "Image Processing": "Real-time edge detection",
        "Data Storage": "30-day rolling archive",
      },
      integration: {
        "I/O Signals": "Pass/Fail, Reject trigger",
        Network: "OPC UA, REST API",
        Reporting: "PDF, CSV, XML export",
        "User Interface": "Web-based dashboard",
      },
    },
    applications: [
      {
        industry: "Packaging",
        useCase: "Label verification, cap torque validation, and seal integrity inspection for consumer products.",
      },
      {
        industry: "Electronics",
        useCase: "PCB solder joint inspection and component presence verification for quality assurance.",
      },
      {
        industry: "Automotive",
        useCase: "Surface defect detection on painted parts with automated color matching.",
      },
    ],
  },
  {
    slug: "smartinspect",
    name: "SmartInspect System",
    category: "Quality Systems",
    description:
      "Automated dimensional measurement system with real-time SPC integration for high-volume production validation.",
    features: [
      {
        title: "Non-Contact Measurement",
        description: "Laser triangulation provides fast, accurate measurements without part contact or fixturing.",
      },
      {
        title: "Real-Time SPC",
        description:
          "Continuous process capability analysis with automatic alerts when Cpk values drift below targets.",
      },
      {
        title: "Multi-Feature Gauging",
        description: "Simultaneously measure up to 32 dimensions per part with 0.1 second cycle time.",
      },
      {
        title: "Traceability Integration",
        description: "Direct data export to MES/ERP systems with serial number and timestamp correlation.",
      },
    ],
    specifications: {
      measurement: {
        Technology: "Laser triangulation",
        Accuracy: "±5 μm",
        Repeatability: "±2 μm",
        "Measurement Range": "0.1 - 300 mm",
      },
      performance: {
        "Cycle Time": "< 0.1 seconds",
        "Max Features": "32 per inspection",
        Throughput: "600 parts/hour",
        "Part Size Range": "10 - 500 mm",
      },
      software: {
        "SPC Calculations": "Cp, Cpk, Ppk, Cm",
        "Chart Types": "X-bar, R, I-MR, Histogram",
        "Alert Methods": "Email, SMS, PLC signal",
        "Data Retention": "Unlimited (SQL database)",
      },
      connectivity: {
        Protocols: "OPC UA, MQTT, ModbusTCP",
        Database: "SQL Server, MySQL",
        "File Export": "CSV, XML, JSON",
        API: "RESTful web services",
      },
    },
    applications: [
      {
        industry: "Automotive",
        useCase: "Powertrain component validation with continuous process monitoring and PPAP documentation.",
      },
      {
        industry: "Medical Devices",
        useCase: "Critical dimension verification with full measurement traceability per ISO 13485.",
      },
      {
        industry: "Aerospace",
        useCase: "First article and in-process inspection for AS9100 compliance documentation.",
      },
    ],
  },
  {
    slug: "metrocheck",
    name: "MetroCheck CMM",
    category: "Measurement",
    description:
      "Sub-micron coordinate measuring machine designed for laboratory metrology and precision validation work.",
    features: [
      {
        title: "Granite Structure",
        description:
          "Grade 00 granite construction provides thermal stability and vibration dampening for accurate measurements.",
      },
      {
        title: "Temperature Compensation",
        description:
          "Active temperature monitoring with material-specific CTE compensation for accurate multi-material inspection.",
      },
      {
        title: "Scanning Probe System",
        description: "Continuous scanning capability captures complex freeform surfaces with 1000+ points per second.",
      },
      {
        title: "CAD Comparison",
        description: "Direct import of STEP/IGES models for automated deviation analysis and colormap reporting.",
      },
    ],
    specifications: {
      measuring: {
        "Travel (X/Y/Z)": "700 x 900 x 600 mm",
        "Accuracy (MPEE)": "1.5 + L/333 μm",
        Repeatability: "0.8 μm",
        "Max Part Weight": "450 kg",
      },
      probe: {
        Type: "Scanning touch-trigger",
        "Scanning Speed": "1000 points/sec",
        "Probe Diameter": "1 - 50 mm",
        "Probe Accuracy": "±0.5 μm",
      },
      environmental: {
        "Operating Temp": "20°C ±1°C",
        "Humidity Range": "45 - 75% RH",
        Foundation: "Isolation table included",
        "Vibration Sensitivity": "Grade B per ISO 10816",
      },
      software: {
        Software: "PC-DMIS Pro",
        "CAD Import": "STEP, IGES, STL, Parasolid",
        "GD&T Analysis": "ASME Y14.5-2018",
        Reporting: "PDF, Excel, Q-DAS, CSV",
      },
    },
    applications: [
      {
        industry: "Calibration Lab",
        useCase: "Reference standard validation and gage R&R studies per ISO/IEC 17025 accreditation.",
      },
      {
        industry: "Aerospace",
        useCase: "First article inspection and reverse engineering of complex turbine components.",
      },
      {
        industry: "Research",
        useCase: "Metrology research and advanced measurement technique development.",
      },
    ],
  },
  {
    slug: "tracelink",
    name: "TraceLink Platform",
    category: "Software",
    description:
      "Complete genealogy tracking and traceability platform connecting raw materials to finished products with regulatory compliance.",
    features: [
      {
        title: "Full Genealogy Tracking",
        description:
          "Bidirectional traceability from raw material lots through every process step to final product shipment.",
      },
      {
        title: "Electronic Batch Records",
        description:
          "Digital batch execution with enforced procedures, electronic signatures, and automatic data capture.",
      },
      {
        title: "Recall Management",
        description:
          "Instant identification of affected products and customers in the event of a quality issue or recall.",
      },
      {
        title: "Regulatory Compliance",
        description: "Built-in support for 21 CFR Part 11, EU GMP Annex 11, and serialization requirements.",
      },
    ],
    specifications: {
      platform: {
        Architecture: "Cloud-native SaaS",
        Database: "PostgreSQL clustered",
        "Uptime SLA": "99.9%",
        "Data Retention": "7 years (configurable)",
      },
      integration: {
        "ERP Systems": "SAP, Oracle, Microsoft D365",
        "MES Platforms": "Siemens, Rockwell, Wonderware",
        "Data Protocols": "REST API, OPC UA, MQTT",
        Authentication: "SAML 2.0, OAuth 2.0, LDAP",
      },
      compliance: {
        "21 CFR Part 11": "Validated",
        "EU GMP Annex 11": "Compliant",
        "ISO 27001": "Certified",
        "SOC 2 Type II": "Audited annually",
      },
      features: {
        "User Licenses": "Unlimited",
        "Concurrent Users": "500+",
        Languages: "15 languages supported",
        "Mobile Access": "iOS, Android native apps",
      },
    },
    applications: [
      {
        industry: "Pharmaceutical",
        useCase: "Complete batch genealogy with electronic signatures for FDA-regulated drug manufacturing.",
      },
      {
        industry: "Medical Device",
        useCase: "Device history record (DHR) management and complaint handling per 21 CFR Part 820.",
      },
      {
        industry: "Food & Beverage",
        useCase: "Allergen tracking and FSMA compliance with rapid recall capability.",
      },
    ],
  },
]
