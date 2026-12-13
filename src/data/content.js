// All site content lives here. Edit this file to update the portfolio.
// Replace the '#' placeholders in `profile.linkedin` and `profile.github` with your real URLs.

export const profile = {
  name: 'Vedanti Lambkane',
  fullName: 'Vedanti Ramkrishna Lambkane',
  headline: 'Electronics & Telecommunication Engineering Student',
  tagline: 'FPGA | Digital Design | Embedded Systems | Signal Processing',
  intro:
    'I am an engineering student passionate about digital hardware, FPGA development, embedded systems and signal processing. I enjoy exploring engineering concepts through practical implementation, academic projects and research-oriented work.',
  email: 'vedantilambkane@gmail.com',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-id'
  github: '', // e.g. 'https://github.com/your-id'
  resume: './assets/Vedanti_Lambkane_Resume.pdf',
  photo: './assets/profile.jpg',
  location: 'Maharashtra, India',
}

export const nav = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Research', 'research'],
  ['Certifications', 'certifications'],
  ['Education', 'education'],
  ['Contact', 'contact'],
]

export const about = {
  paragraphs: [
    'I am pursuing a B.Tech in Electronics and Telecommunication Engineering at MIT Academy of Engineering, Pune (2023–2027), with a CGPA of 8.46/10.',
    'My work so far spans FPGA-based digital systems in Verilog, STM32 sensor interfacing with on-device machine learning, and EEG signal analysis in MATLAB. I am drawn to the point where hardware, signal processing and learning meet, and I am building towards VLSI and semiconductor design.',
    'This year I worked as a Research Assistant at COEP Technological University on a TiHAN-IIT Hyderabad funded Edge-AI project, and presented my EEG research at PCEMS 2026.',
  ],
  highlights: [
    'Digital Electronics & Hardware Development',
    'FPGA Development & Verilog HDL',
    'UART Communication & FSM-based Design',
    'STM32 & Sensor Interfacing',
    'MATLAB & Digital Signal Processing',
    'EEG Signal Analysis & Research',
    'VLSI Design Flow',
  ],
  facts: [
    ['Degree', 'B.Tech, E&TC Engineering'],
    ['College', 'MIT Academy of Engineering, Pune'],
    ['Graduation', '2027'],
    ['CGPA', '8.46 / 10'],
  ],
}

export const skills = [
  {
    title: 'Digital Design & FPGA',
    icon: 'cpu',
    items: ['Verilog HDL', 'Digital Electronics', 'FPGA Development', 'UART Communication', 'FSM Design', 'Hardware Debugging & Verification'],
  },
  {
    title: 'Embedded Systems',
    icon: 'circuit',
    items: ['STM32', 'MPU6050', 'I2C', 'UART', 'Sensor Interfacing', 'Embedded Systems'],
  },
  {
    title: 'VLSI',
    icon: 'layers',
    items: ['RTL Design Fundamentals', 'VLSI Design Flow', 'Synthesis', 'Static Timing Analysis', 'Physical Design Fundamentals'],
  },
  {
    title: 'Signal Processing & Research',
    icon: 'wave',
    items: ['MATLAB', 'DSP', 'FFT', 'PSD', 'EEG Signal Analysis', 'CSP', 'LDA'],
  },
  {
    title: 'AI & Edge Computing',
    icon: 'brain',
    items: ['Machine Learning', 'Edge AI', 'NanoEdge AI', 'Image Processing'],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    items: ['Xilinx Vivado', 'MATLAB', 'NanoEdge AI'],
  },
]

export const projects = [
  {
    id: 'secured-uart',
    title: 'Secured UART: Dynamic Controlled Instruction Unit for FPGA',
    short: 'Password-authenticated UART communication between a user and an FPGA, built in Verilog on a Basys-3 board.',
    meta: 'Team of 4 · Mentor: Dr. Rashmi Mahajan',
    tech: ['Verilog HDL', 'Basys-3 FPGA', 'Xilinx Vivado', 'UART', 'FSM'],
    overview:
      'A secure UART-based FPGA communication system developed in Verilog HDL on a Basys-3 board. The system uses password-based authentication so that only authorized users can communicate with the hardware.',
    problem:
      'A plain UART link accepts data from anyone connected to it. For controlled, real-time interaction with hardware, the design needs a way to allow only authorized communication.',
    objectives: [
      'Implement UART-based serial communication on the FPGA.',
      'Authenticate the user with a password before accepting data.',
      'Control the flow of the system with a finite state machine.',
      'Give clear hardware feedback for success and failure.',
    ],
    methodology: [
      'Designed the UART communication path in Verilog HDL.',
      'Modelled the authentication flow as an FSM covering login, authorized operation, failure and logout.',
      'Displayed received ASCII data on LEDs after successful authentication.',
      'Implemented and tested the design on a Basys-3 board using Xilinx Vivado.',
    ],
    features: [
      'UART-based serial communication',
      'Password authentication',
      'FSM-based control',
      'Authorized data transmission',
      'LED-based ASCII data display',
      'Authentication failure indication',
      'Secure logout and re-authentication',
    ],
    contributions: 'Group project (team of 4). Add a line here describing exactly which modules and tasks you personally handled.',
    results: '',
    flow: [
      ['User', 'UART input'],
      ['Authentication FSM', 'Password check'],
      ['Authorized link', 'Data transmission'],
      ['Basys-3 LEDs', 'ASCII display'],
    ],
    flowNote: 'A wrong password triggers the failure indication; logout returns the system to re-authentication.',
    placeholders: ['FPGA board photograph', 'FSM / block diagram', 'Simulation waveform', 'Demo video'],
  },
  {
    id: 'fan-state',
    title: 'AI-Based Fan State Classification using STM32 and Edge AI',
    short: 'Real-time classification of fan OFF, SLOW and FAST states from MPU6050 vibration data on an STM32.',
    meta: 'Embedded Systems · Edge AI',
    tech: ['STM32F401RE', 'MPU6050', 'I2C', 'UART', 'Embedded C', 'NanoEdge AI'],
    overview:
      'A real-time fan vibration classification system built on an STM32 microcontroller and an MPU6050 accelerometer. It identifies whether a fan is OFF, running SLOW or running FAST.',
    problem:
      'Machine state can be inferred from vibration. Doing that classification directly on a small microcontroller, without an external computer, requires careful sensor interfacing and a model small enough to run on-device.',
    objectives: [
      'Acquire vibration data from the MPU6050 over I2C.',
      'Process the signal and prepare it for classification.',
      'Classify fan state on-device using Edge AI.',
      'Run the system in real time on the STM32.',
    ],
    methodology: [
      'Interfaced the MPU6050 with the STM32F401RE using I2C and used UART for data transfer.',
      'Collected vibration data for the OFF, SLOW and FAST fan states.',
      'Applied signal processing to the sensor data.',
      'Used NanoEdge AI to build the classification model and ran it with Embedded C on the microcontroller.',
    ],
    features: [
      'Vibration data acquisition',
      'MPU6050 sensor interfacing',
      'I2C and UART communication',
      'Signal processing',
      'Edge AI classification',
      'Real-time embedded implementation',
    ],
    contributions: 'Add a line here describing your specific role in this project.',
    results: '',
    flow: [
      ['MPU6050', 'Vibration data'],
      ['STM32F401RE', 'I2C interface'],
      ['Signal processing', 'Embedded C'],
      ['NanoEdge AI', 'On-device model'],
      ['OFF · SLOW · FAST', 'Fan state'],
    ],
    flowNote: 'UART is used for data transfer to and from the board.',
    placeholders: ['Hardware setup photograph', 'Circuit / wiring diagram', 'Sensor data plot', 'Demo video'],
  },
  {
    id: 'eeg-motor-imagery',
    title: 'Brain Signal Analysis for Classification of Motor Imagery',
    short: 'MATLAB pipeline for EEG preprocessing, FFT/PSD analysis, CSP feature extraction and classification. Presented at PCEMS 2026.',
    meta: 'Research · Mentor: Dr. Usha Y. Verma',
    tech: ['MATLAB', 'DSP', 'EEG', 'FFT', 'PSD', 'CSP', 'LDA'],
    overview:
      'A MATLAB-based system that analyses EEG signals to classify motor imagery movements. It uses frequency-domain analysis and Common Spatial Pattern feature extraction followed by machine learning classifiers.',
    problem:
      'EEG signals are noisy and low in amplitude. Brain-Computer Interface applications need clean preprocessing and discriminative features to tell intended movements apart.',
    objectives: [
      'Preprocess EEG signals and remove noise.',
      'Analyse the signals in the frequency domain using FFT and PSD.',
      'Extract discriminative features using Common Spatial Pattern (CSP).',
      'Compare classification algorithms for left-hand and right-hand motor imagery.',
    ],
    methodology: [
      'Preprocessed EEG data and removed noise.',
      'Performed FFT and Power Spectral Density analysis.',
      'Extracted features with the CSP technique.',
      'Evaluated LDA, SVM, Random Forest and Gradient Boosting classifiers.',
    ],
    features: [
      'EEG signal preprocessing',
      'Noise removal',
      'FFT and PSD analysis',
      'Common Spatial Pattern (CSP)',
      'LDA, SVM, Random Forest and Gradient Boosting',
      'Brain-Computer Interface applications',
    ],
    contributions: 'Co-author of a 3-author paper presented at PCEMS 2026. Add a line here describing your specific contribution.',
    results: '',
    flow: [
      ['EEG signals', 'Input'],
      ['Preprocessing', 'Noise removal'],
      ['FFT & PSD', 'Frequency domain'],
      ['CSP', 'Feature extraction'],
      ['Classifiers', 'LDA · SVM · RF · GB'],
    ],
    placeholders: ['PSD / spectrum plot', 'CSP feature plot', 'Classifier comparison table', 'Presentation photographs'],
  },
]

export const experience = [
  {
    org: 'COEP Technological University',
    unit: 'Department of Electronics and Telecommunication Engineering',
    role: 'Research Assistant',
    period: '1 June 2026 – 31 July 2026',
    project:
      'TiHAN-IIT Hyderabad funded project: National Reference Standards and Certification Framework for Edge-AI Enabled Autonomous Agricultural Drones',
    description:
      'Worked on research involving Edge-AI solutions, embedded systems and intelligent agricultural applications. Contributed to deep learning, image processing, embedded system research and technical documentation.',
    certificateNote:
      'The internship completion certificate describes the project as focused on Edge AI techniques for autonomous drone operations in precision agriculture, including real-time crop monitoring, object detection, navigation, obstacle avoidance and intelligent decision-making using onboard computing systems.',
    certificate: './assets/internship-certificate-web.jpg',
    tags: ['Embedded Systems', 'Edge AI', 'Machine Learning', 'Image Processing', 'Technical Documentation', 'Research'],
  },
]

export const research = {
  title: 'Brain Signal Analysis for Classification of Motor Imagery',
  conference:
    '5th International Conference on the Paradigm Shifts in Communication, Embedded Systems, Machine Learning and Signal Processing (PCEMS 2026)',
  organizer: 'Visvesvaraya National Institute of Technology (VNIT), Nagpur',
  date: '30–31 October 2026',
  mentor: 'Dr. Usha Y. Verma',
  authors: '3 authors',
  description:
    'Presented research on classifying left-hand and right-hand motor imagery using EEG signals. The work covers signal preprocessing, noise removal, FFT and PSD analysis, and feature extraction using Common Spatial Pattern (CSP). LDA, SVM, Random Forest and Gradient Boosting classifiers were evaluated, highlighting the use of digital signal processing and machine learning in Brain-Computer Interface systems.',
  tags: ['MATLAB', 'EEG', 'DSP', 'BCI', 'FFT', 'PSD', 'CSP', 'LDA', 'SVM', 'Random Forest', 'Gradient Boosting'],
  paperId: '56',
  certificate: './assets/pcems-certificate.jpg',
  pipeline: [
    ['EEG signals', 'Input'],
    ['Preprocessing', 'Noise removal'],
    ['FFT & PSD', 'Frequency domain'],
    ['CSP', 'Feature extraction'],
    ['Classifiers', 'LDA · SVM · RF · GB'],
    ['Left / right', 'Motor imagery'],
  ],
  placeholders: ['Research paper PDF', 'Presentation photographs'],
}

export const certifications = [
  {
    title: 'VLSI Design Flow: RTL to GDS',
    provider: 'NPTEL',
    badge: 'Elite Certification',
    score: '70 / 100',
    period: 'Jul–Oct 2025 · 12-week course · IIT-led NPTEL / SWAYAM',
    breakdown: 'Online assignments 24.69 / 25 · Proctored exam 45.15 / 75',
    description:
      'Knowledge of RTL design, synthesis, timing analysis, physical design, routing and chip implementation flow.',
    file: './assets/nptel-vlsi-certificate.pdf',
    preview: './assets/nptel-vlsi-preview.jpg',
  },
]

export const education = [
  {
    school: 'MIT Academy of Engineering, Pune',
    degree: 'B.Tech, Electronics and Telecommunication Engineering',
    years: '2023 – 2027',
    score: 'CGPA: 8.46 / 10',
  },
  {
    school: 'Christanand School and Junior College, Bramhapuri',
    degree: 'HSC (12th)',
    years: '2023',
    score: '75%',
  },
  {
    school: 'LMB Public School, Bramhapuri',
    degree: 'CBSE (10th)',
    years: '2021',
    score: '85.60%',
  },
]
