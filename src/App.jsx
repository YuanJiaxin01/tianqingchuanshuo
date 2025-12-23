import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, MapPin, Info, Flame, Wind, RotateCcw, ChevronDown, Award, ImageOff } from 'lucide-react';

/**
 * THEME CONFIGURATION
 * Song Dynasty Aesthetic Palette
 */
const THEME = {
  colors: {
    tianqing: '#7D929F', // 天青 (Azure)
    xianghui: '#B6AFA9', // 香灰 (Incense Ash)
    zheshi: '#4A3B32',   // 赭石 (Spur Brown)
    roufen: '#D4B4A3',   // 肉粉 (Silk Red/Functional)
    yubai: '#E8E6E3',    // 玉白 (Off-white background)
    black: '#1a1a1a'
  },
  fonts: {
    serif: '"Noto Serif SC", "Songti SC", "SimSun", serif',
    sans: '"Noto Sans SC", "PingFang SC", sans-serif'
  }
};

/**
 * COMPONENT: Navigation
 */
const Navigation = ({ activeAct }) => (
  <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center mix-blend-difference text-white opacity-90">
    <div className="text-xl font-bold tracking-widest" style={{ fontFamily: THEME.fonts.serif }}>
      天青传说
    </div>
    <div className="hidden md:flex space-x-8 text-sm tracking-widest font-light">
      <span className={activeAct === 0 ? 'border-b border-white pb-1' : 'opacity-60'}>序 · 缘起</span>
      <span className={activeAct === 1 ? 'border-b border-white pb-1' : 'opacity-60'}>壹 · 探秘</span>
      <span className={activeAct === 2 ? 'border-b border-white pb-1' : 'opacity-60'}>贰 · 炼真</span>
      <span className={activeAct === 3 ? 'border-b border-white pb-1' : 'opacity-60'}>叁 · 传承</span>
    </div>
  </nav>
);

/**
 * COMPONENT: Act 1 - The Mystery
 */
const Act1Discovery = () => {
  const [foundShard, setFoundShard] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden" 
      style={{ backgroundColor: '#D9D3CD' }}>
      
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle, #4A3B32 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>

      <div className="max-w-4xl w-full px-6 z-10 flex flex-col md:flex-row gap-12 items-center">
        
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl font-light text-[#4A3B32]" style={{ fontFamily: THEME.fonts.serif }}>
            壹 · 尘封的地层
          </h2>
          <div className="h-1 w-12 bg-[#7D929F]"></div>
          <p className="text-[#4A3B32] leading-loose text-justify opacity-80" style={{ fontFamily: THEME.fonts.sans }}>
            1987年，宝丰清凉寺。在这片看似普通的麦田之下，沉睡着北宋皇家的秘密。
            <br/><br/>
            作为数字考古队员，你需要根据<span className="font-bold border-b border-[#4A3B32]">陈万里</span>先生留下的线索，
            在IV区T19探方中，寻找那一片失落的"天青色"。
          </p>
          <div className="flex items-center gap-2 text-sm text-[#7D929F] animate-pulse">
             <MapPin size={16} />
             <span>尝试点击右侧土层中的异常点</span>
          </div>
        </div>

        <div className="md:w-1/2 relative h-96 w-full bg-[#C7Beb6] rounded-sm shadow-inner border-4 border-white overflow-hidden cursor-crosshair group">
            <div className="absolute top-0 w-full h-1/4 bg-[#8B7E74] flex items-center justify-center text-white/20 text-xs">现代耕土层</div>
            <div className="absolute top-1/4 w-full h-1/4 bg-[#7A6B61] flex items-center justify-center text-white/20 text-xs">金元文化层</div>
            <div className="absolute top-2/4 w-full h-1/4 bg-[#695A50] flex items-center justify-center text-white/20 text-xs">宋代文化层 (关键层)</div>
            <div className="absolute bottom-0 w-full h-1/4 bg-[#584940] flex items-center justify-center text-white/20 text-xs">生土层</div>

            {!foundShard ? (
              <button 
                onClick={() => { setFoundShard(true); setShowInfo(true); }}
                className="absolute top-[60%] left-[45%] w-12 h-12 rounded-full hover:bg-white/20 flex items-center justify-center transition-all duration-500 animate-bounce"
                title="点击挖掘"
              >
                <Sparkles className="text-[#7D929F] opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ) : (
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm transition-all duration-700">
                <div className="w-32 h-32 bg-[#7D929F] rounded-full shadow-[0_0_30px_rgba(125,146,159,0.6)] mb-4 animate-pulse flex items-center justify-center text-white">
                    <span style={{ fontFamily: THEME.fonts.serif }}>天青残片</span>
                </div>
                <h3 className="text-xl text-white mb-2" style={{ fontFamily: THEME.fonts.serif }}>发现：汝窑天青釉洗残片</h3>
                <p className="text-sm text-gray-300">
                  器身满釉，裹足支烧，釉色莹润如玉。这正是寻找已久的御用汝瓷特征。
                </p>
              </div>
            )}
        </div>
      </div>
    </section>
  );
};

/**
 * COMPONENT: Act 2 - The Alchemy of Fire
 */
const Act2Creation = ({ onComplete }) => {
  const [temperature, setTemperature] = useState(200);
  const [atmosphere, setAtmosphere] = useState('oxidation');
  const [isFiring, setIsFiring] = useState(false);
  const [result, setResult] = useState(null);
  
  useEffect(() => {
    let interval;
    if (isFiring) {
      interval = setInterval(() => {
        setTemperature(prev => {
          if (prev >= 1300) return 1300;
          return prev + 5;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isFiring]);

  useEffect(() => {
    if (isFiring && temperature >= 1300) {
      setIsFiring(false);
      finishFiring(1300);
    }
  }, [temperature, isFiring]);

  const finishFiring = (finalTemp) => {
    if (finalTemp >= 1190 && finalTemp <= 1260 && atmosphere === 'reduction') {
      setResult('success');
      onComplete('Master');
    } else if (atmosphere === 'oxidation') {
      setResult('failed_atm');
      onComplete('Apprentice');
    } else {
      setResult('failed_temp');
      onComplete('Novice');
    }
  };

  const toggleFiring = () => {
    if (result) {
      setTemperature(200);
      setResult(null);
      setIsFiring(true);
    } else if (isFiring) {
      setIsFiring(false);
      finishFiring(temperature);
    } else {
      setIsFiring(true);
    }
  };

  const getKilnColor = () => {
    if (result === 'success') return '#7D929F';
    if (result === 'failed_atm') return '#8FA68E';
    if (result === 'failed_temp') return '#B6AFA9';
    
    if (temperature < 600) return '#4A3B32'; 
    if (temperature < 900) return '#FF4500'; 
    if (temperature < 1100) return '#FF8C00'; 
    if (temperature < 1200) return '#FFD700'; 
    return '#E0FFFF'; 
  };

  return (
    <section className="relative min-h-screen w-full bg-[#1a1a1a] text-[#E8E6E3] flex flex-col items-center justify-center p-6">
      <div className="absolute top-20 left-0 w-full text-center opacity-30 pointer-events-none">
        <h2 className="text-8xl font-black text-[#2a2a2a]">FIRE</h2>
      </div>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 z-10">
        
        <div className="flex flex-col items-center justify-center">
           <div className="relative w-64 h-80 rounded-t-full border-b-8 border-[#4A3B32] transition-all duration-1000 ease-in-out shadow-2xl overflow-hidden"
                style={{ 
                  backgroundColor: getKilnColor(),
                  boxShadow: isFiring ? `0 0 ${temperature/20}px ${getKilnColor()}` : 'none'
                }}>
              <div className="absolute inset-0 opacity-20 mix-blend-multiply"
                   style={{ 
                     backgroundImage: 'url("https://www.transparenttextures.com/patterns/cracked-ground.png")',
                     display: result ? 'block' : 'none'
                   }}>
              </div>
              {isFiring && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent animate-pulse"></div>
              )}
              {result && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-black/50 px-4 py-2 rounded text-white font-serif">
                    {result === 'success' ? '天青·神品' : result === 'failed_atm' ? '豆青·普品' : '烧制失败'}
                  </span>
                </div>
              )}
           </div>
           <div className="mt-8 text-center space-y-2">
             <h3 className="text-2xl font-serif tracking-widest">御窑工坊</h3>
             <p className="text-sm text-gray-500">当前炉温: <span className="text-xl font-mono">{temperature}°C</span></p>
           </div>
        </div>

        <div className="flex flex-col justify-center space-y-10 bg-[#2a2a2a] p-8 rounded-sm border border-[#4A3B32]">
          <div className="space-y-2">
            <h2 className="text-3xl text-[#D4B4A3] font-serif mb-4">贰 · 烈火炼真</h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              汝窑之美，源于"雨过天青云破处"。这需要极高难度的<span className="text-white">还原气氛</span>与<span className="text-white">1200℃</span>左右的精准控温。
              <br/>请操作火候，重现宋徽宗梦中的色彩。
            </p>
          </div>
          <div className={`space-y-6 ${result ? 'opacity-50 pointer-events-none' : ''}`}>
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-widest text-[#7D929F]">气氛控制 (Atmosphere)</label>
              <div className="flex gap-4">
                <button 
                  onClick={() => setAtmosphere('oxidation')}
                  disabled={isFiring}
                  className={`flex-1 py-3 border border-[#4A3B32] flex items-center justify-center gap-2 transition-colors ${atmosphere === 'oxidation' ? 'bg-[#D4B4A3] text-black' : 'hover:bg-white/10'}`}
                >
                  <Wind size={18} /> 氧化焰
                </button>
                <button 
                  onClick={() => setAtmosphere('reduction')}
                  disabled={isFiring}
                  className={`flex-1 py-3 border border-[#4A3B32] flex items-center justify-center gap-2 transition-colors ${atmosphere === 'reduction' ? 'bg-[#7D929F] text-black' : 'hover:bg-white/10'}`}
                >
                  <Flame size={18} /> 还原焰
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                *提示: 釉料中的氧化铁需在还原气氛下才能呈现天青色。
              </p>
            </div>
            <button 
              onClick={toggleFiring}
              className={`w-full py-4 font-bold tracking-[0.2em] transition-all text-[#E8E6E3] ${isFiring ? 'bg-red-900 hover:bg-red-800' : 'bg-[#4A3B32] hover:bg-[#5e4b41]'}`}
            >
              {result ? '重新入窑' : (isFiring ? '停止烧制 (STOP)' : '点火升温')}
            </button>
          </div>
          {result && (
            <div className="pointer-events-auto">
                <button onClick={() => { setTemperature(200); setResult(null); setIsFiring(false); }} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white pointer-events-auto cursor-pointer">
                <RotateCcw size={16} /> 再试一次
                </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

/**
 * COMPONENT: Act 3 - Legacy (Museum)
 * Updated with User Provided Images
 */
const Act3Legacy = ({ userRank }) => {
  // Using user provided file names. 
  // NOTE: For the code to work locally, ensure these files exist in the same directory or public folder.
  const artifacts = [
    { 
      title: "北宋汝窑天青釉洗", 
      desc: "故宫博物院藏。器身满釉，釉色天青，开细碎纹片。", 
      type: "馆藏珍品",
      img: "/pics/a.png" // User Image 1
    },
    { 
      title: "莲花式温碗", 
      desc: "台北故宫博物院藏。造型似盛开莲花，线条柔和优雅，为汝窑绝世孤品。", 
      type: "馆藏珍品",
      img: "/pics/b.png" // User Image 2
    },
    { 
      title: "现代复烧天青釉瓶", 
      desc: "基于科学配方还原的现代作品，重现千年前的色彩。",
      subDesc: "三味汝瓷博物馆复刻1:1 炫纹尊", // New subtitle
      type: "当代传承",
      img: "/pics/c.jpg" // User Image 3
    }
  ];

  return (
    <section className="min-h-screen w-full bg-[#E8E6E3] py-20 px-6">
      <div className="max-w-6xl mx-auto">
         <header className="mb-16 text-center">
            <h2 className="text-4xl text-[#4A3B32] font-serif mb-4">叁 · 薪火相传</h2>
            <p className="text-[#7D929F]">跨越千年的对话</p>
         </header>

         {/* Certification Card */}
         <div className="mb-20 bg-white p-8 max-w-2xl mx-auto shadow-[0_20px_50px_rgba(0,0,0,0.05)] border-t-4 border-[#7D929F] text-center">
            <Award className="mx-auto text-[#7D929F] mb-4" size={48} />
            <h3 className="text-2xl font-serif text-[#4A3B32] mb-2">数字工匠认证</h3>
            <p className="text-gray-500 mb-6">根据您在《烈火炼真》中的技艺表现，授予职称：</p>
            <div className="text-4xl font-serif text-[#7D929F] tracking-widest border-y border-gray-100 py-4 mb-4">
              {userRank === 'Master' ? '御窑监造' : userRank === 'Apprentice' ? '陶艺学徒' : '初探门径'}
            </div>
            <p className="text-xs text-gray-400">证书编号: RU-2025-{Math.floor(Math.random()*10000)}</p>
         </div>

         {/* Artifact Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {artifacts.map((item, idx) => (
              <ArtifactCard key={idx} item={item} />
            ))}
         </div>
      </div>
    </section>
  );
};

// Sub-component for safer image loading
const ArtifactCard = ({ item }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group relative bg-white h-[28rem] shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden cursor-pointer flex flex-col">
      <div className="relative h-2/3 overflow-hidden bg-[#f0f0f0]">
          {!imgError ? (
            <img 
              src={item.img} 
              alt={item.title} 
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#E8E6E3] text-[#7D929F]">
               <ImageOff size={48} className="opacity-50 mb-2" />
               <span className="text-xs font-serif opacity-70">图片需本地部署</span>
               {/* Fallback visual */}
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
                  <span className="text-9xl font-serif">器</span>
               </div>
            </div>
          )}
          <div className="absolute inset-0 bg-[#4A3B32] mix-blend-color opacity-0 group-hover:opacity-10 transition-opacity"></div>
      </div>
      
      <div className="flex-1 p-6 bg-white relative z-10 border-t border-gray-100 flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#7D929F] uppercase tracking-wider block mb-2">{item.type}</span>
            <h4 className="text-lg font-serif text-[#4A3B32] mb-2">{item.title}</h4>
            <p className="text-xs text-gray-400 line-clamp-2">{item.desc}</p>
          </div>
          {/* Added Subtitle for the modern piece */}
          {item.subDesc && (
            <div className="mt-3 pt-3 border-t border-dashed border-gray-100">
               <span className="text-xs font-serif text-[#7D929F] block">{item.subDesc}</span>
            </div>
          )}
      </div>
    </div>
  );
};

/**
 * MAIN APP CONTAINER
 */
export default function AzureLegendApp() {
  const [activeAct, setActiveAct] = useState(0);
  const [userRank, setUserRank] = useState('Novice');
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = window.innerHeight;
      if (scrollY < height * 0.5) setActiveAct(0);
      else if (scrollY < height * 1.5) setActiveAct(1);
      else if (scrollY < height * 2.5) setActiveAct(2);
      else setActiveAct(3);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans text-[#4A3B32] bg-[#E8E6E3]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300;500;700&family=Noto+Sans+SC:wght@300;400&display=swap');
        html { scroll-behavior: smooth; }
        .font-serif { font-family: ${THEME.fonts.serif}; }
        .text-tianqing { color: ${THEME.colors.tianqing}; }
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
      `}</style>

      <Navigation activeAct={activeAct} />

      {/* Intro Section - Updated Title */}
      <section className="h-screen w-full flex flex-col items-center justify-center text-center relative overflow-hidden bg-[#7D929F]">
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"></div>
         <div className="z-10 text-white space-y-8 animate-fade-in-up px-4">
            <p className="text-sm tracking-[0.5em] opacity-80 uppercase">The Azure Legend</p>
            <h1 className="text-5xl md:text-8xl font-serif font-light tracking-wide">
              天青传说
            </h1>
            <div className="w-16 h-1 bg-white/50 mx-auto"></div>
            <p className="max-w-3xl mx-auto font-light leading-loose opacity-90 text-sm md:text-base">
              基于数字孪生视域下文化遗产的<br/>
              数字叙事与活态传承<br/>
              <span className="text-xs md:text-sm opacity-80 mt-2 block">
                —— 以宝丰清凉寺汝窑遗址为例 论文构建
              </span>
            </p>
         </div>
         <div className="absolute bottom-10 animate-bounce text-white/50">
           <ChevronDown size={32} />
         </div>
      </section>

      {/* Main Content Sections */}
      <Act1Discovery />
      <Act2Creation onComplete={setUserRank} />
      <Act3Legacy userRank={userRank} />

      {/* Footer */}
      <footer className="bg-[#4A3B32] text-[#B6AFA9] py-12 text-center text-sm">
        <p className="mb-2 font-serif">天青传说：汝窑数字孪生</p>
        <p className="opacity-50">© 2025 Digital Heritage Lab. All Rights Reserved.</p>
        <p className="mt-4 text-xs opacity-30 px-6">
           学术支持：基于数字孪生视域下文化遗产的数字叙事与活态传承 —— 以宝丰清凉寺汝窑遗址为例
        </p>
      </footer>
    </div>
  );
}
