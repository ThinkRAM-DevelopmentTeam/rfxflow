"use client";

import HeroDashboard from "@/component/HeroDashboard";
import { 
  ChartBarIcon, 
  ChevronDownIcon, 
  ClockIcon, 
  PencilIcon, 
  DocumentTextIcon, 
  ChatBubbleLeftRightIcon, 
  ChatBubbleBottomCenterTextIcon, 
  PlayCircleIcon, 
  ChatBubbleBottomCenterIcon, 
  SparklesIcon, 
  StarIcon, 
  CloudArrowUpIcon 
} from "@heroicons/react/24/outline";
import {  Quote } from "lucide-react"
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useRef } from "react";
import { HeroSection } from "@/component/hero-section";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  return (
    <main className="flex flex-col items-center justify-center text-center py-18 bg-gray-50">

      <HeroSection />
      <HeroDashboard />

      {/* Project Overview*/}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden my-18  w-full">
        {/* Decorative background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_70%)]"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6"
          >
            Streamline Your <span className="text-blue-600">RFI</span> Workflows
          </motion.h2>

          <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-16">
            Empower your team to automate information requests and collaboration —
            all powered by AI, saving countless hours and ensuring smarter, faster decisions.
          </p>

          {/* RFI Solution Card */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* RFI Solution Card - AI Inspired */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group relative bg-gradient-to-br from-blue-50 via-white to-cyan-100 border-0 rounded-3xl p-10 shadow-2xl hover:shadow-blue-200 transition flex flex-col items-center"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg border-4 border-white">
                <ChatBubbleBottomCenterTextIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-extrabold text-blue-700 mb-4 mt-8 tracking-tight">RFI Solution</h3>
              <p className="text-gray-700 mb-8 text-base font-medium">
                Send structured questions, collect data effortlessly, and manage all incoming responses in one central hub.<br />
                <span className="text-blue-500 font-semibold">AI-powered for fast, intelligent information gathering.</span>
              </p>
              <ul className="space-y-4 text-left w-full">
                {[
                  { icon: <SparklesIcon className="w-5 h-5 text-blue-500" />, text: "AI-assisted question generation & categorization" },
                  { icon: <ClockIcon className="w-5 h-5 text-cyan-500" />, text: "Instant responses and real-time progress tracking" },
                  { icon: <PencilIcon className="w-5 h-5 text-green-500" />, text: "Collaborative feedback and edit-friendly workflow" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 text-base font-semibold">
                    {item.icon}
                    {item.text}
                  </li>
                ))}
              </ul>
              <div className="mt-10 w-full flex justify-center">
                <button className="px-7 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-bold shadow-lg hover:from-blue-700 hover:to-cyan-600 transition text-lg">
                  Explore RFI Solution
                </button>
              </div>
            </motion.div>
            {/* RFP Solution Card - AI Inspired */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group relative bg-gradient-to-br from-indigo-50 via-white to-purple-100 border-0 rounded-3xl p-10 shadow-2xl hover:shadow-indigo-200 transition flex flex-col items-center"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center shadow-lg border-4 border-white">
                <DocumentTextIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-extrabold text-indigo-700 mb-4 mt-8 tracking-tight">RFP Solution</h3>
              <p className="text-gray-700 mb-8 text-base font-medium">
                Upload PDFs or Word documents, and our AI engine crafts smart, editable proposals that adapt to your needs and client requirements.<br />
                <span className="text-indigo-500 font-semibold">AI-powered for dynamic, winning proposals.</span>
              </p>
              <ul className="space-y-4 text-left w-full">
                {[
                  { icon: <CloudArrowUpIcon className="w-5 h-5 text-indigo-500" />, text: "Upload documents — Word, PDF, or custom templates" },
                  { icon: <SparklesIcon className="w-5 h-5 text-purple-500" />, text: "AI analyzes context to generate full proposal drafts" },
                  { icon: <PencilIcon className="w-5 h-5 text-pink-500" />, text: "Easily refine and modify responses with smart suggestions" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 text-base font-semibold">
                    {item.icon}
                    {item.text}
                  </li>
                ))}
              </ul>
              <div className="mt-10 w-full flex justify-center">
                <button className="px-7 py-3 bg-gradient-to-r from-indigo-600 to-purple-500 text-white rounded-xl font-bold shadow-lg hover:from-indigo-700 hover:to-purple-600 transition text-lg">
                  Explore RFP Solution
                </button>
              </div>
            </motion.div>
          </div>

          {/* Feature Overview Table */}
          <div className="mt-20 text-left">
            <h4 className="text-4xl font-extrabold text-gray-900 mb-10 text-center tracking-tight">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg text-2xl">
                <SparklesIcon className="w-6 h-6 text-white" />
                AI-Powered Feature Comparison
              </span>
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full border-0 rounded-2xl shadow-xl bg-gradient-to-br from-gray-50 to-white backdrop-blur-lg">
                <thead className="bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-700 font-bold text-lg">
                  <tr>
                    <th className="p-5 text-left rounded-tl-2xl">Feature</th>
                    <th className="p-5 text-center">RFI Solution <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-semibold">Info</span></th>
                    <th className="p-5 text-center rounded-tr-2xl">RFP Solution <span className="ml-2 px-2 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs font-semibold">Proposal</span></th>
                  </tr>
                </thead>
                <tbody className="text-gray-800 text-base">
                  {[
                    {
                      feature: "AI Assistance",
                      icon: <SparklesIcon className="w-5 h-5 text-blue-500" />,
                      rfi: "Auto Question Suggestion & Categorization",
                      rfp: "Contextual Proposal Drafting & Optimization"
                    },
                    {
                      feature: "Primary Input",
                      icon: <CloudArrowUpIcon className="w-5 h-5 text-indigo-500" />,
                      rfi: "Manual or Template Q&A",
                      rfp: "PDF / Word Upload, Custom Templates"
                    },
                    {
                      feature: "Editable Responses",
                      icon: <PencilIcon className="w-5 h-5 text-green-500" />,
                      rfi: <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full font-semibold">✔️ Edit & Collaborate</span>,
                      rfp: <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-full font-semibold">✔️ Smart Suggestions</span>
                    },
                    {
                      feature: "Real-time Tracking",
                      icon: <ClockIcon className="w-5 h-5 text-blue-400" />,
                      rfi: "Live Progress & Response Status",
                      rfp: "Proposal Status & Deadlines"
                    },
                    {
                      feature: "Collaboration Tools",
                      icon: <ChatBubbleLeftRightIcon className="w-5 h-5 text-indigo-500" />,
                      rfi: "Team Feedback & Edit-Friendly Workflow",
                      rfp: "Multi-user Proposal Editing & Comments"
                    },
                    {
                      feature: "Output Format",
                      icon: <DocumentTextIcon className="w-5 h-5 text-blue-600" />,
                      rfi: "Response Summary & Analytics Reports",
                      rfp: "Branded Proposal Document"
                    }
                  ].map((row, i) => (
                    <tr key={i} className={
                      `transition-all hover:bg-blue-50/40 ${i === 0 ? "border-t-0" : "border-t border-gray-200"}`
                    }>
                      <td className="p-5 font-semibold flex items-center gap-3">{row.icon}{row.feature}</td>
                      <td className="p-5 text-center">{row.rfi}</td>
                      <td className="p-5 text-center">{row.rfp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex justify-center mt-8">
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg text-lg font-bold tracking-wide animate-pulse">
                  <SparklesIcon className="w-5 h-5 text-white" />
                  Experience the Future of RFP & RFI Automation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-28 relative w-full bg-gradient-to-br from-white via-blue-50 to-indigo-100 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-br from-blue-200/40 via-indigo-200/30 to-white rounded-full blur-3xl opacity-60 animate-pulse"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="inline-block px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-base font-bold shadow-lg mb-5 animate-pulse">
              <SparklesIcon className="w-5 h-5 inline-block mr-2 text-white" />
              POWERFUL SOLUTIONS
            </span>
            <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight">
              Everything You Need to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 animate-gradient font-black">
                Win More Proposals
              </span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
              Automate tedious tasks, gain vendor insights, and collaborate seamlessly—all in one intelligent platform.
            </p>
          </motion.div>

          {/* Modular Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Card 1: RFP Automation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-2 group relative bg-gradient-to-br from-blue-100 via-white to-indigo-200 rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-blue-200 transition-all flex flex-col"
            >
              <div className="absolute -top-8 left-8 w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg border-4 border-white animate-float">
                <SparklesIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-3xl font-extrabold text-blue-700 mb-1 tracking-tight">RFP Automation</h3>
                  <p className="text-base text-gray-600 font-semibold">AI-Powered Workflow</p>
                </div>
                <span className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-full shadow-md animate-pulse">
                  CORE
                </span>
              </div>
              <p className="text-gray-700 mb-8 text-lg font-medium">
                Transform hours of manual work into minutes. Our AI engine automatically generates, formats, and optimizes proposal responses based on your historical data and best practices.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "Auto-Generate Responses", value: "95%", color: "bg-green-500" },
                  { label: "Time Saved", value: "12hrs", color: "bg-blue-500" },
                  { label: "Accuracy Rate", value: "98%", color: "bg-purple-500" },
                  { label: "Template Library", value: "500+", color: "bg-indigo-500" },
                ].map((stat, idx) => (
                  <div key={idx} className="bg-white/80 backdrop-blur-lg rounded-xl p-5 border-0 shadow-md flex flex-col items-start group-hover:scale-105 transition-all">
                    <div className={`w-3 h-3 ${stat.color} rounded-full mb-2 animate-pulse`}></div>
                    <p className="text-xs text-gray-600 mb-1 font-semibold">{stat.label}</p>
                    <p className="text-3xl font-extrabold text-gray-900">{stat.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card 2: Vendor Response Analytics */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="group relative bg-gradient-to-br from-purple-100 via-white to-pink-200 rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-pink-200 transition-all flex flex-col"
            >
              <div className="absolute -top-8 left-8 w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center shadow-lg border-4 border-white animate-float">
                <ChartBarIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex items-center gap-3 mb-8">
                <div>
                  <h3 className="text-2xl font-extrabold text-purple-700 mb-1 tracking-tight">Vendor Analytics</h3>
                  <p className="text-base text-gray-600 font-semibold">Real-time Insights</p>
                </div>
              </div>
              <p className="text-gray-700 mb-8 text-lg font-medium">
                Track vendor performance, response times, and win rates with comprehensive analytics dashboards.
              </p>
              {/* Mini Chart Visualization */}
              <div className="bg-white/80 backdrop-blur-lg rounded-xl p-5 border-0 shadow-md">
                <div className="flex items-end justify-between h-24 gap-2">
                  {[65, 45, 80, 55, 90, 70].map((height, idx) => (
                    <div
                      key={idx}
                      className="flex-1 bg-gradient-to-t from-purple-500 to-pink-400 rounded-t-md transition-all hover:opacity-80 animate-bar"
                      style={{ height: `${height}%` }}
                    ></div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>Q4</span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-gray-700 font-bold">Win Rate: <strong>78%</strong></span>
                </span>
              </div>
            </motion.div>

            {/* Card 3: Document Collaboration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="lg:col-span-2 group relative bg-gradient-to-br from-green-100 via-white to-emerald-200 rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-green-200 transition-all flex flex-col"
            >
              <div className="absolute -top-8 left-8 w-16 h-16 rounded-2xl bg-gradient-to-tr from-green-600 to-emerald-500 flex items-center justify-center shadow-lg border-4 border-white animate-float">
                <PencilIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex items-center gap-3 mb-8">
                <div>
                  <h3 className="text-3xl font-extrabold text-green-700 mb-1 tracking-tight">Document Collaboration</h3>
                  <p className="text-base text-gray-600 font-semibold">Real-time Team Editing</p>
                </div>
              </div>
              <p className="text-gray-700 mb-8 text-lg font-medium">
                Collaborate seamlessly with your team. Multiple users can edit, comment, and review proposals simultaneously with version control and change tracking.
              </p>
              {/* Collaboration Visualization */}
              <div className="bg-white/80 backdrop-blur-lg rounded-xl p-6 border-0 shadow-md">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex -space-x-3">
                    {[
                      "bg-blue-500",
                      "bg-purple-500",
                      "bg-green-500",
                      "bg-yellow-500",
                    ].map((color, idx) => (
                      <div
                        key={idx}
                        className={`w-10 h-10 ${color} rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-semibold animate-float`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </div>
                    ))}
                    <div className="w-10 h-10 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center text-gray-600 text-xs font-semibold">
                      +5
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    9 active now
                  </span>
                </div>
                <div className="space-y-2">
                  {[
                    { user: "Sarah", action: "edited Section 3.2", time: "2m ago", color: "text-blue-600" },
                    { user: "Mike", action: "added comment", time: "5m ago", color: "text-purple-600" },
                    { user: "Alex", action: "approved changes", time: "8m ago", color: "text-green-600" },
                  ].map((activity, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <span className={`font-semibold ${activity.color}`}>{activity.user}</span>
                      <span className="text-gray-600">{activity.action}</span>
                      <span className="text-gray-400 text-xs ml-auto">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Card 4: Smart Templates */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="group relative bg-gradient-to-br from-orange-100 via-white to-amber-200 rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-amber-200 transition-all flex flex-col"
            >
              <div className="absolute -top-8 left-8 w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center shadow-lg border-4 border-white animate-float">
                <DocumentTextIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex items-center gap-3 mb-8">
                <div>
                  <h3 className="text-2xl font-extrabold text-orange-700 mb-1 tracking-tight">Smart Templates</h3>
                  <p className="text-base text-gray-600 font-semibold">Pre-built & Custom</p>
                </div>
              </div>
              <p className="text-gray-700 mb-8 text-lg font-medium">
                Access 500+ industry-specific templates or create your own. AI learns from your best proposals.
              </p>
              <div className="space-y-4">
                {[
                  { name: "Tech RFP Standard", uses: 245, color: "bg-blue-500" },
                  { name: "Healthcare Compliance", uses: 189, color: "bg-green-500" },
                  { name: "Finance & Banking", uses: 156, color: "bg-purple-500" },
                ].map((template, idx) => (
                  <div key={idx} className="bg-white/80 backdrop-blur-lg rounded-xl p-4 border-0 shadow-md flex items-center justify-between group-hover:scale-105 transition-all">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-8 ${template.color} rounded-full animate-pulse`}></div>
                      <div>
                        <p className="text-base font-bold text-gray-900">{template.name}</p>
                        <p className="text-xs text-gray-500">{template.uses} uses</p>
                      </div>
                    </div>
                    <button className="text-xs text-blue-600 hover:text-blue-700 font-bold">
                      Use →
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Feature Pills Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-6 mt-2"
          >
            {[
              { icon: ClockIcon, text: "Version Control", color: "from-blue-500 to-indigo-500" },
              { icon: ChatBubbleLeftRightIcon, text: "Smart Comments", color: "from-purple-500 to-pink-500" },
              { icon: CloudArrowUpIcon, text: "Cloud Sync", color: "from-green-500 to-emerald-500" },
              { icon: SparklesIcon, text: "AI Suggestions", color: "from-orange-500 to-amber-500" },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex items-center gap-3 px-6 py-3 bg-gradient-to-r ${feature.color} text-white font-bold rounded-full shadow-md hover:scale-105 transition-all`}
              >
                <feature.icon className="w-5 h-5 text-white" />
                <span className="text-base font-bold">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-28 relative w-full bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        {/* Decorative glassmorphism/gradient background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gradient-to-br from-blue-200/40 via-indigo-200/30 to-white rounded-full blur-3xl opacity-60 animate-pulse"></div>
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-50/60 via-white/40 to-indigo-50/60 blur-md opacity-80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="inline-block px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-base font-bold shadow-lg mb-5 animate-pulse">
              TRUSTED BY TEAMS WORLDWIDE
            </span>
            <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight">
              Don't Just Take Our Word for It
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium">
              Join thousands of teams who've transformed their RFP process with RFXFlow
            </p>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          >
            {[
              { value: "10,000+", label: "Active Users", color: "text-blue-600" },
              { value: "95%", label: "Customer Satisfaction", color: "text-green-600" },
              { value: "50hrs", label: "Avg. Time Saved/Month", color: "text-purple-600" },
              { value: "2.5M+", label: "RFPs Processed", color: "text-indigo-600" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-lg rounded-xl p-7 border border-gray-100 shadow-md hover:shadow-lg transition text-center group"
              >
                <p className={`text-4xl md:text-5xl font-extrabold ${stat.color} mb-2 group-hover:scale-110 transition-transform duration-200`}>{stat.value}</p>
                <p className="text-base text-gray-700 font-semibold group-hover:text-blue-600 transition-colors duration-200">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Testimonials Grid - Impactful Modern Style */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-blue-200 transition-all flex flex-col group"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-pulse" />
                ))}
              </div>
              
              <Quote className="w-10 h-10 text-blue-200 mb-4 animate-float" />
              
              <p className="text-gray-700 text-base leading-relaxed mb-6">
                "RFXFlow reduced our proposal turnaround time by 60%. The AI-powered automation is a game-changer for our sales team."
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg border-4 border-white animate-float">
                  SM
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Sarah Mitchell</p>
                  <p className="text-sm text-gray-500">VP of Sales, TechCorp</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-purple-200 transition-all flex flex-col group"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-pulse" />
                ))}
              </div>
              
              <Quote className="w-10 h-10 text-purple-200 mb-4 animate-float" />
              
              <p className="text-gray-700 text-base leading-relaxed mb-6">
                "The collaboration features are outstanding. Our team can work on proposals simultaneously, and the version control keeps everything organized."
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-bold shadow-lg border-4 border-white animate-float">
                  EP
                </div>
                <div>
                  <p className="font-semibold text-gray-900">James Chen</p>
                  <p className="text-sm text-gray-500">Director, Enterprise Solutions</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-green-200 transition-all flex flex-col group"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-pulse" />
                ))}
              </div>
              
              <Quote className="w-10 h-10 text-green-200 mb-4 animate-float" />
              
              <p className="text-gray-700 text-base leading-relaxed mb-6">
                "We've increased our win rate by 35% since using RFXFlow. The analytics help us understand what works and continuously improve."
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg border-4 border-white animate-float">
                  SM
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Emily Parker</p>
                  <p className="text-sm text-gray-500">Head of Business Dev, FinanceHub</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 4 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-indigo-200 transition-all flex flex-col group"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-pulse" />
                ))}
              </div>
              
              <Quote className="w-10 h-10 text-indigo-200 mb-4 animate-float" />
              
              <p className="text-gray-700 text-base leading-relaxed mb-6">
                "The template library saved us hundreds of hours. We can now respond to RFPs in days instead of weeks."
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg border-4 border-white animate-float">
                  MR
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Michael Rodriguez</p>
                  <p className="text-sm text-gray-500">CEO, CloudScale Inc</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 5 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-pink-200 transition-all flex flex-col group"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-pulse" />
                ))}
              </div>
              
              <Quote className="w-10 h-10 text-pink-200 mb-4 animate-float" />
              
              <p className="text-gray-700 text-base leading-relaxed mb-6">
                "Fantastic customer support and intuitive interface. Our team was up and running within a day."
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center text-white font-bold shadow-lg border-4 border-white animate-float">
                  LT
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Lisa Thompson</p>
                  <p className="text-sm text-gray-500">COO, HealthTech Solutions</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 6 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl p-10 border-0 shadow-2xl hover:scale-[1.03] hover:shadow-orange-200 transition-all flex flex-col group"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-pulse" />
                ))}
              </div>
              
              <Quote className="w-10 h-10 text-orange-200 mb-4 animate-float" />
              
              <p className="text-gray-700 text-base leading-relaxed mb-6">
                "The ROI was immediate. RFXFlow paid for itself in the first month through time savings and increased win rates."
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold shadow-lg border-4 border-white animate-float">
                  DK
                </div>
                <div>
                  <p className="font-semibold text-gray-900">David Kim</p>
                  <p className="text-sm text-gray-500">Procurement Manager, Global Corp</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-20 text-center"
          >
            <p className="text-xl text-gray-700 mb-8 font-medium">Join thousands of satisfied customers</p>
            <button className="px-10 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl hover:from-blue-700 hover:to-indigo-700 transition shadow-xl hover:scale-105 animate-pulse text-lg">
              Start Your Free Trial Today
            </button>
          </motion.div>
        </div>
      </section>
      
      {/* Faqs Section */}
      <section className="py-28 relative w-full bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-200/30 via-indigo-200/20 to-transparent rounded-full blur-3xl opacity-60"></div>
          <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-200/30 via-blue-200/20 to-transparent rounded-full blur-3xl opacity-60"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="inline-block px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-base font-bold shadow-lg mb-5 animate-pulse">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight">
              Everything You Need to Know
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium">
              Get answers to the most common questions about RFXFlow and RFI solutions.
            </p>
          </motion.div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {[
              {
                question: "How do I get started with RFXFlow?",
                answer: "Getting started is simple! Sign up for a free trial, create your workspace, and upload your first RFI document. Our AI will guide you through setting up templates and automating your workflow. You'll have access to our onboarding team who will help you customize the platform to your specific needs within 24 hours."
              },
              {
                question: "What types of information requests can I manage with RFXFlow?",
                answer: "RFXFlow is designed for managing all types of Request for Information (RFI) processes. You can create structured questionnaires, collect vendor data, track responses in real-time, and generate comprehensive reports. Whether you're gathering technical specifications, pricing information, or vendor qualifications, our platform streamlines the entire information gathering workflow."
              },
              {
                question: "Can I collaborate with my team in real-time?",
                answer: "Absolutely! RFXFlow offers full real-time collaboration features. Multiple team members can simultaneously edit documents, add comments, track changes, and review RFI responses. You'll see live cursors, get instant notifications, and have complete version control to ensure everyone stays aligned throughout the information gathering process."
              },
              {
                question: "How does the AI automation actually work?",
                answer: "Our AI analyzes your historical RFI responses, learns from your best questionnaires, and identifies patterns in successful information requests. When you create a new RFI, the AI automatically suggests relevant questions from your library, categorizes responses intelligently, and formats everything according to your requirements. You maintain full control to review and edit all AI-generated content."
              },
              {
                question: "Is my data secure and confidential?",
                answer: "Security is our top priority. We use enterprise-grade encryption (AES-256) for data at rest and in transit, maintain SOC 2 Type II compliance, and offer single sign-on (SSO) integration. Your data is stored in secure, redundant data centers with regular backups. We never share your confidential proposal information with third parties or use it to train AI models for other customers."
              },
              {
                question: "What kind of support and training do you provide?",
                answer: "We offer comprehensive support including 24/7 live chat, email support, and dedicated account managers for enterprise plans. New users get personalized onboarding sessions, access to our extensive knowledge base, video tutorials, and live webinars. We also provide custom training for larger teams and ongoing optimization recommendations based on your usage patterns."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-lg border border-gray-200 rounded-2xl hover:border-blue-300 hover:shadow-lg transition-all overflow-hidden group"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-7 text-left focus:outline-none group-hover:bg-blue-50/50 transition-colors"
                >
                  <span className="text-lg font-bold text-gray-900 pr-8 group-hover:text-blue-700 transition-colors">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDownIcon className="w-6 h-6 text-blue-600 group-hover:text-blue-700" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-7 pb-7 pt-0">
                        <div className="pt-4 border-t border-blue-100">
                          <p className="text-gray-700 leading-relaxed text-base font-medium">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* CTA at bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-20 text-center p-10 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-3xl border-0 shadow-2xl relative overflow-hidden"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-400/20 to-transparent rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-indigo-400/20 to-transparent rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-lg mb-6 animate-float">
                <ChatBubbleLeftRightIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">
                Still have questions?
              </h3>
              <p className="text-lg text-gray-700 mb-8 font-medium max-w-xl mx-auto">
                Our team is here to help you get the most out of RFXFlow. Get in touch and we'll guide you through every step.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-lg hover:shadow-xl hover:scale-105 text-lg">
                  Contact Sales
                </button>
                <button className="px-8 py-4 bg-white/80 backdrop-blur-lg border-2 border-gray-200 text-gray-900 font-bold rounded-xl hover:bg-white hover:border-blue-300 transition shadow-md hover:shadow-lg text-lg">
                  View Documentation
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}