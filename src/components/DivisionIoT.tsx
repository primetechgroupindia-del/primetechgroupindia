import React, { useState } from "react";
import {
  Cpu,
  Wifi,
  CircuitBoard,
  Box,
  Brain,
  Sprout,
  Activity,
  Bot,
  Zap,
  Layers,
  ArrowRight,
  Radio,
  CheckCircle,
  FileCode,
  HardDrive,
  Send,
  Sparkles,
} from "lucide-react";
import { IOT_SERVICES } from "../data/companyData";

interface DivisionIoTProps {
  darkMode: boolean;
  onRequestQuote?: (title: string) => void;
  onRequestModal?: (title: string) => void;
}

export const DivisionIoT: React.FC<DivisionIoTProps> = ({
  darkMode,
  onRequestQuote,
  onRequestModal,
}) => {
  const handleRequest = (title: string) => {
    if (onRequestQuote) onRequestQuote(title);
    else if (onRequestModal) onRequestModal(title);
  };
  const [selectedTechTab, setSelectedTechTab] = useState<string>("Hardware & Controllers");

  const techCategories = [
    {
      name: "Hardware & Controllers",
      icon: Cpu,
      items: [
        { title: "ESP32 & ESP32-S3", desc: "Wi-Fi + BLE 5.0 Dual Core microcontrollers with camera & AI extensions." },
        { title: "STM32 ARM Cortex-M", desc: "High-speed 32-bit Bare-Metal and FreeRTOS industrial microcontrollers." },
        { title: "Raspberry Pi 4 & Pi 5", desc: "Linux SBC for high-throughput gateway edge compute and computer vision." },
        { title: "Arduino & AVR", desc: "Prototyping platforms for academic sensors, motors, and relays." },
      ],
    },
    {
      name: "Wireless & Sensor Networks",
      icon: Radio,
      items: [
        { title: "LoRaWAN & Mesh Networks", desc: "10km long-range, battery-friendly agricultural & municipal sensor grids." },
        { title: "MQTT & CoAP Protocols", desc: "Lightweight pub/sub messaging for instant real-time telemetry." },
        { title: "BLE 5.0 & Beacon Tracking", desc: "Indoor positioning, health wearables, and smart asset telemetry." },
        { title: "GSM / 4G LTE Telemetry", desc: "Cellular IoT gateways for remote field weather stations and solar monitoring." },
      ],
    },
    {
      name: "Advanced Innovations & Modules",
      icon: Zap,
      items: [
        { title: "Drone & UAV Avionics", desc: "Pixhawk 2.4.8, ArduPilot autonomous spray drones & mapping platforms." },
        { title: "CubeSat Nano-Satellites", desc: "1U/2U satellite telemetry subsystems for research payload monitoring." },
        { title: "EV Battery Telemetry & BMS", desc: "CAN bus protocol interfaces, cell balancing, and SOC thermal monitoring." },
        { title: "Smart City & Hydroponics", desc: "Automated pH, EC, fertigation, and municipal water leak detection." },
      ],
    },
  ];

  return (
    <section
      id="iot"
      className={`py-20 transition-colors ${
        darkMode ? "bg-slate-950 text-white" : "bg-white text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 px-3.5 py-1 rounded-full text-xs font-bold text-[#0B1E3B] dark:text-slate-300">
            <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-slate-400" />
            <span>Division 02 • Prime IoT & Embedded Systems</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0B1E3B] dark:text-white">
            Prime IoT & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-800 to-[#0B1E3B] dark:from-blue-400 dark:to-indigo-300">Innovation</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            Delivering robust hardware engineering, embedded systems, custom PCBs, edge AI integration, and cloud IoT dashboards for industrial and academic deployment.
          </p>
        </div>

        {/* Top 8 Services Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {IOT_SERVICES.map((srv, idx) => {
            const isFeatured = idx === 0 || idx === 3;
            return (
              <div
                key={idx}
                className={`p-6 rounded-3xl border transition-all duration-300 glass-panel relative overflow-hidden flex flex-col justify-between hover:-translate-y-1 ${
                  isFeatured ? "lg:col-span-2" : ""
                } ${
                  darkMode
                    ? "bg-slate-900/80 border-slate-800 hover:border-blue-500/40 text-slate-100"
                    : "bg-white border-slate-200/90 hover:border-blue-300 text-slate-800 shadow-2xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 flex items-center justify-center shadow-2xs">
                      <CircuitBoard className="w-6 h-6 text-blue-600 dark:text-slate-300" />
                    </div>
                    {isFeatured && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/80 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                        Featured Domain
                      </span>
                    )}
                  </div>
                  <h3 className="font-extrabold text-lg mb-2 text-[#0B1E3B] dark:text-white">{srv.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {srv.desc}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {srv.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-semibold px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => onRequestModal?.(`IoT Solution: ${srv.title}`)}
                    className="w-full text-xs font-bold text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-white flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 transition"
                  >
                    <span>Request Prototype</span>
                    <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technology Architecture Interactive Showcase */}
        <div
          className={`p-8 rounded-3xl border ${
            darkMode
              ? "bg-slate-900 border-slate-800 text-slate-100"
              : "bg-[#0B1E3B] text-white border-blue-950 shadow-md"
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest">
                Hardware & Ecosystem Capabilities
              </span>
              <h3 className="text-2xl font-black mt-1 text-white">Supported Tech Stack & Microcontrollers</h3>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {techCategories.map((cat, idx) => {
                const CatIcon = cat.icon;
                const isSel = selectedTechTab === cat.name;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedTechTab(cat.name)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                      isSel
                        ? "bg-blue-600 text-white shadow-sm border border-blue-500"
                        : "bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"
                    }`}
                  >
                    <CatIcon className="w-3.5 h-3.5 text-amber-300" />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {techCategories
              .find((c) => c.name === selectedTechTab)
              ?.items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#0F284E]/70 border border-blue-900/50 space-y-2 hover:border-blue-500/60 transition"
                >
                  <div className="flex items-center space-x-2 text-white font-bold text-sm">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 text-amber-400" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
          </div>

          {/* CTA Box */}
          <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-5 h-5 text-slate-400" />
              <p className="text-xs sm:text-sm text-slate-300">
                Need a custom hardware enclosure, PCB layout, or FreeRTOS firmware developed for your innovation?
              </p>
            </div>
            <button
              onClick={() => handleRequest("Custom IoT Hardware Development")}
              className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition flex items-center space-x-2 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5 text-slate-300" />
              <span>Discuss Custom IoT Project</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
