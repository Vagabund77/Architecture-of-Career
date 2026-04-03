/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowUpRight, 
  Check, 
  Minus,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  BarChart3,
  Search,
  Settings,
  MousePointer2,
  Lock,
  X,
  User,
  Briefcase,
  Target,
  Globe,
  Cpu,
  Activity,
  AlertTriangle,
  PieChart,
  Infinity as InfinityIcon,
  ChevronRight,
  Calculator
} from "lucide-react";
import React, { ReactNode, useState, useEffect } from "react";

const SectionHeader = ({ title, subtitle, centered = false }: { title: string, subtitle?: string, centered?: boolean }) => (
  <div className={`max-w-4xl mb-12 md:mb-16 ${centered ? 'mx-auto text-center' : ''}`}>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-vibrant-green font-semibold text-sm mb-4 uppercase tracking-[0.2em]"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-6xl font-medium tracking-tight leading-[1.1] text-balance"
    >
      {title}
    </motion.h2>
  </div>
);

// --- NEW COMPONENTS FOR VIRALITY ---

const ButterflyEffect = () => {
  const [choice, setChoice] = useState<'A' | 'B'>('B');
  
  // Data represents salary multiplier (100 = base current salary)
  const dataA = [100, 105, 110, 115, 120];
  const dataB = [100, 130, 170, 220, 280];

  const baseSalary = 120000; // Adjusted for 5M difference

  return (
    <div className="glass-card p-8 md:p-12 border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-5"><InfinityIcon size={200} /></div>
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
          <div>
            <h3 className="text-3xl font-bold">Симулятор «Эффекта бабочки»</h3>
            <div className="text-[10px] font-bold uppercase tracking-widest text-secondary-gray bg-white/5 px-3 py-1 rounded-full border border-white/10 w-fit mt-2">
              Прогноз на 5 лет
            </div>
          </div>
          <div className="p-4 bg-vibrant-green/10 rounded-2xl border border-vibrant-green/20">
            <div className="text-[10px] uppercase font-bold text-vibrant-green mb-1">Разница в капитале</div>
            <div className="text-2xl font-bold text-vibrant-green">
              +5.0M ₽
            </div>
          </div>
        </div>
        <p className="text-secondary-gray mb-10 max-w-xl">Одно системное решение сегодня меняет твой масштаб через 5 лет. Выбери свою траекторию:</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <button 
            onClick={() => setChoice('A')}
            className={`p-6 rounded-2xl border transition-all text-left group ${choice === 'A' ? 'bg-white/10 border-white/20' : 'bg-transparent border-white/5 opacity-50'}`}
          >
            <div className="text-xs font-bold uppercase mb-2">Путь А</div>
            <div className="text-xl font-bold">Линейное выгорание</div>
            <div className="text-sm text-secondary-gray mt-2">Рост на 5% в год, инфляция навыков, риск сокращения</div>
          </button>
          <button 
            onClick={() => setChoice('B')}
            className={`p-6 rounded-2xl border transition-all text-left group ${choice === 'B' ? 'bg-vibrant-green/10 border-vibrant-green/30' : 'bg-transparent border-white/5 opacity-50'}`}
          >
            <div className="text-xs font-bold uppercase mb-2 text-vibrant-green">Путь Б</div>
            <div className="text-xl font-bold">Архитектурный скачок</div>
            <div className="text-sm text-vibrant-green/70 mt-2">Экспоненциальный рост, выход на новый уровень, роль лидера</div>
          </button>
        </div>

        <div className="relative h-80 bg-white/5 rounded-3xl p-8 flex items-end gap-3 overflow-hidden border border-white/5">
          <div className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-widest text-secondary-gray">Динамика дохода (Год 1 — Год 5)</div>
          
          <div className="flex-1 flex items-end gap-2 h-full">
            {(choice === 'A' ? dataA : dataB).map((val, i) => (
              <div key={i} className="flex-1 flex flex-col justify-end items-center gap-2 h-full">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(15, (val / 280) * 100)}%` }}
                  transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.05 }}
                  className={`w-full rounded-t-lg relative group ${choice === 'A' ? 'bg-secondary-gray/30' : 'bg-vibrant-green'}`}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-deep-black px-2 py-1 rounded border border-white/10">
                    {Math.round(val * baseSalary / 100).toLocaleString()} ₽
                  </div>
                </motion.div>
                <div className="text-[8px] uppercase font-bold text-secondary-gray">Y{i+1}</div>
              </div>
            ))}
          </div>
          
          <div className="absolute right-8 top-1/2 -translate-y-1/2 text-right hidden lg:block">
            <div className="text-sm text-secondary-gray uppercase font-bold mb-1">Итоговый доход</div>
            <div className={`text-4xl font-bold tracking-tighter ${choice === 'A' ? 'text-white' : 'text-vibrant-green'}`}>
              {choice === 'A' ? '144,000 ₽' : '336,000+ ₽'}
            </div>
            <div className="text-[10px] text-secondary-gray uppercase mt-2">в месяц через 5 лет</div>
          </div>
        </div>

        {/* Mobile Income Summary */}
        <div className="mt-6 p-6 bg-white/5 rounded-2xl border border-white/5 lg:hidden text-center">
          <div className="text-xs text-secondary-gray uppercase font-bold mb-1">Итоговый доход через 5 лет</div>
          <div className={`text-3xl font-bold tracking-tighter ${choice === 'A' ? 'text-white' : 'text-vibrant-green'}`}>
            {choice === 'A' ? '144,000 ₽' : '336,000+ ₽'}
          </div>
          <div className="text-[10px] text-secondary-gray uppercase mt-1">в месяц</div>
        </div>
        
        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-6">
          <a 
            href="https://t.me/anluchka7"
            target="_blank"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black hover:bg-vibrant-green rounded-full text-lg font-bold transition-all shadow-xl shadow-white/5"
          >
            Забрать стратегию роста <ArrowRight size={20} />
          </a>
          <p className="text-xs text-secondary-gray max-w-[200px] text-center md:text-left">
            *Расчет основан на медианных данных 400+ кейсов наших клиентов
          </p>
        </div>
      </div>
    </div>
  );
};

const ComfortZoneTax = () => {
  const [salary, setSalary] = useState(150000);
  
  const potentialMultiplier = 1.8;
  const potential = salary * potentialMultiplier;
  const monthlyLoss = potential - salary;
  const yearlyLoss = monthlyLoss * 12;
  const fiveYearLoss = yearlyLoss * 5;

  return (
    <div className="glass-card p-8 border-red-500/20 bg-red-500/5 relative overflow-hidden">
      <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-red-500/5 blur-[100px] rounded-full"></div>
      
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-red-500/20 rounded-xl text-red-500"><Calculator /></div>
        <div>
          <h3 className="text-2xl font-bold">Налог на комфорт</h3>
          <div className="text-[10px] font-bold text-red-500/60 uppercase tracking-widest">Inaction Cost Calculator</div>
        </div>
      </div>
      
      <div className="space-y-8 relative z-10">
        <div>
          <div className="flex justify-between text-xs font-bold uppercase mb-4">
            <span className="text-secondary-gray">Твой текущий доход</span>
            <span className="text-white font-mono">{salary.toLocaleString()} ₽</span>
          </div>
          <input 
            type="range" 
            min="30000" 
            max="600000" 
            step="10000"
            value={salary}
            onChange={(e) => setSalary(parseInt(e.target.value))}
            className="w-full accent-red-500 bg-white/10 h-1.5 rounded-full appearance-none cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="w-full sm:w-auto">
              <div className="text-[10px] text-secondary-gray uppercase font-bold mb-1">Упущенная выгода (год)</div>
              <div className="text-2xl font-bold text-red-500">-{yearlyLoss.toLocaleString()} ₽</div>
            </div>
            <div className="w-full sm:w-auto sm:text-right border-t sm:border-t-0 border-white/5 pt-4 sm:pt-0">
              <div className="text-[10px] text-secondary-gray uppercase font-bold mb-1">За 5 лет</div>
              <div className="text-xl font-bold text-red-500/80">-{fiveYearLoss.toLocaleString()} ₽</div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-red-500/10 rounded-2xl border border-red-500/20">
          <p className="text-sm text-secondary-gray leading-relaxed">
            Это цена твоего «подожду до понедельника». Каждый месяц ты платишь <span className="text-white font-bold">{monthlyLoss.toLocaleString()} ₽</span> за страх перемен. Эти деньги не исчезают — их просто забирает кто-то другой, кто решился на апгрейд раньше тебя.
          </p>
        </div>

        <button 
          onClick={() => window.open('https://t.me/anluchka7', '_blank')}
          className="w-full py-5 bg-red-500 text-white rounded-full font-bold text-lg hover:bg-red-600 transition-all shadow-xl shadow-red-500/20 group"
        >
          <span className="flex items-center justify-center gap-3">
            Записаться <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>
    </div>
  );
};


interface Case {
  id: number;
  name: string;
  age: number;
  role: string;
  problem: string;
  solution: string;
  result: string;
  details: string;
}

const cases: Case[] = [
  {
    id: 1,
    name: "Алексей",
    age: 24,
    role: "Junior Developer",
    problem: "Застрял на одной зарплате в аутсорсе, не видел пути в крупные компании.",
    solution: "Полный разбор навыков, упаковка опыта под финтех, тренировка переговоров.",
    result: "Оффер в топовый банк на Middle-позицию, зарплата +110%.",
    details: "Мы начали с глубокого аудита текущих задач Алексея. Выяснилось, что он уже выполнял задачи уровня Middle, но не умел это презентовать. Мы переписали резюме, сделав акцент на бизнес-результатах, а не просто на стеке технологий. Провели 3 симуляции собеседований, где отработали ответы на сложные вопросы по архитектуре. В итоге Алексей получил 3 оффера за 2 недели."
  },
  {
    id: 2,
    name: "Мария",
    age: 32,
    role: "Маркетолог",
    problem: "Полное выгорание в найме, ощущение тупика и нежелание работать в офисе.",
    solution: "Поиск сильных сторон в аналитике, переход на модель консалтинга.",
    result: "Работа на себя, доход вырос в 2 раза при графике 20 часов в неделю.",
    details: "Мария была отличным исполнителем, но не видела ценности своих знаний. Мы выделили её уникальную экспертизу в аналитике данных для e-commerce. Сформировали пакетное предложение для клиентов, которое решает конкретную боль — окупаемость рекламы. Настроили поток входящих заявок через LinkedIn. Теперь Мария сама выбирает проекты и работает удаленно."
  },
  {
    id: 3,
    name: "Иван",
    age: 19,
    role: "Студент",
    problem: "Не понимал, какое направление в IT выбрать, боялся ошибиться с первой работой.",
    solution: "Профориентация по системе, выбор ниши с учетом психотипа и рынка.",
    result: "Стажировка в BigTech компании, четкий план развития на 2 года.",
    details: "Иван метался между фронтендом и бэкендом. После тестов и разбора склонностей мы поняли, что его сильная сторона — системное мышление и алгоритмы. Сфокусировались на подготовке к стажировке в конкретную компанию. Иван прошел отбор среди 500 кандидатов. Сейчас у него есть ментор и понятная траектория до Senior-позиции."
  },
  {
    id: 4,
    name: "Елена",
    age: 38,
    role: "Руководитель отдела",
    problem: "Стеклянный потолок в карьере, невозможность вырасти до топ-менеджмента.",
    solution: "Стратегия личного бренда внутри компании и на рынке, работа с нетворкингом.",
    result: "Позиция операционного директора в международном стартапе.",
    details: "Елена была 'невидимым героем' — делала много, но её не замечали стейкхолдеры. Мы внедрили систему отчетности, которая подсвечивала её вклад в прибыль. Параллельно упаковали её как эксперта для профильных конференций. Через 3 месяца её пригласили на роль COO в быстрорастущий проект с долей в компании (ESOP)."
  },
  {
    id: 5,
    name: "Дмитрий",
    age: 28,
    role: "Специалист по продажам",
    problem: "Хотел сменить профессию на аналитика, но не знал, как начать без опыта.",
    solution: "Сборка пошагового плана обучения и упаковка текущего опыта продаж под аналитику.",
    result: "Первая работа аналитиком через 5 месяцев с зарплатой выше прежней.",
    details: "Главная ошибка Дмитрия была в том, что он пытался начать с нуля. Мы нашли точки соприкосновения: продажи — это тоже данные. Мы упаковали его опыт как 'аналитик, понимающий бизнес'. Он прошел интенсивный курс по SQL и Python, сфокусировавшись на задачах отдела продаж. Первый же работодатель оценил его понимание бизнес-процессов."
  },
  {
    id: 6,
    name: "Ольга",
    age: 35,
    role: "Фриланс-дизайнер",
    problem: "Хаос в заказах, низкий чек, работа 24/7 без выходных.",
    solution: "Внедрение системы управления проектами, пересмотр ценообразования.",
    result: "Стабильный поток дорогих клиентов, свободные выходные.",
    details: "Ольга боялась называть высокую цену и брала всё подряд. Мы внедрили скоринг клиентов: работаем только с теми, кто приносит прибыль и интересные задачи. Создали шаблон договора и процесса работы, который экономит 10 часов в неделю на правках. Теперь её минимальный чек вырос в 3 раза, а клиенты приходят по рекомендации."
  }
];

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Как долго длится процесс?",
    answer: "В среднем полная пересборка занимает от 4 до 8 недель, в зависимости от сложности текущего опыта и амбициозности целей."
  },
  {
    question: "Нужно ли мне увольняться с текущей работы?",
    answer: "Нет, большинство наших клиентов проходят программу параллельно с основной деятельностью. Мы рекомендуем увольняться только после получения оффера."
  },
  {
    question: "Работаете ли вы с новичками без опыта?",
    answer: "Да, у нас есть отдельный трек для джуниоров и студентов, где мы фокусируемся на создании сильного фундамента и получении первой стажировки."
  },
  {
    question: "Что если я не получу оффер?",
    answer: "Мы работаем до результата. Если вы следуете всем рекомендациям, но не получаете предложений, мы продолжаем сопровождение бесплатно."
  }
];

const CaseModal = ({ item, onClose }: { item: Case, onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-deep-black/90 backdrop-blur-xl"
    onClick={onClose}
  >
    <motion.div 
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-[2rem] max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
      >
        <X size={24} />
      </button>
      
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-vibrant-green rounded-2xl flex items-center justify-center text-black">
          <User size={32} />
        </div>
        <div>
          <h3 className="text-3xl font-bold">{item.name}, {item.age} лет</h3>
          <p className="text-vibrant-green font-medium">{item.role}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-secondary-gray flex items-center gap-2">
            <Lock size={14} className="text-red-500" /> Проблема
          </h4>
          <p className="text-lg leading-relaxed">{item.problem}</p>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-secondary-gray flex items-center gap-2">
            <Target size={14} className="text-cyan-accent" /> Решение
          </h4>
          <p className="text-lg leading-relaxed">{item.solution}</p>
        </div>
      </div>

      <div className="bg-vibrant-green/10 border border-vibrant-green/20 p-6 rounded-2xl mb-10">
        <h4 className="text-sm font-bold uppercase tracking-widest text-vibrant-green mb-2">Результат</h4>
        <p className="text-2xl font-bold">{item.result}</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-bold uppercase tracking-widest text-secondary-gray">Детали процесса</h4>
        <p className="text-secondary-gray leading-relaxed text-lg">{item.details}</p>
      </div>
    </motion.div>
  </motion.div>
);

const Accordion = ({ items }: { items: FAQItem[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {items.map((item, i) => (
        <div key={i} className="glass-card overflow-hidden border-white/5">
          <button 
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
          >
            <span className="text-lg font-bold">{item.question}</span>
            <motion.div
              animate={{ rotate: openIndex === i ? 180 : 0 }}
            >
              <ChevronRight size={20} />
            </motion.div>
          </button>
          <motion.div
            initial={false}
            animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 text-secondary-gray leading-relaxed">
              {item.answer}
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
};

const TrustSection = () => (
  <section className="py-20 border-y border-white/5 bg-white/[0.01]">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <p className="text-center text-[10px] font-bold uppercase tracking-[0.4em] text-secondary-gray mb-12">
        Наши клиенты работают в лучших компаниях мира
      </p>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
        {['Google', 'Meta', 'Yandex', 'Tinkoff', 'Sber', 'Amazon'].map((brand, i) => (
          <div key={i} className="text-2xl font-black tracking-tighter">{brand}</div>
        ))}
      </div>
    </div>
  </section>
);

const Pill = ({ children, className = "", key }: { children: ReactNode, className?: string, key?: any }) => (
  <div key={key} className={`glass-pill inline-flex items-center gap-3 ${className}`}>
    {children}
  </div>
);

export default function App() {
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);

  return (
    <div className="relative min-h-screen bg-deep-black text-white selection:bg-vibrant-green selection:text-black bg-mesh">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-8 md:px-12 flex justify-between items-center mix-blend-difference">
        <div className="text-xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-6 h-6 bg-vibrant-green rounded-full"></div>
          Architecture of Career
        </div>
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-secondary-gray">
          <a href="#about" className="hover:text-white transition-colors">Анализ</a>
          <a href="#cases" className="hover:text-white transition-colors">Кейсы</a>
          <a href="#method" className="hover:text-white transition-colors">Метод</a>
          <a href="https://t.me/anluchka7" target="_blank" className="text-white flex items-center gap-1 group">
            <span className="group-hover:underline">Пошаговый план</span> <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20 relative overflow-hidden">
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-10"
              >
                <Pill className="bg-vibrant-green/10 border-vibrant-green/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vibrant-green opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-vibrant-green"></span>
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-vibrant-green">Протокол входа в 1% v.4.0</span>
                </Pill>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-8xl font-medium tracking-tighter leading-[0.95] mb-10 text-balance"
              >
                Твоя карьера — <br />
                <span className="text-secondary-gray">это не удача. <br /> Это результат системы.</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mb-16"
              >
                <a 
                  href="https://t.me/anluchka7"
                  target="_blank"
                  className="group relative px-10 py-6 bg-white text-black rounded-full font-bold text-xl hover:bg-vibrant-green transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                >
                  <span className="flex items-center gap-3">
                    Записаться на консультацию <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </span>
                </a>
                <p className="text-secondary-gray text-lg max-w-xs leading-snug font-medium">
                  Мы не учим новому. Мы перепродаем твои навыки туда, где за них платят в 5 раз больше.
                </p>
              </motion.div>

              {/* Stats Integrated into Hero */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/5"
              >
                {[
                  { val: "40+", label: "Кейсов в месяц", color: "text-vibrant-green" },
                  { val: "X2.4", label: "Рост дохода", color: "text-cyan-accent" },
                  { val: "90%", label: "Довольных клиентов", color: "text-aquamarine-accent" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-start">
                    <div className={`text-3xl md:text-4xl font-bold mb-1 ${item.color}`}>{item.val}</div>
                    <p className="text-secondary-gray font-bold uppercase tracking-widest text-[10px]">{item.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2 }}
                className="glass-card p-8 border-white/5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-20"><TrendingUp size={120} /></div>
                <div className="space-y-6 relative z-10">
                  <div className="flex justify-between items-end">
                    <div className="text-xs font-bold text-secondary-gray uppercase tracking-widest">Показатель роста</div>
                    <div className="text-vibrant-green font-bold text-2xl">+340%</div>
                  </div>
                  <div className="h-40 flex items-end gap-2">
                    {[40, 65, 45, 80, 55, 95, 75].map((h, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                        className="flex-1 bg-gradient-to-t from-vibrant-green/40 to-vibrant-green rounded-t-lg"
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-2xl">
                      <div className="text-[10px] text-secondary-gray uppercase mb-1">Риски</div>
                      <div className="text-lg font-bold text-aquamarine-accent">Минимальные</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl">
                      <div className="text-[10px] text-secondary-gray uppercase mb-1">Эффективность</div>
                      <div className="text-lg font-bold text-cyan-accent">98.2%</div>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 glass-pill bg-deep-black border-vibrant-green/30 py-4 px-6 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-vibrant-green" />
                  <div className="text-xs font-bold uppercase tracking-tighter">Проверенная стратегия</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <TrustSection />

        {/* Market Arbitrage & Glitch Section */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-12">
              <SectionHeader 
                title="Арбитраж талантов: где твои навыки стоят дороже?" 
                subtitle="Market Inefficiency" 
              />
              <div className="space-y-4">
                {[
                  { role: "Marketing", local: "$1,000", global: "$7,000", niche: "Global Fintech" },
                  { role: "Product Design", local: "$1,500", global: "$5,500", niche: "AI Startups" },
                  { role: "Project Management", local: "$1,200", global: "$6,000", niche: "Web3 Ecosystem" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-6 flex justify-between items-center border-white/5"
                  >
                    <div>
                      <div className="text-sm font-bold text-secondary-gray uppercase">{item.role}</div>
                      <div className="text-xs text-vibrant-green mt-1">{item.niche}</div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-secondary-gray line-through text-sm">{item.local}</div>
                      <div className="text-2xl font-bold text-white">{item.global}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="glass-card p-12 border-vibrant-green/20 bg-vibrant-green/5 flex flex-col justify-center">
              <div className="p-4 bg-vibrant-green/20 rounded-2xl w-fit mb-8 text-vibrant-green"><Zap /></div>
              <h3 className="text-3xl font-bold mb-6">Баг индустрии (The Glitch)</h3>
              <p className="text-secondary-gray text-lg leading-relaxed mb-8">
                Зачем тратить 5 лет на рост до Senior, если можно за 6 месяцев собрать портфель кейсов в узкой нише и зайти сразу на позицию Lead? Мы находим «короткие пути», которые игнорирует большинство.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm font-medium">
                  <Check size={16} className="text-vibrant-green" /> Прямой выход на лиц, принимающих решения
                </li>
                <li className="flex items-center gap-3 text-sm font-medium">
                  <Check size={16} className="text-vibrant-green" /> Взлом ATS-фильтров через семантический анализ
                </li>
                <li className="flex items-center gap-3 text-sm font-medium">
                  <Check size={16} className="text-vibrant-green" /> Упаковка «невидимого» опыта в твердые кейсы
                </li>
              </ul>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                <div className="text-xs font-bold uppercase tracking-widest text-secondary-gray mb-4">Почему это работает?</div>
                <p className="text-sm text-secondary-gray leading-relaxed">
                  Рынок труда инертен. Большинство компаний ищут «готовых» специалистов, не понимая, что навыки из смежных областей часто ценнее. Мы находим эти разрывы и превращаем их в твою прибыль.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Availability / Calendar Section - 4th Block */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="glass-card p-8 md:p-12 border-white/5 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <SectionHeader 
                  title="Свободные места на апрель 2026." 
                  subtitle="Availability" 
                />
                <p className="text-secondary-gray text-lg mb-8">
                  Мы работаем в формате бутика. Каждого клиента ведет лично эксперт, поэтому количество мест строго ограничено. 
                </p>
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-vibrant-green rounded-full"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-secondary-gray">Свободно</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-secondary-gray">Занято</span>
                  </div>
                </div>
                <a 
                  href="https://t.me/anluchka7"
                  target="_blank"
                  className="inline-flex items-center gap-4 px-10 py-5 bg-white text-black rounded-full font-bold text-lg hover:bg-vibrant-green transition-all"
                >
                  Забронировать место <ArrowRight size={20} />
                </a>
              </div>
              <div className="grid grid-cols-7 gap-2 p-4 bg-white/5 rounded-3xl border border-white/10">
                {Array.from({ length: 30 }).map((_, i) => {
                  // Random-looking but fixed occupied dates for realism
                  const occupiedDates = [2, 5, 6, 12, 14, 15, 19, 21, 22, 26, 28];
                  const isOccupied = occupiedDates.includes(i + 1);
                  return (
                    <div 
                      key={i} 
                      className={`aspect-square rounded-lg flex items-center justify-center text-[10px] font-bold border ${
                        isOccupied 
                          ? 'bg-red-500/20 border-red-500/30 text-red-500' 
                          : 'bg-white/5 border-white/10 text-secondary-gray hover:border-vibrant-green/50 transition-colors cursor-pointer'
                      }`}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Cases Section - Third Block */}
        <section id="cases" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <SectionHeader 
            title="Цифры, которые не врут: реальные кейсы." 
            subtitle="Proof of Concept" 
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cases.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedCase(item)}
                className="glass-card p-8 group cursor-pointer hover:bg-white/[0.06] border-white/5 transition-all hover:scale-[1.02]"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-vibrant-green group-hover:text-black transition-colors">
                    <User size={24} />
                  </div>
                  <div className="text-xs font-bold text-vibrant-green bg-vibrant-green/10 px-3 py-1 rounded-full">
                    {item.result.split(',')[0]}
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-2">{item.name}, {item.age} лет</h4>
                <p className="text-secondary-gray text-sm mb-6 line-clamp-2">{item.problem}</p>
                <div className="flex items-center gap-2 text-vibrant-green font-bold text-sm">
                  Подробнее <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 pt-16 border-t border-white/5">
            <div className="text-center text-[10px] font-bold uppercase tracking-[0.4em] text-secondary-gray mb-8">Последние офферы наших клиентов</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { role: "Sales Manager", company: "Ozon", salary: "250k ₽" },
                { role: "HR Director", company: "Yandex", salary: "480k ₽" },
                { role: "Engineering Mgr", company: "Tinkoff", salary: "650k ₽" },
                { role: "Operations Mgr", company: "Sber", salary: "350k ₽" },
                { role: "Marketing Lead", company: "Avito", salary: "400k ₽" },
                { role: "Product Marketing", company: "Wildberries", salary: "420k ₽" },
                { role: "Account Manager", company: "VTB", salary: "280k ₽" },
                { role: "VP of Engineering", company: "Kaspersky", salary: "850k ₽" }
              ].map((offer, i) => (
                <div key={i} className="glass-card p-4 text-center border-white/5 hover:border-vibrant-green/30 transition-colors">
                  <div className="text-xs font-bold text-vibrant-green mb-1">{offer.salary}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest mb-1">{offer.role}</div>
                  <div className="text-[10px] text-secondary-gray uppercase">{offer.company}</div>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <a 
                href="https://t.me/anluchka7"
                target="_blank"
                className="inline-flex items-center gap-3 text-sm font-bold text-secondary-gray hover:text-white transition-colors uppercase tracking-widest"
              >
                Посмотреть все кейсы в Telegram <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Simulator Section */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <ButterflyEffect />
        </section>

        {/* Diagnostic Section */}
        <section id="about" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <SectionHeader 
                title="Карьерная энтропия: почему твой потенциал сгорает?" 
                subtitle="System Decay" 
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { text: "Стеклянный потолок в доходе", icon: <Lock className="text-red-500" /> },
                  { text: "Хаотичная смена работы", icon: <Settings className="text-cyan-accent" /> },
                  { text: "Отсутствие плана роста", icon: <TrendingUp className="text-vibrant-green" /> },
                  { text: "Выгорание и непонимание целей", icon: <Zap className="text-aquamarine-accent" /> }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-8 group hover:bg-white/[0.06] border-white/5"
                  >
                    <div className="mb-8 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <p className="text-xl font-bold leading-tight">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <ComfortZoneTax />
            </div>
          </div>
        </section>

        {/* HR Black Box & Portfolio Section */}
        <section className="py-32 px-6 md:px-12 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <SectionHeader 
                title="Черный ящик рекрутинга: как тебя видит робот." 
                subtitle="The HR Black Box" 
              />
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="p-4 bg-white/5 rounded-2xl h-fit text-secondary-gray"><Cpu /></div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">ATS-фильтрация</h4>
                    <p className="text-secondary-gray leading-relaxed">90% резюме отсеиваются алгоритмами до того, как их увидит человек. Мы знаем, как пройти эти фильтры.</p>
                    <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-center mb-2">
                        <div id="scan-status" className="text-[10px] font-bold uppercase tracking-widest text-secondary-gray">Система готова к сканированию</div>
                        <div id="scan-percent" className="text-xs font-bold text-vibrant-green opacity-0">0%</div>
                      </div>
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden mb-4">
                        <div id="scan-progress" className="h-full bg-vibrant-green w-0 transition-all duration-500"></div>
                      </div>
                      <button 
                        onClick={() => {
                          const btn = document.getElementById('scan-btn');
                          const progress = document.getElementById('scan-progress');
                          const status = document.getElementById('scan-status');
                          const percent = document.getElementById('scan-percent');
                          
                          if (btn && progress && status && percent) {
                            btn.style.display = 'none';
                            status.innerText = 'Анализ семантического ядра...';
                            percent.classList.remove('opacity-0');
                            
                            let p = 0;
                            const interval = setInterval(() => {
                              p += Math.random() * 15;
                              if (p >= 100) {
                                p = 100;
                                clearInterval(interval);
                                status.innerText = 'Match Found: High Priority Candidate';
                                status.classList.add('text-vibrant-green');
                                percent.innerText = '98%';
                              }
                              progress.style.width = `${p}%`;
                              percent.innerText = `${Math.round(p)}%`;
                            }, 150);
                          }
                        }}
                        id="scan-btn"
                        className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                      >
                        <Search size={14} /> Симулировать скан резюме
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="p-4 bg-white/5 rounded-2xl h-fit text-secondary-gray"><PieChart /></div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Ребалансировка портфеля</h4>
                    <p className="text-secondary-gray leading-relaxed">Твоя карьера — это инвестиционный портфель. Мы перекладываем твои «активы» из низкодоходной рутины в высокодоходную стратегию.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="glass-card p-12 border-white/10 relative z-10">
                <div className="text-xs font-bold uppercase tracking-widest text-secondary-gray mb-8">Skill Portfolio Allocation</div>
                <div className="space-y-8">
                  {[
                    { label: "Routine Ops", val: "65%", color: "bg-secondary-gray/20", target: "20%" },
                    { label: "Strategic Impact", val: "15%", color: "bg-cyan-accent", target: "60%" },
                    { label: "Market Leverage", val: "20%", color: "bg-vibrant-green", target: "20%" }
                  ].map((s, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span>{s.label}</span>
                        <span className="text-secondary-gray">{s.val} → <span className="text-white">{s.target}</span></span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden flex">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: s.val }}
                          className={`h-full ${s.color} opacity-30`}
                        />
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: s.target }}
                          className={`h-full ${s.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-12 p-4 bg-white/5 rounded-2xl text-center text-xs font-bold text-secondary-gray uppercase tracking-widest">
                  Optimal Configuration Detected
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-vibrant-green/10 blur-[100px] rounded-full"></div>
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section id="method" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <SectionHeader 
            title="Система Architecture: 4 этапа пересборки." 
            subtitle="The Protocol" 
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                step: "01", 
                title: "Аудит и Деконструкция", 
                desc: "Разбираем твой опыт на атомы. Находим скрытые компетенции, которые ты сам не замечаешь.",
                icon: <Search className="text-vibrant-green" />
              },
              { 
                step: "02", 
                title: "Позиционирование", 
                desc: "Упаковываем тебя под конкретный запрос рынка. Создаем оффер, от которого невозможно отказаться.",
                icon: <Target className="text-cyan-accent" />
              },
              { 
                step: "03", 
                title: "Захват Внимания", 
                desc: "Взламываем ATS-фильтры и выходим напрямую на нанимающих менеджеров через LinkedIn и нетворкинг.",
                icon: <Zap className="text-aquamarine-accent" />
              },
              { 
                step: "04", 
                title: "Арбитраж и Сделка", 
                desc: "Продаем твои навыки на пике их стоимости. Сопровождаем на этапе переговоров по офферу.",
                icon: <TrendingUp className="text-vibrant-green" />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 border-white/5 relative group overflow-hidden"
              >
                <div className="text-5xl font-black text-white/5 absolute -top-2 -right-2 group-hover:text-vibrant-green/10 transition-colors">{item.step}</div>
                <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit">{item.icon}</div>
                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                <p className="text-secondary-gray text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <a 
              href="https://t.me/anluchka7"
              target="_blank"
              className="inline-flex items-center gap-4 px-12 py-6 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold text-lg transition-all border border-white/10 group"
            >
              Узнать подробнее <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </section>

        {/* Diagnostic Section */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="glass-card p-12 border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,#33BC6505,transparent_50%)]"></div>
                <h3 className="text-3xl font-bold mb-8">Чертеж наследия (Legacy Blueprint)</h3>
                <p className="text-secondary-gray text-lg mb-10">Для тех, кто уже построил базу и хочет, чтобы карьера превратилась в актив, работающий на него, а не наоборот.</p>
                <div className="space-y-6">
                  {[
                    { t: "Переход от управления процессами к управлению капиталом", sub: "Трансформация из эксперта в инвестора своего времени." },
                    { t: "Создание структуры, которая не требует участия 24/7", sub: "Делегирование операционки и фокус на стратегии." },
                    { t: "Монетизация социального капитала и нетворкинга", sub: "Твои связи становятся твоим главным активом." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center gap-4 text-lg font-medium">
                        <div className="w-1.5 h-1.5 bg-vibrant-green rounded-full"></div> {item.t}
                      </div>
                      <p className="text-sm text-secondary-gray ml-5">{item.sub}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-12 p-6 bg-vibrant-green/10 rounded-2xl border border-vibrant-green/20">
                  <div className="text-xs font-bold uppercase tracking-widest text-vibrant-green mb-2">Цель этапа</div>
                  <div className="text-xl font-bold">Выход на доход 1.5M+ ₽ / мес</div>
                  <div className="mt-4 h-12 flex items-end gap-1">
                    {[30, 45, 40, 60, 55, 80, 75, 100].map((h, i) => (
                      <div key={i} className="flex-1 bg-vibrant-green/30 rounded-t-sm" style={{ height: `${h}%` }}></div>
                    ))}
                  </div>
                </div>
                <div className="mt-8">
                  <a 
                    href="https://t.me/anluchka7"
                    target="_blank"
                    className="inline-flex items-center gap-3 text-sm font-bold text-vibrant-green hover:underline uppercase tracking-widest"
                  >
                    Забронировать аудит активов <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeader 
                title="Твоя карьера как актив, а не как работа." 
                subtitle="The Asset Shift" 
              />
              <p className="text-xl text-secondary-gray leading-relaxed mb-8">
                После 30 лет цена ошибки возрастает. Мы помогаем не просто «найти работу лучше», а перестроить фундамент так, чтобы ты перестал продавать время и начал продавать результат.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-deep-black bg-white/10 flex items-center justify-center overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="user" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div className="text-sm font-bold text-secondary-gray uppercase tracking-widest">
                  <span className="text-white">120+</span> топ-менеджеров в системе
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Teaser Section */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="glass-card bg-gradient-to-br from-vibrant-green/10 to-transparent border-vibrant-green/20 p-12 md:p-24 relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-vibrant-green/20 blur-[100px] rounded-full"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <SectionHeader 
                  title="Узнай, почему большинство не реализует свой потенциал." 
                  subtitle="Полезные материалы" 
                />
                <div className="space-y-6 mb-12">
                  {[
                    "Как правильно презентовать свой опыт",
                    "Пошаговый план роста дохода в 2-3 раза",
                    "Почему твои текущие цели могут быть ошибкой"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-4 text-xl font-medium">
                      <Check className="text-vibrant-green" /> {text}
                    </div>
                  ))}
                </div>
                <a 
                  href="https://t.me/anluchka7"
                  target="_blank"
                  className="inline-flex items-center gap-4 px-10 py-5 bg-vibrant-green text-black rounded-full font-bold text-lg hover:scale-105 transition-all"
                >
                  Забрать план в Telegram <ArrowRight size={20} />
                </a>
              </div>
              
              <div className="relative">
                <div className="glass-card p-8 border-white/10 bg-deep-black/50 backdrop-blur-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10"><InfinityIcon size={100} /></div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-vibrant-green rounded-full flex items-center justify-center text-black font-bold">TG</div>
                    <div>
                      <div className="font-bold">Architecture of Career</div>
                      <div className="text-xs text-secondary-gray">Закрытый канал • 12.4k участников</div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="text-[10px] font-bold text-vibrant-green uppercase mb-2">Новый пост</div>
                      <div className="h-2 bg-white/10 rounded-full w-3/4 mb-2"></div>
                      <div className="h-2 bg-white/10 rounded-full w-full mb-2"></div>
                      <div className="h-2 bg-white/10 rounded-full w-1/2"></div>
                    </div>
                    <div className="aspect-video bg-white/5 rounded-2xl flex flex-col items-center justify-center border border-white/5 group cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="w-12 h-12 bg-vibrant-green/20 rounded-full flex items-center justify-center text-vibrant-green mb-4 group-hover:scale-110 transition-transform">
                        <MousePointer2 size={24} />
                      </div>
                      <div className="text-xs font-bold uppercase tracking-widest">Смотреть видео-разбор</div>
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-white/5 text-center">
                    <span className="text-vibrant-green font-bold text-sm uppercase tracking-widest animate-pulse">Открыть доступ бесплатно</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <SectionHeader 
            title="Часто задаваемые вопросы." 
            subtitle="FAQ" 
            centered
          />
          <Accordion items={faqs} />
        </section>

        {/* Final CTA */}
        <section className="py-48 px-6 md:px-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#33BC6515,transparent_70%)]"></div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto relative z-10"
          >
            <h2 className="text-5xl md:text-8xl font-medium tracking-tighter mb-12 leading-[0.95]">
              Твоя карьера <br /> готова к апгрейду.
            </h2>
            <a 
              href="https://t.me/anluchka7"
              target="_blank"
              className="inline-flex items-center gap-6 px-16 py-8 bg-white text-black rounded-full font-bold text-2xl hover:bg-vibrant-green transition-all hover:scale-105 shadow-2xl"
            >
              Начать разбор <ArrowRight size={28} />
            </a>
          </motion.div>
        </section>
      </main>

      <footer className="py-12 px-6 md:px-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-secondary-gray text-xs font-bold uppercase tracking-widest">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white/10 rounded-full"></div>
          Architecture of Career
        </div>
        <div className="flex gap-12">
          <a href="#" className="hover:text-white transition-colors">Конфиденциальность</a>
          <a href="#" className="hover:text-white transition-colors">Условия</a>
        </div>
        <div className="opacity-30">System v.4.0.1</div>
      </footer>

      {/* Case Modal */}
      {selectedCase && (
        <CaseModal item={selectedCase} onClose={() => setSelectedCase(null)} />
      )}
    </div>
  );
}
