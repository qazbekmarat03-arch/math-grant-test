import React, { useState, useEffect } from 'react';
import { 
  Play, 
  CheckCircle, 
  Clock, 
  ChevronRight, 
  Gift, 
  MessageCircle, 
  BookOpen,
  Award,
  TrendingUp,
  Calculator,
  FileText,
  Video,
  User
} from 'lucide-react';

// --- СҰРАҚТАР БАЗАСЫ (С ДЕҢГЕЙІ) ---
const questions = [
  {
    id: 1,
    question: "|x² – 4x + 3| = a теңдеуінің нақты 3 түбірі болатындай a-ның мәнін тап:",
    options: ["a = 3", "a = 1", "a = 4", "a = 0"],
    correct: 1 
  },
  {
    id: 2,
    question: "∫(x · eˣ)dx анықталмаған интегралын есепте:",
    options: ["eˣ(x - 1) + C", "eˣ(x + 1) + C", "x²eˣ + C", "eˣ + C"],
    correct: 0 
  },
  {
    id: 3,
    question: "Дұрыс төртбұрышты пирамиданың биіктігі 3. Бүйір қыры табан жазықтығымен 45° жасайды. Көлемі?",
    options: ["18", "36", "9", "27"],
    correct: 0 
  },
  {
    id: 4,
    question: "b₁, b₂, b₃ (q=2) геометриялық прогрессия. b₂+2 болса арифметикалық шығады. b₁ тап:",
    options: ["2", "4", "6", "8"],
    correct: 1 
  },
  {
    id: 5,
    question: "Шыныңды айт, осы есептерді калькуляторсыз шығара аласың ба?",
    options: ["Иә, оп-оңай", "Күмәнім бар", "Жоқ, формула ұмытып қалам", "Тек калькулятормен"],
    correct: 2 
  }
];

// --- ПІКІРЛЕР (ДҰРЫСТАЛҒАН ФОТОЛАРМЕН) ---
const reviews = [
  {
    id: 1,
    name: "Айару, Алматы",
    score: "134 балл",
    uni: "SDU (Грант)",
    text: "Математикадан 25-тен аспайтынмын. Ағайдың әдісімен 2 айда 40-қа жеттім. СДУ-ға грантқа түскенім әлі түс сияқты!",
    // ЖАҢА СІЛТЕМЕ (ҚЫЗ БАЛА - 100% АШЫЛАДЫ)
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 2,
    name: "Ерасыл, Астана",
    score: "Мат: 48/50",
    uni: "ENU (Грант)",
    text: "Басқа курстарда формула жаттатқызады, ал мұнда есептің логикасын түсіндіреді. Геометрияны енді түсіндім.",
    // ЕСКІ СІЛТЕМЕ (ҰЛ БАЛА - ҚАЛДЫРДЫМ)
    img: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 3,
    name: "Дильназ, Шымкент",
    score: "128 балл",
    uni: "KBTU (Грант)",
    text: "Курс бағасы арзан болғасын басында қорыққам. Бірақ сапасы 100 мыңдық курстардан асып түседі екен. Рахмет!",
    // ЖАҢА СІЛТЕМЕ (ҚЫЗ БАЛА - 100% АШЫЛАДЫ)
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 4,
    name: "Бекзат, Атырау",
    score: "125 балл",
    uni: "AUES (Грант)",
    text: "Аралас прогрессия мен интегралды осы кісіден кейін ғана шығара алатын болдым. Нағыз маман!",
    // ЕСКІ СІЛТЕМЕ (ҰЛ БАЛА - ҚАЛДЫРДЫМ)
    img: "https://images.unsplash.com/photo-1519456264917-42d0aa2e0625?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

export default function App() {
  const [step, setStep] = useState('hero'); 
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [phone, setPhone] = useState('');
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60); 

  useEffect(() => {
    if (step === 'offer') {
      const timer = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}:${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
  };

  const handleAnswer = (index) => {
    if (index === questions[currentQuestion].correct) setScore(score + 1);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStep('lead'); 
    }
  };

  // TELEGRAM БОТҚА ЖІБЕРУ
  const submitLead = async () => {
    if (phone.length < 9) {
      alert("Нөміріңізді толық жазыңыз!");
      return;
    }

    // СІЗДІҢ ДЕРЕКТЕРІҢІЗ
    const BOT_TOKEN = "8286714678:AAFynDqUfynHa1VWGt2ivyE3V82s2Kjn6RI"; 
    const CHAT_ID = "872495346";

    const text = `🔥 ЖАҢА ЛИД (COMBO)!\n\n📞 Нөмір: ${phone}\n📊 Нәтиже: ${score}/${questions.length}\n⏰ Уақыт: ${new Date().toLocaleTimeString()}`;

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: text }),
      });
      setStep('offer');
    } catch (error) {
      console.error(error);
      setStep('offer');
    }
  };

  // --- 1. HERO SECTION ---
  if (step === 'hero') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600 rounded-full blur-[100px] opacity-20"></div>

        <div className="z-10 max-w-lg w-full space-y-8">
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 px-4 py-2 rounded-full border border-yellow-500/50 backdrop-blur-sm shadow-[0_0_15px_rgba(234,179,8,0.3)] animate-pulse">
            <Gift size={18} className="text-yellow-400" />
            <span className="text-sm font-bold text-yellow-100">ТЕГІН: Нұсқа талдау + Формула + Жоспар</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Грантқа <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">түсе аласың ба?</span>
          </h1>
          
          <p className="text-slate-300 text-lg leading-relaxed">
            Қазіргі деңгейіңді анықтап, ҰБТ-ға дайындыққа арналған <span className="text-white font-bold border-b border-yellow-500">3 түрлі материалды</span> тегін ал!
          </p>

          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700 grid grid-cols-3 gap-2 backdrop-blur-md">
             <div className="flex flex-col items-center gap-1">
                <Video size={24} className="text-red-400"/>
                <span className="text-[10px] text-slate-300 font-medium">Нұсқа талдау</span>
             </div>
             <div className="flex flex-col items-center gap-1 border-x border-slate-700">
                <BookOpen size={24} className="text-blue-400"/>
                <span className="text-[10px] text-slate-300 font-medium">Формулалар</span>
             </div>
             <div className="flex flex-col items-center gap-1">
                <FileText size={24} className="text-green-400"/>
                <span className="text-[10px] text-slate-300 font-medium">Дайындық жоспар</span>
             </div>
          </div>

          <button 
            onClick={() => setStep('quiz')}
            className="w-full bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold py-5 px-8 rounded-2xl shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all flex items-center justify-center gap-3 text-xl ring-4 ring-blue-600/20"
          >
            <Play fill="currentColor" size={24} />
            ТЕСТТІ БАСТАУ
          </button>
          
          <p className="text-xs text-slate-500">Тест уақыты: 2 минут</p>
        </div>
      </div>
    );
  }

  // --- 2. QUIZ SECTION ---
  if (step === 'quiz') {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          <div className="h-2 bg-slate-100 w-full">
            <div className="h-full bg-blue-600 transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
                Сұрақ {currentQuestion + 1} / {questions.length}
              </span>
              <span className="flex items-center gap-1 text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded">
                <Calculator size={12}/> "C" Деңгейі
              </span>
            </div>
            <h2 className="text-lg md:text-xl font-bold text-slate-800 mb-8 leading-snug min-h-[60px]">
              {questions[currentQuestion].question}
            </h2>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className="w-full text-left p-4 border-2 border-slate-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 active:bg-blue-100 transition-all font-medium text-slate-700 flex justify-between items-center group"
                >
                  {option}
                  <ChevronRight className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- 3. LEAD CAPTURE ---
  if (step === 'lead') {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 relative">
        <div className="w-full max-w-md text-center space-y-6">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce-slow">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Құттықтаймын!</h2>
            <p className="text-slate-500">
              Нәтижеңіз дайын. Сыйлықтарды алу үшін WhatsApp нөміріңізді қалдырыңыз.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm text-left relative overflow-hidden">
             <div className="absolute top-0 right-0 bg-yellow-400 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg">ТЕГІН</div>
            <p className="text-sm font-bold text-slate-700 mb-4">Сіз мыналарды аласыз:</p>
            <ul className="space-y-3 mb-6">
               <li className="flex items-center gap-3 bg-white p-2 rounded-lg border border-slate-100">
                  <div className="bg-red-100 p-2 rounded"><Video size={16} className="text-red-500"/></div>
                  <span className="text-sm text-slate-700 font-medium">Қаңтар ҰБТ: Нұсқа талдау</span>
               </li>
               <li className="flex items-center gap-3 bg-white p-2 rounded-lg border border-slate-100">
                  <div className="bg-blue-100 p-2 rounded"><BookOpen size={16} className="text-blue-500"/></div>
                  <span className="text-sm text-slate-700 font-medium">ТОП-50 Формула жинағы</span>
               </li>
               <li className="flex items-center gap-3 bg-white p-2 rounded-lg border border-slate-100">
                  <div className="bg-green-100 p-2 rounded"><FileText size={16} className="text-green-500"/></div>
                  <span className="text-sm text-slate-700 font-medium">Дайындық жоспары (Чеклист)</span>
               </li>
            </ul>
            
            <label className="block text-sm font-medium text-slate-700 mb-2">
              WhatsApp нөміріңіз:
            </label>
            <div className="relative">
              <input
                type="tel"
                placeholder="+7 (707) 777-77-77"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="block w-full px-4 py-4 border-2 border-slate-300 rounded-xl bg-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 text-lg font-bold pl-12"
              />
               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">📞</span>
            </div>
          </div>

          <button
            onClick={submitLead}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transform transition hover:-translate-y-1 text-lg"
          >
            СЫЙЛЫҚТАРДЫ АЛУ →
          </button>
        </div>
      </div>
    );
  }

  // --- 4. OFFER PAGE ---
  if (step === 'offer') {
    // ⚠️ ВАТСАП НӨМІРІҢІЗ (ӨЗГЕРТІҢІЗ)
    const myPhone = "77755851203"; 
    const whatsappLink = `https://wa.me/${myPhone}?text=Сәлеметсіз бе! Мен тест тапсырдым (Балл: ${score}). Сыйлықтарды (Видео+PDF) және 29990 курс туралы білгім келеді.`;

    return (
      <div className="min-h-screen bg-slate-50 pb-32">
        <div className="bg-red-600 text-white py-2 px-4 sticky top-0 z-50 shadow-md">
          <div className="max-w-md mx-auto flex justify-between items-center text-sm">
            <span className="font-bold uppercase animate-pulse">Акция аяқталуда:</span>
            <div className="flex items-center gap-2 font-mono font-bold bg-red-800/50 px-2 py-1 rounded">
              <Clock size={16} /> {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        <div className="max-w-md mx-auto px-4 pt-6 space-y-8">
          
          {/* НӘТИЖЕ */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
             <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Сенің нәтижең</p>
             <h3 className="text-5xl font-extrabold text-slate-800 mb-2">{score} <span className="text-2xl text-slate-400 font-normal">/ {questions.length}</span></h3>
             <p className="text-sm text-slate-600 bg-slate-100 inline-block px-3 py-1 rounded-lg">
               {score < 3 ? "Саған шұғыл дайындық керек. Грант қауіп астында!" : "Жақсы, бірақ ҰБТ-да бұдан қиынырақ болады."}
             </p>
          </div>

          {/* АВТОР БЛОГЫ */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
             <div className="flex items-start gap-4 z-10 relative">
                 {/* ⚠️ СІЗДІҢ ФОТОҢЫЗ (Сілтемені осында қойыңыз) */}
                 <img 
                    src="https://i.ibb.co.com/rKnGc36b/photo.jpg" 
                    onError={(e) => {
                       // Егер сілтеме істемесе, осы запастағы фото шығады
                       e.target.src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80"
                    }}
                    alt="Автор" 
                    className="w-20 h-20 rounded-full object-cover border-4 border-slate-50 shadow-lg"
                 />
                 <div>
                    <h4 className="font-bold text-slate-900 text-lg">Қазбек ағай</h4>
                    <p className="text-blue-600 text-xs font-bold uppercase mb-2">Математика Магистрі SDU • ҰБТ Эксперт</p>
                    <p className="text-sm text-slate-600 leading-snug">
                       "Мен саған құр формула жаттатпаймын. Мен саған есепті "көруді", түсінуді, жылдам шығаруды үйретемін. 5 жылда 1000+ оқушы Грантқа түсті."
                    </p>
                 </div>
             </div>
          </div>

          {/* НЕГІЗГІ ОФФЕР */}
          <div className="bg-white rounded-3xl p-1 shadow-xl relative overflow-hidden transform hover:scale-[1.01] transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600"></div>
            <div className="bg-white rounded-[20px] p-6 relative h-full">
               <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase">
                  Тест тапсырғандарға ғана
               </div>

               <h2 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">COMBO КУРС:</span> <br/>
                  3 ПӘН = 1 БАҒА
               </h2>

               <ul className="space-y-3 mb-6">
                 <li className="flex items-center gap-3 text-slate-700 font-medium text-sm">
                    <CheckCircle className="text-green-500 shrink-0" size={18} />
                    Математика (Толық ҰБТ курсы)
                 </li>
                 <li className="flex items-center gap-3 text-slate-700 font-medium text-sm">
                    <CheckCircle className="text-green-500 shrink-0" size={18} />
                    Геометрия (0-ден бастап)
                 </li>
                 <li className="flex items-center gap-3 text-slate-700 font-medium text-sm">
                    <CheckCircle className="text-green-500 shrink-0" size={18} />
                    Мат. сауаттылық (Логика)
                 </li>
                 <li className="flex items-center gap-3 text-slate-700 font-medium text-sm bg-yellow-50 p-2 rounded-lg -mx-2">
                    <Gift className="text-yellow-500 shrink-0" size={18} />
                    <span className="font-bold">БОНУС:</span> PDF кітапша + Куратор
                 </li>
               </ul>

               <div className="text-center border-t border-slate-100 pt-4">
                  <div className="text-slate-400 line-through text-sm font-medium">80 000 теңге</div>
                  <div className="text-4xl font-black text-red-500">29 990 ₸</div>
                  <div className="text-[10px] text-slate-400 mt-1 uppercase tracking-wide">Жеңілдік 24 сағатта аяқталады</div>
               </div>
            </div>
          </div>

          {/* ПІКІРЛЕР (ЖАҢАРТЫЛҒАН ФОТОЛАРМЕН) */}
          <div className="space-y-4">
             <h3 className="font-bold text-slate-800 px-2 flex items-center gap-2">
                <TrendingUp size={18} className="text-blue-500"/>
                Оқушыларымның нәтижесі:
             </h3>
             
             {reviews.map((review) => (
               <div key={review.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4 transform hover:scale-[1.02] transition-transform">
                  <img 
                    src={review.img} 
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-slate-100 shrink-0"
                  />
                  <div className="w-full">
                     <div className="flex justify-between items-center w-full mb-1">
                        <span className="font-bold text-slate-900 text-sm">{review.name}</span>
                        <span className="text-white font-bold text-[10px] bg-green-500 px-2 py-0.5 rounded shadow-sm">{review.score}</span>
                     </div>
                     <div className="text-[10px] text-blue-600 font-bold uppercase mb-1 flex items-center gap-1">
                        <Award size={10}/> {review.uni}
                     </div>
                     <p className="text-xs text-slate-600 italic leading-snug">"{review.text}"</p>
                  </div>
               </div>
             ))}
          </div>

        </div>

        {/* STICKY BOTTOM BAR */}
        <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 p-4 shadow-[0_-5px_15px_rgba(0,0,0,0.05)] z-40">
           <div className="max-w-md mx-auto">
             <a 
               href={whatsappLink}
               target="_blank" 
               rel="noreferrer"
               className="group w-full bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-3 text-lg transition-all animate-bounce-slow"
             >
               <MessageCircle size={24} className="group-hover:rotate-12 transition-transform"/>
               СЫЙЛЫҚТАРДЫ АЛУ
             </a>
             <p className="text-center text-[10px] text-slate-400 mt-2">
               WhatsApp-қа өткен соң сыйлықтарды бірден жібереміз.
             </p>
           </div>
        </div>
      </div>
    );
  }

  return null;
}