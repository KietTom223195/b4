/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Dna, 
  Keyboard, 
  Map, 
  Info, 
  BookOpen, 
  Brain, 
  GitMerge, 
  HeartHandshake 
} from "lucide-react";
import ExplanationPanel from "./components/ExplanationPanel";
import MonkeySimulator from "./components/MonkeySimulator";
import TspSimulator from "./components/TspSimulator";

type TabType = "monkey" | "tsp" | "theory";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("monkey");

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 antialiased selection:bg-indigo-150 font-sans" id="app-root">
      {/* Dynamic Background visual ornaments */}
      <div className="absolute top-0 right-0 w-full h-[320px] bg-gradient-to-b from-indigo-50/70 to-transparent pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
        
        {/* Header Block */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-650 flex items-center justify-center text-white shadow-lg shadow-indigo-650/20 shrink-0">
              <Dna className="w-7 h-7 animate-[spin_6s_linear_infinite]" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                GIẢI THUẬT DI TRUYỀN
                <span className="text-xs bg-indigo-100 text-indigo-750 px-2 py-0.5 rounded-full font-mono font-bold">ALGORITHM PLAYGROUND</span>
              </h1>
              <p className="text-xs md:text-sm text-slate-500 mt-1">
                Trực quan hóa sinh động thuật toán mô phỏng Chọn lọc tự nhiên & Tiến hóa Darwin trong Khoa học máy tính.
              </p>
            </div>
          </div>

          {/* Tab Selection controller */}
          <div className="flex bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/50 self-start md:self-center">
            <button
              onClick={() => setActiveTab("monkey")}
              id="tab-monkey"
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === "monkey"
                  ? "bg-white text-indigo-650 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Keyboard className="w-4 h-4" />
              Khỉ gõ chữ
            </button>
            <button
              onClick={() => setActiveTab("tsp")}
              id="tab-tsp"
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === "tsp"
                  ? "bg-white text-indigo-650 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Map className="w-4 h-4" />
              Người bán hàng (TSP)
            </button>
            <button
              onClick={() => setActiveTab("theory")}
              id="tab-theory"
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === "theory"
                  ? "bg-white text-indigo-650 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Lý thuyết GA
            </button>
          </div>
        </header>

        {/* Dynamic content rendering with layout transitions */}
        <main className="min-h-[450px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {activeTab === "monkey" && <MonkeySimulator />}
              {activeTab === "tsp" && <TspSimulator />}
              {activeTab === "theory" && <ExplanationPanel />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer info educational content */}
        <footer className="border-t border-slate-200/60 pt-8 mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-500">
          <div className="space-y-2">
            <h5 className="font-bold text-slate-700 flex items-center gap-1.5">
              <Brain className="w-4 h-4 text-indigo-500" />
              Tính Chọn lọc & Thích nghi
            </h5>
            <p className="leading-relaxed">
              Các giải pháp tồi hơn bị loại dần qua mỗi chu kỳ sinh học. Các giải pháp tốt hơn liên tục được giữ lại và tổ hợp thành thế hệ rực rỡ hơn.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-slate-700 flex items-center gap-1.5">
              <GitMerge className="w-4 h-4 text-emerald-500" />
              Lai ghép có trật tự (Ordered OX)
            </h5>
            <p className="leading-relaxed">
              Trong bài toán người bán hàng, lai ghép thông thường có thể tạo ra lộ trình trùng lặp. Bài toán này sử dụng phép Lai ghép Có Thứ Tự (OX) đảm bảo cấu trúc hành trình chu trình hợp lệ.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-slate-700 flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-rose-450" />
              Trực quan hóa giáo dục
            </h5>
            <p className="leading-relaxed">
              Mô phỏng viết hoàn toàn bằng TypeScript và React 19 hiệu năng cao, cho phép theo dõi quá trình hội tụ tối ưu từng phần nghìn giây.
            </p>
          </div>
        </footer>
        
        <div className="text-center text-[10px] text-slate-400 font-mono pt-4">
          Mô phỏng Tiến Hóa Giải Thuật Di Truyền © 2026. Made with Google AI Studio.
        </div>

      </div>
    </div>
  );
}
