import { EngineeringProject } from "../types";

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: "proj-01",
    title: "AI-Powered Smart Grid & Solar Energy Management System",
    domain: "Renewable Energy",
    level: "BE/BTech",
    description: "An intelligent microgrid controller that uses Machine Learning to forecast solar power generation, optimize battery storage cycles, and execute automatic load shedding during peak hours.",
    technologies: ["ESP32", "Python", "TensorFlow Lite", "MQTT", "Solar Inverter Protocol", "React Dashboard"],
    features: [
      "Real-time solar generation analytics",
      "Predictive battery charging using weather forecasts",
      "Automatic grid-tie switching",
      "Mobile app notifications for load status"
    ],
    image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    popular: true
  },
  {
    id: "proj-02",
    title: "Autonomous Agricultural Drone for Crop Disease Detection",
    domain: "Agriculture Engineering",
    level: "MTech",
    description: "A custom quadcopter drone integrated with multispectral sensors and onboard Raspberry Pi for real-time NDVI analysis and localized pesticide spraying.",
    technologies: ["Pixhawk 2.4.8", "Raspberry Pi 4", "OpenCV", "YOLOv8", "GPS Telemetry", "DroneKit"],
    features: [
      "Way-point navigation autonomous flight",
      "Edge AI leaf disease classification",
      "Precision spot-spraying mechanism",
      "Cloud map generation"
    ],
    image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80",
    popular: true
  },
  {
    id: "proj-03",
    title: "IoT-Based Patient Health Telemetry & Cardiac Anomaly Alert System",
    domain: "Biomedical Engineering",
    level: "Final Year Projects",
    description: "Wearable biomedical monitoring unit tracking ECG waveforms, pulse rate, body temperature, and fall detection, streaming telemetry to hospital ICU dashboards.",
    technologies: ["AD8232 ECG Sensor", "MAX30102 SpO2", "MPU6050 Accelerometer", "ESP32", "Firebase", "React Native"],
    features: [
      "Continuous arrhythmia detection algorithm",
      "GPS fall emergency alert with WhatsApp SMS",
      "Doctor dashboard with real-time graph rendering",
      "HIPAA-compliant encrypted data logs"
    ],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    popular: true
  },
  {
    id: "proj-04",
    title: "Smart Structural Health Monitoring System for Bridges & High-Rises",
    domain: "Civil Engineering",
    level: "BE/BTech",
    description: "Wireless sensor network utilizing piezoelectric accelerometers and strain gauges to monitor vibrational stress, inclination, and micro-fissures in civil infrastructure.",
    technologies: ["Strain Gauges", "LoRaWAN Gateway", "STM32 Nucleo", "Grafana", "Node-RED"],
    features: [
      "Sub-millimeter displacement tracking",
      "Seismic shock resonance alerts",
      "Long-range 10km LoRa mesh communication",
      "Automated PDF compliance reports"
    ],
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80",
    popular: false
  },
  {
    id: "proj-05",
    title: "Deep Learning Based Automated PCB Defect Inspection System",
    domain: "Artificial Intelligence",
    level: "BE/BTech",
    description: "Computer vision system mounted over SMT assembly lines to detect open circuits, solder bridges, missing components, and misalignments in real time.",
    technologies: ["PyTorch", "YOLOv9", "OpenCV", "Industrial Camera", "Flask API", "Tailwind CSS"],
    features: [
      "Detects micro-soldering flaws down to 50 microns",
      "99.4% inspection accuracy on high-speed conveyor belt",
      "Defect classification heatmap generation",
      "Integration with PLC conveyor stop mechanism"
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    popular: true
  },
  {
    id: "proj-06",
    title: "4-Axis Robotic Arm with Computer Vision for Automated Sorting",
    domain: "Mechatronics",
    level: "BE/BTech",
    description: "Robotic arm featuring inverse kinematics and stepper drivers controlled via ROS (Robot Operating System) for color and shape-based pick and place.",
    technologies: ["ROS Noetic", "Arduino Mega", "A4988 Drivers", "OpenCV", "Python", "SolidWorks"],
    features: [
      "Smooth trajectory planning via MoveIt",
      "Grip force adjustment using flex sensors",
      "Object tracking via overhead web camera",
      "Custom GUI touch panel interface"
    ],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    popular: false
  },
  {
    id: "proj-07",
    title: "IoT Electric Vehicle Charging Station with RFID Billing & Load Balancing",
    domain: "Electrical Engineering",
    level: "BE/BTech",
    description: "Smart EV charging station capable of dynamic current allocation based on transformer load, RFID user authentication, and mobile wallet payment integration.",
    technologies: ["ESP32", "PN532 RFID", "Current Sensor ACS712", "Relay Matrix", "Razorpay / UPI Integration"],
    features: [
      "Contactless RFID tap-to-charge",
      "Dynamic load distribution between 4 vehicles",
      "Real-time kWh energy meter",
      "Remote emergency shutoff via web app"
    ],
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
    popular: true
  },
  {
    id: "proj-08",
    title: "AI-Based Smart City Traffic Light Optimization & Emergency Vehicle Routing",
    domain: "Computer Engineering",
    level: "Final Year Projects",
    description: "Computer vision solution analyzing traffic density from CCTV cameras to dynamically adjust green signal timing and clear green corridors for ambulances.",
    technologies: ["Python", "YOLOv8", "OpenCV", "SUMO Traffic Simulator", "Node.js", "WebSocket"],
    features: [
      "Dynamic traffic signal switching based on vehicle count",
      "Ambulance siren & beacon detection",
      "Green corridor automated sequence execution",
      "Urban congestion analytics dashboard"
    ],
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=800&q=80",
    popular: false
  },
  {
    id: "proj-09",
    title: "Industrial Effluent Water Quality Monitoring & Automated Neutralization",
    domain: "Environmental Engineering",
    level: "Diploma",
    description: "Compact environmental monitoring rig measuring pH, Turbidity, Total Dissolved Solids (TDS), and temperature, automatically triggering chemical dosing pumps.",
    technologies: ["Arduino UNO", "pH Sensor", "Turbidity Sensor", "DS18B20", "Peristaltic Pump", "LCD Display"],
    features: [
      "Automated acid/base dosing to maintain neutral pH",
      "Real-time turbidity threshold alarms",
      "SD card local logging & serial plotting",
      "Compact low-power enclosure"
    ],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    popular: false
  },
  {
    id: "proj-10",
    title: "Generative AI Technical Paper Summarizer & Plagiarism Risk Analyzer",
    domain: "Data Science",
    level: "MSc",
    description: "NLP web application that parses multi-page IEEE PDFs, extracts key methodologies, generates bulleted summaries, and checks cosine similarity against paper databases.",
    technologies: ["Python", "LangChain", "Gemini API", "Pinecone Vector DB", "Streamlit / React"],
    features: [
      "Instant PDF abstract & methodology extraction",
      "Semantic search across research library",
      "Citation formatting in IEEE, APA, and Harvard styles",
      "Exportable summary executive briefs"
    ],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    popular: true
  },
  {
    id: "proj-11",
    title: "Smart HVAC System with Thermal Imaging & Occupancy Detection",
    domain: "Mechanical Engineering",
    level: "MTech",
    description: "Energy-efficient climate control system combining thermal camera array and ambient humidity sensors to adjust damper positions and compressor speeds.",
    technologies: ["AMG8833 Thermal Grid Sensor", "Raspberry Pi", "Stepper Motor Dampers", "PID Control", "Python"],
    features: [
      "Occupant heat-signature mapping",
      "35% energy savings compared to static HVAC",
      "Zone-wise variable airflow control",
      "Air quality VOC monitoring"
    ],
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    popular: false
  },
  {
    id: "proj-12",
    title: "ESP32 Based Smart Home Gateway with Offline Voice Recognition",
    domain: "Electronics Engineering",
    level: "Mini Projects",
    description: "Compact home automation gateway featuring offline speech commands (no internet needed) to control relays, dimmers, and infrared appliance remote codes.",
    technologies: ["ESP32-S3", "I2S Microphone", "ESP-SR Speech Engine", "IR Transmitter", "Relay Module"],
    features: [
      "Sub-100ms response time for offline wake words",
      "Controls up to 8 AC appliances",
      "Learns existing TV & AC IR remote commands",
      "Sleek acrylic touch panel fallback"
    ],
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
    popular: true
  }
];
