/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Dna, 
  RotateCcw, 
  Award, 
  Heart, 
  Sparkles, 
  HelpCircle, 
  ChevronRight, 
  Info, 
  Search, 
  Shuffle 
} from "lucide-react";

interface StepDetail {
  id: string;
  title: string;
  icon: any;
  shortDesc: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
  example: string;
  tips: string;
}

const steps: StepDetail[] = [
  {
    id: "init",
    title: "1. Khởi tạo (Initialization)",
    icon: Shuffle,
    shortDesc: "Tạo ngẫu nhiên quần thể thế hệ đầu tiên.",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50/50 dark:bg-blue-950/20",
    borderColor: "border-blue-200 dark:border-blue-900",
    description: "Giải thuật khởi đầu bằng cách tạo ra một tập hợp các cá thể ngẫu nhiên (gọi là quần thể). Mỗi cá thể mang một bộ 'nhiễm sắc thể' đại diện cho một cách giải quyết tiềm năng cho bài toán.",
    example: "Trong bài toán Khỉ gõ chữ, mỗi cá thể là một chuỗi ký tự ngẫu nhiên như 'x%qW d9v!'. Trong bài toán Người bán hàng (TSP), mỗi cá thể là một lộ trình đi qua các thành phố được xáo trộn ngẫu nhiên.",
    tips: "Kích thước quần thể (Population Size) rất quan trọng: Quá nhỏ sẽ thiếu sự đa dạng gen, quá lớn sẽ làm chậm tốc độ tính toán đáng kể."
  },
  {
    id: "fitness",
    title: "2. Hàm thích nghi (Fitness Evaluation)",
    icon: Award,
    shortDesc: "Đánh giá chất lượng của từng cá thể.",
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50/50 dark:bg-emerald-950/20",
    borderColor: "border-emerald-200 dark:border-emerald-900",
    description: "Chúng ta cần chấm điểm xem mỗi giải pháp tốt đến mức nào bằng 'Hàm Thích Nghi' (Fitness Function). Chỉ số thích nghi càng cao thể hiện cá thể đó càng ưu tú và có nhiều cơ hội sống sót, sinh sản ở thế hệ tiếp theo.",
    example: "Khỉ gõ chữ: Tỉ lệ phần trăm các chữ cái trùng khớp chính xác vị trí với câu gốc. TSP: Nghịch đảo của tổng quãng đường di chuyển (quãng đường càng ngắn thì fitness càng cao).",
    tips: "Thiết kế hàm fitness chính xác là chìa khóa quyết định giải thuật di truyền thành công hay thất bại vì nó định hướng cả quá trình tiến hóa."
  },
  {
    id: "selection",
    title: "3. Chọn lọc tự nhiên (Selection)",
    icon: Heart,
    shortDesc: "Ưu tiên chọn các cá thể tốt để làm bố mẹ.",
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50/50 dark:bg-amber-950/20",
    borderColor: "border-amber-200 dark:border-amber-900",
    description: "Chọn lọc tự nhiên đào thải những cá thể yếu và giữ lại những cá thể khỏe mạnh. Các cá thể có độ thích nghi cao sẽ có xác suất lớn hơn để được chọn làm 'bố mẹ' để truyền lại dòng máu của mình.",
    example: "Hai phương pháp phổ biến: 1) Vòng quay Roulette (Roulette Wheel Selection): Tỷ lệ diện tích tương thích độ thích nghi thiết lập khả năng chọn. 2) Đấu loại (Tournament Selection): Chọn ngẫu nhiên vài cá thể rồi lấy con giỏi nhất.",
    tips: "Tinh hoa (Elitism): Giữ lại trực tiếp 2-5% cá thể xuất sắc nhất thế hệ cũ chuyển thẳng sang thế hệ mới mà không qua lai ghép để tránh thất lạc gen tốt."
  },
  {
    id: "crossover",
    title: "4. Lai ghép (Crossover / Recombination)",
    icon: Dna,
    shortDesc: "Kết hợp gen bố mẹ tạo ra thế hệ con mới.",
    color: "text-indigo-600 dark:text-indigo-400",
    bgColor: "bg-indigo-50/50 dark:bg-indigo-950/20",
    borderColor: "border-indigo-200 dark:border-indigo-900",
    description: "Đây là giai đoạn tạo ra sự đột phá. Bằng cách trao đổi chéo các đoạn mã gen giữa bố và mẹ, giải thuật tạo ra các cá thể con thừa hưởng các đặc điểm xuất sắc từ cả hai phía, với hy vọng tạo ra tổ hợp ưu tú hơn.",
    example: "Lai điểm phân cắt (Single-point): Cắt nửa chuỗi chữ cái từ bố kết hợp nửa từ mẹ. Đối với TSP, dùng Lai ghép có thứ tự (Ordered Crossover) để tránh lặp thành phố.",
    tips: "Tỉ lệ lai ghép (Crossover Rate) thường đặt cao (80% - 95%) nhằm đảm bảo thế hệ sau liên tục được tái tổ hợp thừa hưởng gen tốt."
  },
  {
    id: "mutation",
    title: "5. Đột biến (Mutation)",
    icon: Sparkles,
    shortDesc: "Thay đổi ngẫu nhiên gen tránh bẫy tối ưu cục bộ.",
    color: "text-rose-600 dark:text-rose-400",
    bgColor: "bg-rose-50/50 dark:bg-rose-950/20",
    borderColor: "border-rose-200 dark:border-rose-900",
    description: "Đột biến mô phỏng lỗi sao chép sinh học ngẫu nhiên. Nó thay đổi một số ít gen của cá thể con một cách ngẫu nhiên. Đột biến mang lại những đặc tính hoàn toàn mới chưa từng xuất hiện ở bố mẹ, giúp thuật toán thoát khỏi vùng tối ưu cục bộ.",
    example: "Khỉ gõ chữ: Đổi một ký tự ngẫu nhiên thành ký tự khác. TSP: Hoán đổi vị trí (Swap) ngẫu nhiên hai thành phố trên lộ trình.",
    tips: "Tỉ lệ đột biến (Mutation Rate) cần giữ ở mức rất thấp (1% - 3%). Quá cao sẽ phá nát gen tốt khiến thuật toán thành dò tìm ngẫu nhiên vô hướng."
  }
];

export default function ExplanationPanel() {
  const [activeStep, setActiveStep] = useState<string>("init");
  const selectedStep = steps.find(s => s.id === activeStep) || steps[0];

  return (
    <div className="space-y-8" id="explanation-panel">
      {/* Introduction Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl shrink-0">
            <Dna className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Giải thuật Di truyền (Genetic Algorithm) là gì?
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base">
              Giải thuật Di truyền (GA) là một kỹ thuật tìm kiếm và tối ưu hóa trong khoa học máy tính, 
              lấy cảm hứng từ <strong>Thuyết tiến hóa của Charles Darwin</strong>. 
              Thuật toán mô phỏng quá trình chọn lọc tự nhiên, lai ghép di truyền và đột biến gen qua nhiều thế hệ 
              để tìm ra lời giải tốt nhất cho các bài toán cực kỳ phức tạp mà các phương pháp truyền thống mất quá nhiều thời gian giải quyết.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">DNA</div>
            <div>
              <p className="font-semibold text-xs text-slate-800 dark:text-slate-200">Nhiễm sắc thể / NST</p>
              <p className="text-xxs text-slate-500">Chuỗi đại diện cho lời giải bài toán</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">GEN</div>
            <div>
              <p className="font-semibold text-xs text-slate-800 dark:text-slate-200 font-sans">Gen / Gene</p>
              <p className="text-xxs text-slate-500">Thành phần cấu tạo nên NST (chữ cái, tp)</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">FIT</div>
            <div>
              <p className="font-semibold text-xs text-slate-800 dark:text-slate-200">Độ thích nghi / Fitness</p>
              <p className="text-xxs text-slate-500 font-sans">Điểm số thể hiện chất lượng lời giải</p>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Evolutionary Steps Interactive Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Step selection navigation */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-3">
            Năm bước của chu trình tiến hóa
          </h3>
          <div className="space-y-2">
            {steps.map((step) => {
              const StepIcon = step.icon;
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  id={`btn-step-${step.id}`}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start gap-4 ${
                    isActive
                      ? `bg-white dark:bg-slate-900 ${step.borderColor} shadow-md shadow-slate-100/40 dark:shadow-none ring-2 ring-indigo-500/10`
                      : "bg-slate-50/50 hover:bg-white dark:bg-slate-955/20 dark:hover:bg-slate-900 border-transparent hover:border-slate-200 dark:hover:border-slate-800"
                  }`}
                >
                  <div className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${isActive ? step.bgColor + " " + step.color : "bg-white dark:bg-slate-800 text-slate-400"}`}>
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className={`font-semibold text-sm ${isActive ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"}`}>
                        {step.title}
                      </p>
                      {isActive && <ChevronRight className="w-4 h-4 text-slate-400" />}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                      {step.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Step details with animation */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedStep.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm h-full flex flex-col justify-between"
              id="step-details-container"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-2xl ${selectedStep.bgColor} ${selectedStep.color}`}>
                    <selectedStep.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    {selectedStep.title}
                  </h4>
                </div>

                <div className="space-y-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Nguyên lý hoạt động:</span>
                    <p className="mt-1">{selectedStep.description}</p>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-950/45 rounded-2xl border border-slate-150/40 dark:border-slate-800">
                    <p className="font-semibold text-xs text-slate-800 dark:text-slate-200 flex items-center gap-1.5 mb-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
                      Ví dụ minh họa thực tế:
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                      {selectedStep.example}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-amber-700 dark:text-amber-300 bg-amber-50/50 dark:bg-amber-950/15 p-4 rounded-2xl border border-amber-100/40 dark:border-amber-950/50">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                    <div>
                      <span className="font-bold">Mẹo thực tế / Lưu ý điều chỉnh parameters:</span>
                      <p className="mt-1">{selectedStep.tips}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Graphical representation for visually showing Selection, Crossover, Mutation */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-center">
                {selectedStep.id === "init" && (
                  <div className="w-full max-w-sm flex flex-col gap-2 font-mono text-xxs text-slate-450">
                    <p className="text-center font-sans text-xs text-slate-500 mb-1">Mô phỏng 3 NST ngẫu nhiên khởi tạo:</p>
                    <div className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex gap-1">
                        <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded font-bold">A</span>
                        <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded font-bold">K</span>
                        <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded font-bold">2</span>
                        <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded font-bold">p</span>
                        <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded font-bold">@</span>
                      </div>
                      <span className="text-slate-400">(Cá thể 1)</span>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex gap-1">
                        <span className="px-1.5 py-0.5 bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300 rounded font-bold">m</span>
                        <span className="px-1.5 py-0.5 bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300 rounded font-bold">9</span>
                        <span className="px-1.5 py-0.5 bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300 rounded font-bold">L</span>
                        <span className="px-1.5 py-0.5 bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300 rounded font-bold">x</span>
                        <span className="px-1.5 py-0.5 bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300 rounded font-bold">#</span>
                      </div>
                      <span className="text-slate-400">(Cá thể 2)</span>
                    </div>
                  </div>
                )}

                {selectedStep.id === "fitness" && (
                  <div className="w-full max-w-sm flex flex-col gap-2 font-sans text-xs">
                    <p className="text-center text-slate-500 mb-1">So sánh hàm Fitness (Mục tiêu: <span className="font-mono text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 font-bold px-1 rounded">HELLO</span>)</p>
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-950/45 rounded-xl border border-slate-150">
                      <span className="font-mono tracking-widest font-bold text-slate-800 dark:text-slate-200">H E <span className="text-red-500 animate-pulse">X L</span> O</span>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-xxs rounded-full font-mono">Fit: 60%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-950/45 rounded-xl border border-slate-150">
                      <span className="font-mono tracking-widest font-bold text-slate-800 dark:text-slate-200">H E L L O</span>
                      <span className="px-2 py-0.5 bg-amber-500 text-white font-bold text-xxs rounded-full font-mono">Fit: 100% ⭐</span>
                    </div>
                  </div>
                )}

                {selectedStep.id === "selection" && (
                  <div className="w-full max-w-sm text-center">
                    <div className="mx-auto w-32 h-32 rounded-full border-4 border-slate-200 dark:border-slate-800 relative overflow-hidden flex items-center justify-center bg-slate-50">
                      <div className="absolute top-0 left-0 w-full h-full border-r-[60px] border-emerald-500 opacity-80 rotate-45 transform origin-center"></div>
                      <div className="absolute top-0 left-0 w-full h-full border-b-[50px] border-amber-500 opacity-60 -rotate-12 transform origin-center"></div>
                      <div className="absolute z-10 bg-white dark:bg-slate-950 px-2 py-1 rounded-full shadow-md text-xxs font-bold text-slate-700 dark:text-slate-300">
                        ROULETTE WHEEL
                      </div>
                    </div>
                    <p className="text-xxs text-slate-500 mt-2 font-sans">NST khỏe chiếm diện tích vòng xoay lớn hơn, tăng cơ hội được kim quay chọn</p>
                  </div>
                )}

                {selectedStep.id === "crossover" && (
                  <div className="w-full max-w-xs flex flex-col gap-2 font-mono text-center text-xs">
                    <div className="flex justify-between text-xxs text-slate-505">
                      <span>Bố (NST A): <strong className="text-blue-500">AAAAA</strong></span>
                      <span>Mẹ (NST B): <strong className="text-pink-500">BBBBB</strong></span>
                    </div>
                    <div className="flex gap-2 items-center justify-center py-2 bg-slate-50 dark:bg-slate-950/50 rounded-xl">
                      <div className="flex font-bold">
                        <span className="text-blue-550 border-b-2 border-blue-400 px-1">A</span>
                        <span className="text-blue-550 border-b-2 border-blue-400 px-1">A</span>
                        <span className="text-blue-550 border-b-2 border-blue-400 px-1">A</span>
                        <span className="text-pink-500 border-b-2 border-pink-400 px-1">B</span>
                        <span className="text-pink-500 border-b-2 border-pink-400 px-1">B</span>
                      </div>
                      <span className="text-slate-400 font-sans text-xxs">=&gt; Con ghép lai (60% Bố, 40% Mẹ)</span>
                    </div>
                  </div>
                )}

                {selectedStep.id === "mutation" && (
                  <div className="w-full max-w-sm flex items-center justify-around font-mono text-xs">
                    <div className="p-2 border border-slate-200 dark:border-slate-800 rounded bg-slate-50">
                      G I A I
                    </div>
                    <span className="text-indigo-500 text-lg font-bold">→ Đột biến →</span>
                    <div className="p-2 border border-rose-400 rounded bg-rose-50 text-rose-700 font-bold dark:bg-rose-950/40 dark:text-rose-300 flex items-center gap-1">
                      G <span className="bg-rose-500 text-white px-1 rounded animate-bounce">O</span> A I
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
