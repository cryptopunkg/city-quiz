/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { 
  Compass, 
  ChevronRight, 
  ChevronLeft,
  RotateCcw, 
  Share2, 
  MapPin, 
  Sparkles,
  Zap,
  Droplets,
  Flame,
  Trees,
  Mountain,
  Loader2,
  X,
  MessageCircle,
  Smartphone,
  Globe,
  Camera,
  ShoppingBag
} from 'lucide-react';
import { QUESTIONS } from './constants';
import { getDetailedResult, CITY_IMAGES } from './data/results';
import { Element, Scores, DetailedResult } from './types';

const ELEMENT_ICONS: Record<Element, any> = {
  [Element.Metal]: Zap,
  [Element.Wood]: Trees,
  [Element.Water]: Droplets,
  [Element.Fire]: Flame,
  [Element.Earth]: Mountain,
};

const ELEMENT_COLORS: Record<Element, string> = {
  [Element.Metal]: 'text-zinc-500 bg-zinc-50 border-zinc-200 fill-zinc-500',
  [Element.Wood]: 'text-emerald-600 bg-emerald-50 border-emerald-200 fill-emerald-600',
  [Element.Water]: 'text-blue-500 bg-blue-50 border-blue-200 fill-blue-500',
  [Element.Fire]: 'text-orange-500 bg-orange-50 border-orange-200 fill-orange-500',
  [Element.Earth]: 'text-amber-700 bg-amber-50 border-amber-200 fill-amber-700',
};

// Robust version for animated emojis
const AnimatedText = ({ text }: { text: string }) => {
  const emojiRegex = /(\p{Emoji_Presentation}|\p{Emoji}\uFE0F)/gu;
  const parts = text.split(emojiRegex);
  
  return (
    <span>
      {parts.map((part, i) => {
        if (emojiRegex.test(part)) {
          return (
            <motion.span
              key={i}
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                delay: i * 0.1
              }}
              className="inline-block mx-0.5"
            >
              {part}
            </motion.span>
          );
        }
        return part;
      })}
    </span>
  );
};

const SHARE_PLATFORMS = [
  { name: '微信', icon: MessageCircle, color: 'bg-[#07C160]' },
  { name: 'QQ', icon: Smartphone, color: 'bg-[#12B7F5]' },
  { name: '小红书', icon: Camera, color: 'bg-[#FF2442]' },
  { name: '微博', icon: Globe, color: 'bg-[#E6162D]' },
  { name: '闲鱼', icon: ShoppingBag, color: 'bg-[#FFDA00]' },
  { name: '抖音', icon: Smartphone, color: 'bg-[#000000]' },
  { name: '快手', icon: Smartphone, color: 'bg-[#FF4500]' },
];

export default function App() {
  const [step, setStep] = useState<'start' | 'quiz' | 'loading' | 'result'>('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [scores, setScores] = useState<Scores>({
    [Element.Metal]: 0,
    [Element.Wood]: 0,
    [Element.Water]: 0,
    [Element.Fire]: 0,
    [Element.Earth]: 0,
  });
  const [detailedResult, setDetailedResult] = useState<DetailedResult | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [history, setHistory] = useState<Scores[]>([]);

  const handleAnswer = (element: Element) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    setHistory(prev => [...prev, { ...scores }]);
    setScores(prev => ({
      ...prev,
      [element]: prev[element] + 1
    }));

    setTimeout(() => {
      if (currentIndex < QUESTIONS.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setIsTransitioning(false);
      } else {
        startLoading();
      }
    }, 100); // Small delay to prevent rapid double-clicks
  };

  const handleBack = () => {
    if (currentIndex > 0 && !isTransitioning) {
      const lastScores = history[history.length - 1];
      setScores(lastScores);
      setHistory(prev => prev.slice(0, -1));
      setCurrentIndex(prev => prev - 1);
    }
  };

  const startLoading = () => {
    setStep('loading');
    setIsTransitioning(false);
    
    // Fixed 3.2s loading time
    setTimeout(() => {
      const elements = Object.entries(scores) as [Element, number][];
      const values = elements.map(e => e[1]);
      const maxVal = Math.max(...values);
      const minVal = Math.min(...values);
      
      let baseKey = '五行均衡';
      if (maxVal - minVal > 2) {
        const dominant = elements.reduce((a, b) => a[1] > b[1] ? a : b)[0];
        const missing = elements.reduce((a, b) => a[1] < b[1] ? a : b)[0];
        baseKey = `${dominant}旺${missing}缺`;
      }

      setDetailedResult(getDetailedResult(baseKey));
      setStep('result');
    }, 3200);
  };

  const resetQuiz = () => {
    setScores({
      [Element.Metal]: 0,
      [Element.Wood]: 0,
      [Element.Water]: 0,
      [Element.Fire]: 0,
      [Element.Earth]: 0,
    });
    setCurrentIndex(0);
    setHistory([]);
    setDetailedResult(null);
    setStep('start');
  };

  // Sorted scores for visualization
  const sortedScores = useMemo(() => {
    return (Object.entries(scores) as [Element, number][])
      .sort((a, b) => b[1] - a[1]);
  }, [scores]);

  return (
    <div className="min-h-screen bg-[#f5f2ed] text-[#1a1a1a] font-sans selection:bg-orange-200">
      <AnimatePresence mode="wait">
        {step === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto px-6 py-20 flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mb-8 shadow-lg shadow-orange-200">
              <Compass className="text-white w-10 h-10" />
            </div>
            <h1 className="text-5xl font-serif font-bold mb-6 tracking-tight">
              五行择城
            </h1>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              基于五行能量场与生活性格侧写<br />
              为你寻找最适合定居的中国城市
            </p>
            <button
              onClick={() => setStep('quiz')}
              className="group relative px-12 py-4 bg-[#1a1a1a] text-white rounded-full font-medium overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                开始测试 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <p className="mt-8 text-sm text-gray-400">
              共 30 题 · 约需 3 分钟
            </p>
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-xl mx-auto px-6 py-12"
          >
            <div className="mb-12">
              <div className="flex justify-between items-end mb-4">
                <div className="flex items-center gap-4">
                  {currentIndex > 0 && (
                    <button 
                      onClick={handleBack}
                      className="p-2 rounded-full hover:bg-gray-200 transition-colors flex items-center gap-1 text-gray-500 text-sm font-medium"
                    >
                      <ChevronLeft className="w-4 h-4" /> 返回
                    </button>
                  )}
                  <span className="text-sm font-mono text-gray-400 uppercase tracking-widest">
                    Question {currentIndex + 1} / {QUESTIONS.length}
                  </span>
                </div>
              </div>
              <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-orange-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIndex + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="bg-white rounded-3xl p-8 shadow-xl shadow-black/5 border border-black/5"
              >
                <h2 className="text-2xl font-medium mb-8 leading-snug">
                  {QUESTIONS[currentIndex].text}
                </h2>
                <div className="space-y-3">
                  {QUESTIONS[currentIndex].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(option.element)}
                      className="w-full text-left p-5 rounded-2xl border border-gray-100 hover:border-orange-200 hover:bg-orange-50/50 transition-all active:scale-[0.98] group flex items-center justify-between"
                    >
                      <span className="text-lg text-gray-700 group-hover:text-orange-900">
                        {option.text}
                      </span>
                      <div className="w-6 h-6 rounded-full border-2 border-gray-200 group-hover:border-orange-500 group-hover:bg-orange-500 transition-all flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100" />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

        {step === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#f5f2ed] z-50 flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="relative w-32 h-32 mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-orange-100 border-t-orange-500 rounded-full"
              />
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Compass className="w-12 h-12 text-orange-500" />
              </motion.div>
            </div>
            <h2 className="text-3xl font-serif font-bold mb-4">正在为你推演天命...</h2>
            <p className="text-gray-500 max-w-md">
              正在根据您的五行能量场进行深度匹配，请稍候。
            </p>
            <div className="mt-8 w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 3.2, ease: "linear" }}
                className="h-full bg-orange-500"
              />
            </div>
          </motion.div>
        )}

        {step === 'result' && detailedResult && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto px-6 py-12"
          >
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/10 border border-black/5">
              {/* Result Header */}
              <div className="bg-[#1a1a1a] text-white p-12 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                  <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(255,255,255,0.2)_0%,transparent_70%)] animate-pulse" />
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/20 text-xs uppercase tracking-widest mb-6"
                >
                  <Sparkles className="w-3 h-3" /> 深度推演报告
                </motion.div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 leading-tight">
                  {detailedResult.title}
                </h2>
              </div>

              {/* Analysis Content */}
              <div className="p-8 md:p-16 space-y-20">
                <section>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-orange-500" />
                    </div>
                    <h3 className="text-2xl font-bold font-serif">五行能量深度解读</h3>
                  </div>
                  <div className="text-gray-600 leading-relaxed text-lg space-y-4">
                    {detailedResult.elementAnalysis.split('\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </section>

                <section>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center">
                      <Trees className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold font-serif">性格全景画像</h3>
                  </div>
                  <div className="grid gap-6">
                    {detailedResult.personalityAnalysis.points.map((point, i) => {
                      return (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="p-6 rounded-3xl bg-gray-50 border border-gray-100 group hover:bg-white hover:shadow-lg transition-all"
                        >
                          <div className="flex items-start gap-6">
                            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-3xl group-hover:scale-125 group-hover:rotate-12 transition-transform">
                              {point.emoji}
                            </div>
                            <p className="text-gray-700 leading-relaxed text-lg">
                              <AnimatedText text={point.text} />
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                  <p className="mt-8 text-gray-500 italic text-center text-lg">
                    {detailedResult.personalityAnalysis.summary}
                  </p>
                </section>

                <section>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-500" />
                    </div>
                    <h3 className="text-2xl font-bold font-serif">天命之城匹配建议</h3>
                  </div>
                  
                  <div className="space-y-12">
                    {detailedResult.recommendations.map((city, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + idx * 0.1 }}
                        className={`p-8 md:p-12 rounded-[3rem] border-2 relative overflow-hidden group ${
                          city.type === 'primary' 
                            ? 'border-orange-200 bg-orange-50/20' 
                            : 'border-gray-100 bg-gray-50/20'
                        }`}
                      >
                        {/* City Background Image */}
                        <div 
                          className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity pointer-events-none"
                          style={{ 
                            backgroundImage: `url(${CITY_IMAGES[city.name] || CITY_IMAGES[city.name.trim()] || `https://picsum.photos/seed/${encodeURIComponent(city.name)}/1200/800`})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                          }}
                        />
                        {/* Subtle white overlay to ensure text readability */}
                        <div className="absolute inset-0 bg-white/40 pointer-events-none" />
                        
                        {city.type === 'primary' && (
                          <div className="absolute top-0 right-0 bg-orange-500 text-white px-8 py-2 rounded-bl-3xl text-sm font-bold tracking-widest uppercase z-10">
                            最佳契合
                          </div>
                        )}
                        <div className="flex flex-col md:flex-row md:items-end gap-6 mb-8 relative z-10">
                          <h4 className="text-4xl md:text-6xl font-serif font-black text-[#1a1a1a]">
                            {city.name}
                          </h4>
                          <span className="text-gray-400 font-mono uppercase tracking-widest mb-2">
                            {city.type === 'primary' ? 'Primary Choice' : city.type === 'secondary' ? 'Secondary Path' : 'Alternative Option'}
                          </span>
                        </div>
                        <div className="text-gray-700 leading-relaxed text-lg space-y-6 relative z-10 font-medium">
                          {city.reason.split('\n').map((para, i) => (
                            <p key={i}>
                              <AnimatedText text={para} />
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* Score Breakdown Visualization - ENHANCED */}
                <section className="pt-12 border-t border-gray-100">
                   <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-16 text-center">
                    五行能量场分布图 (按强度排序)
                  </h3>
                  <div className="flex justify-around items-end h-80 gap-6 max-w-3xl mx-auto px-4">
                    {sortedScores.map(([el, score]) => {
                      const Icon = ELEMENT_ICONS[el];
                      const height = Math.max((score / 30) * 100, 15);
                      // Scale icon size and color depth based on score
                      const iconScale = 0.8 + (score / 30) * 0.8;
                      const opacity = 0.3 + (score / 30) * 0.7;
                      
                      return (
                        <div key={el} className="flex flex-col items-center flex-1 group relative">
                          {/* Floating Score */}
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute -top-14 text-2xl font-black font-mono text-gray-200 group-hover:text-orange-500 transition-colors"
                          >
                            {score}
                          </motion.div>

                          <div className="relative w-full flex flex-col items-center">
                            {/* The Bar */}
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              style={{ opacity }}
                              className={`w-full max-w-[70px] rounded-3xl relative overflow-hidden transition-all group-hover:scale-110 shadow-xl ${ELEMENT_COLORS[el].split(' ')[1]} border-2 ${ELEMENT_COLORS[el].split(' ')[2]}`}
                            >
                              {/* Animated Fill Pattern */}
                              <div className="absolute inset-0 opacity-10 flex flex-col gap-4 p-3">
                                {[...Array(6)].map((_, i) => (
                                  <Icon key={i} className={`w-full h-auto ${ELEMENT_COLORS[el].split(' ')[4]}`} />
                                ))}
                              </div>
                              
                              {/* Glow effect for high scores */}
                              {score >= 10 && (
                                <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent animate-pulse" />
                              )}
                            </motion.div>
                          </div>

                          {/* Icon Button - Scaled */}
                          <motion.div 
                            whileHover={{ rotate: 360, scale: 1.2 }}
                            style={{ scale: iconScale }}
                            className={`mt-8 p-5 rounded-[2rem] border-2 shadow-md transition-all ${ELEMENT_COLORS[el].split(' ').slice(0, 3).join(' ')}`}
                          >
                            <Icon className="w-10 h-10" />
                          </motion.div>
                          
                          <span className="text-xl mt-4 font-bold font-serif">{el}</span>
                          <span className="text-[10px] uppercase tracking-tighter text-gray-400 font-mono">Element</span>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <div className="flex flex-col sm:flex-row gap-4 pt-12">
                  <button
                    onClick={resetQuiz}
                    className="flex-1 flex items-center justify-center gap-2 px-8 py-5 rounded-3xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200 transition-all active:scale-95"
                  >
                    <RotateCcw className="w-5 h-5" /> 重新推演
                  </button>
                  <button
                    className="flex-1 flex items-center justify-center gap-2 px-8 py-5 rounded-3xl bg-[#1a1a1a] text-white font-bold hover:bg-black transition-all active:scale-95 shadow-xl shadow-black/10"
                    onClick={() => setShowShareModal(true)}
                  >
                    <Share2 className="w-5 h-5" /> 分享结果
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-md p-8 relative"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowShareModal(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <h3 className="text-2xl font-serif font-bold mb-8 text-center">分享至社交平台</h3>
              <div className="grid grid-cols-4 gap-6">
                {SHARE_PLATFORMS.map((platform) => (
                  <button
                    key={platform.name}
                    className="flex flex-col items-center gap-3 group"
                    onClick={() => {
                      alert(`正在跳转至 ${platform.name}...`);
                      setShowShareModal(false);
                    }}
                  >
                    <div className={`w-14 h-14 rounded-2xl ${platform.color} flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110 group-active:scale-90`}>
                      <platform.icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-medium text-gray-500">{platform.name}</span>
                  </button>
                ))}
              </div>
              <div className="mt-10 pt-8 border-t border-gray-100">
                <button 
                  className="w-full py-4 rounded-2xl bg-gray-50 text-gray-500 font-medium hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert('链接已复制到剪贴板');
                  }}
                >
                  复制链接
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
