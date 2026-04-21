import { useState, useRef, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import SolenoidSVG from "./components/SolenoidSVG";
import QuizSection from "./components/QuizSection";
import {
  Magnet,
  Zap,
  ArrowRight,
  BookOpen,
  Lightbulb,
  Cpu,
  HeartPulse,
  Factory,
  Gauge,
  ChevronDown,
  Star,
} from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("intro");
  const [current, setCurrent] = useState(3);
  const [turns, setTurns] = useState(8);
  const [showField, setShowField] = useState(true);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    const el = sectionRefs.current[section];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const mu0 = 4 * Math.PI * 1e-7;
  const n = turns * 100; // turns per meter (assuming 1cm per turn)
  const B = mu0 * n * Math.abs(current);

  return (
    <div className="min-h-screen bg-dark-bg text-gray-200">
      <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ===== INTRO SECTION ===== */}
        <section
          id="intro"
          ref={(el) => { sectionRefs.current["intro"] = el; }}
          className="min-h-screen flex flex-col justify-center py-16"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-sm mb-6">
              <BookOpen size={14} />
              Физика • 10 класс
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-neon-cyan via-white to-neon-magenta bg-clip-text text-transparent"
            >
              Искусственные магниты
            </h1>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-6 neon-text text-neon-cyan"
            >
              Соленоид
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Интерактивный урок по электромагнетизму. Изучите принцип работы
              соленоида, визуализируйте магнитное поле и проверьте свои знания.
            </p>
          </div>

          {/* Animated solenoid preview */}
          <div className="max-w-lg mx-auto mb-12 float-animation">
            <div className="bg-dark-card rounded-2xl p-6 neon-box">
              <SolenoidSVG current={2} turns={6} showField={true} />
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => handleNavigate("theory")}
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan/20 to-neon-magenta/20 text-white font-medium border border-neon-cyan/30 hover:from-neon-cyan/30 hover:to-neon-magenta/30 transition-all duration-300 cursor-pointer"
              style={{ boxShadow: "0 0 20px #00f5ff20" }}
            >
              Начать урок
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>

          <div className="flex justify-center mt-12 animate-bounce">
            <ChevronDown size={24} className="text-gray-600" />
          </div>
        </section>

        {/* ===== THEORY SECTION ===== */}
        <section
          id="theory"
          ref={(el) => { sectionRefs.current["theory"] = el; }}
          className="py-16"
        >
          <SectionHeader
            icon={<BookOpen className="text-neon-cyan" size={24} />}
            title="Теоретические основы"
            subtitle="Магнитное поле и его природа"
          />

          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <NeonCard color="cyan">
              <h3 className="text-lg font-semibold text-neon-cyan mb-3">
                🧲 Что такое магнит?
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Магнит — тело, обладающее собственным магнитным полем. Различают{" "}
                <span className="text-neon-cyan font-medium">
                  естественные магниты
                </span>{" "}
                (магнитный железняк — магнетит Fe₃O₄) и{" "}
                <span className="text-neon-magenta font-medium">
                  искусственные магниты
                </span>
                , созданные человеком путём намагничивания.
              </p>
            </NeonCard>

            <NeonCard color="magenta">
              <h3 className="text-lg font-semibold text-neon-magenta mb-3">
                ⚡ Магнитное поле тока
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                В 1820 году{" "}
                <span className="text-neon-yellow font-medium">
                  Ханс Кристиан Эрстед
                </span>{" "}
                обнаружил, что электрический ток создаёт магнитное поле вокруг
                проводника. Это открытие связало электричество и магнетизм.
              </p>
            </NeonCard>
          </div>

          <NeonCard color="cyan">
            <h3 className="text-lg font-semibold text-white mb-4">
              📐 Магнитная индукция
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              <span className="text-neon-cyan font-medium">
                Магнитная индукция (B)
              </span>{" "}
              — векторная величина, характеризующая магнитное поле в каждой
              точке пространства. Единица измерения — Тесла (Тл).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InfoBadge
                label="Единица"
                value="1 Тл = 1 Вб/м²"
                color="cyan"
              />
              <InfoBadge
                label="Земля"
                value="≈ 50 мкТл"
                color="green"
              />
              <InfoBadge
                label="МРТ сканер"
                value="1.5 – 3 Тл"
                color="magenta"
              />
            </div>
          </NeonCard>
        </section>

        {/* ===== TYPES SECTION ===== */}
        <section
          id="types"
          ref={(el) => { sectionRefs.current["types"] = el; }}
          className="py-16"
        >
          <SectionHeader
            icon={<Magnet className="text-neon-magenta" size={24} />}
            title="Виды искусственных магнитов"
            subtitle="Классификация и применение"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                id: "permanent",
                title: "Постоянные магниты",
                icon: "🧲",
                color: "cyan" as const,
                desc: "Изготавливаются из ферромагнитных материалов (сталь, альнико, неодим). Сохраняют намагниченность длительное время.",
                details:
                  "Материалы: NdFeB (неодимовые) — самые мощные, SmCo (самарий-кобальтовые) — устойчивы к температуре, ферриты — дешёвые и широко доступные.",
              },
              {
                id: "electro",
                title: "Электромагниты",
                icon: "⚡",
                color: "magenta" as const,
                desc: "Создают магнитное поле при прохождении тока. Поле можно регулировать, изменяя силу тока.",
                details:
                  "Основа — соленоид с ферромагнитным сердечником. Используются в реле, подъёмных кранах, замках, динамиках, электродвигателях.",
              },
              {
                id: "temp",
                title: "Временные магниты",
                icon: "⏱️",
                color: "cyan" as const,
                desc: "Материалы из мягкого железа, которые намагничиваются в присутствии внешнего поля и размагничиваются при его удалении.",
                details:
                  "Применяются в трансформаторах, электромагнитных муфтах. Мягкое железо имеет узкую петлю гистерезиса — легко перемагничивается.",
              },
            ].map((item) => (
              <div
                key={item.id}
                className={`bg-dark-card rounded-xl p-5 border cursor-pointer transition-all duration-300 ${
                  item.color === "cyan"
                    ? "border-neon-cyan/20 hover:border-neon-cyan/50"
                    : "border-neon-magenta/20 hover:border-neon-magenta/50"
                }`}
                style={{
                  boxShadow:
                    expandedCard === item.id
                      ? item.color === "cyan"
                        ? "0 0 20px #00f5ff20"
                        : "0 0 20px #ff00ff20"
                      : undefined,
                }}
                onClick={() =>
                  setExpandedCard(expandedCard === item.id ? null : item.id)
                }
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3
                  className={`font-semibold mb-2 ${
                    item.color === "cyan"
                      ? "text-neon-cyan"
                      : "text-neon-magenta"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 mb-3">{item.desc}</p>
                {expandedCard === item.id && (
                  <div className="mt-3 pt-3 border-t border-white/5">
                    <p className="text-sm text-gray-300">{item.details}</p>
                  </div>
                )}
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${
                      expandedCard === item.id ? "rotate-180" : ""
                    }`}
                  />
                  {expandedCard === item.id ? "Свернуть" : "Подробнее"}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== SOLENOID SECTION ===== */}
        <section
          id="solenoid"
          ref={(el) => { sectionRefs.current["solenoid"] = el; }}
          className="py-16"
        >
          <SectionHeader
            icon={<Zap className="text-neon-green" size={24} />}
            title="Соленоид"
            subtitle="Устройство и принцип работы"
          />

          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <NeonCard color="cyan">
              <h3 className="text-lg font-semibold text-neon-cyan mb-3">
                📖 Определение
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                <span className="text-neon-cyan font-semibold">Соленоид</span>{" "}
                — цилиндрическая катушка, состоящая из большого числа витков
                проводника, намотанных на каркас. При прохождении электрического
                тока создаёт{" "}
                <span className="text-neon-green font-medium">
                  однородное магнитное поле
                </span>{" "}
                внутри себя.
              </p>
            </NeonCard>

            <NeonCard color="magenta">
              <h3 className="text-lg font-semibold text-neon-magenta mb-3">
                🖐️ Правило правой руки
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Обхватите соленоид правой рукой так, чтобы{" "}
                <span className="text-neon-yellow font-medium">
                  четыре пальца
                </span>{" "}
                указывали направление тока в витках. Тогда{" "}
                <span className="text-neon-green font-medium">
                  большой палец
                </span>{" "}
                укажет направление вектора магнитной индукции (северный полюс).
              </p>
            </NeonCard>
          </div>

          {/* Properties */}
          <div className="bg-dark-card rounded-xl p-6 neon-box mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">
              ✨ Свойства магнитного поля соленоида
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Однородность",
                  desc: "Внутри длинного соленоида поле однородно — B = const",
                  icon: "📏",
                },
                {
                  title: "Направление",
                  desc: "Линии B параллельны оси соленоида внутри",
                  icon: "➡️",
                },
                {
                  title: "Вне соленоида",
                  desc: "Поле аналогично полю постоянного полосового магнита",
                  icon: "🌐",
                },
                {
                  title: "Усиление",
                  desc: "Сердечник из ферромагнетика усиливает поле в μ раз",
                  icon: "📈",
                },
              ].map((prop, i) => (
                <div
                  key={i}
                  className="flex gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5"
                >
                  <span className="text-2xl">{prop.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-neon-cyan">
                      {prop.title}
                    </p>
                    <p className="text-xs text-gray-400">{prop.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Applications */}
          <h3 className="text-lg font-semibold text-white mb-4">
            🔧 Применение соленоидов
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                icon: <HeartPulse size={24} />,
                label: "МРТ",
                desc: "Медицинская диагностика",
              },
              {
                icon: <Factory size={24} />,
                label: "Промышленность",
                desc: "Электромагнитные краны",
              },
              {
                icon: <Cpu size={24} />,
                label: "Электроника",
                desc: "Реле и клапаны",
              },
              {
                icon: <Gauge size={24} />,
                label: "Наука",
                desc: "Ускорители частиц",
              },
            ].map((app, i) => (
              <div
                key={i}
                className="bg-dark-card rounded-xl p-4 border border-dark-border hover:border-neon-cyan/30 transition-all text-center group"
              >
                <div className="text-neon-cyan mb-2 flex justify-center group-hover:scale-110 transition-transform">
                  {app.icon}
                </div>
                <p className="text-sm font-medium text-white">{app.label}</p>
                <p className="text-xs text-gray-500 mt-1">{app.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== SIMULATION SECTION ===== */}
        <section
          id="simulation"
          ref={(el) => { sectionRefs.current["simulation"] = el; }}
          className="py-16"
        >
          <SectionHeader
            icon={<Lightbulb className="text-neon-yellow" size={24} />}
            title="Интерактивная симуляция"
            subtitle="Изменяйте параметры и наблюдайте за полем"
          />

          <div className="bg-dark-card rounded-2xl p-6 glow-border-animated border-2 mb-8">
            <SolenoidSVG
              current={current}
              turns={turns}
              showField={showField}
            />
          </div>

          {/* Controls */}
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <div className="bg-dark-card rounded-xl p-5 neon-box">
              <label className="text-sm text-neon-cyan font-medium mb-3 block">
                ⚡ Сила тока: {current} А
              </label>
              <input
                type="range"
                min="-10"
                max="10"
                step="0.5"
                value={current}
                onChange={(e) => setCurrent(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #ff00ff, #111128 ${
                    ((current + 10) / 20) * 100
                  }%, #00f5ff)`,
                }}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>−10 А</span>
                <span>0</span>
                <span>+10 А</span>
              </div>
            </div>

            <div className="bg-dark-card rounded-xl p-5 neon-box">
              <label className="text-sm text-neon-magenta font-medium mb-3 block">
                🔄 Число витков: {turns}
              </label>
              <input
                type="range"
                min="2"
                max="20"
                step="1"
                value={turns}
                onChange={(e) => setTurns(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #ff00ff ${
                    ((turns - 2) / 18) * 100
                  }%, #1a1a3e ${((turns - 2) / 18) * 100}%)`,
                }}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>2</span>
                <span>20</span>
              </div>
            </div>

            <div className="bg-dark-card rounded-xl p-5 neon-box">
              <label className="text-sm text-neon-green font-medium mb-3 block">
                🧭 Силовые линии
              </label>
              <button
                onClick={() => setShowField(!showField)}
                className={`w-full py-3 rounded-lg font-medium text-sm transition-all cursor-pointer ${
                  showField
                    ? "bg-neon-green/20 text-neon-green border border-neon-green/30"
                    : "bg-white/5 text-gray-400 border border-white/10"
                }`}
                style={
                  showField
                    ? { boxShadow: "0 0 15px #39ff1420" }
                    : undefined
                }
              >
                {showField ? "✓ Включено" : "✕ Выключено"}
              </button>
            </div>
          </div>

          {/* Computed values */}
          <div className="bg-dark-card rounded-xl p-6 neon-box-magenta">
            <h3 className="text-lg font-semibold text-neon-magenta mb-4">
              📊 Рассчитанные значения
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ComputedValue
                label="Индукция B"
                value={`${(B * 1000).toFixed(2)} мТл`}
                color="cyan"
              />
              <ComputedValue
                label="Плотность витков n"
                value={`${n} вит/м`}
                color="magenta"
              />
              <ComputedValue
                label="Ток I"
                value={`${Math.abs(current)} А`}
                color="green"
              />
              <ComputedValue
                label="Направление"
                value={current > 0 ? "→ (прямое)" : current < 0 ? "← (обратное)" : "нет тока"}
                color="yellow"
              />
            </div>
          </div>
        </section>

        {/* ===== FORMULAS SECTION ===== */}
        <section
          id="formulas"
          ref={(el) => { sectionRefs.current["formulas"] = el; }}
          className="py-16"
        >
          <SectionHeader
            icon={<Star className="text-neon-yellow" size={24} />}
            title="Основные формулы"
            subtitle="Математическое описание"
          />

          <div className="space-y-6">
            <FormulaCard
              title="Магнитная индукция соленоида"
              formula="B = μ₀ · n · I"
              description="B — магнитная индукция (Тл), μ₀ — магнитная постоянная (4π×10⁻⁷ Гн/м), n — число витков на единицу длины (1/м), I — сила тока (А)"
              color="cyan"
            />
            <FormulaCard
              title="С учётом сердечника"
              formula="B = μ₀ · μ · n · I"
              description="μ — относительная магнитная проницаемость материала сердечника. Для железа μ ≈ 1000–10000, что многократно усиливает поле."
              color="magenta"
            />
            <FormulaCard
              title="Плотность витков"
              formula="n = N / L"
              description="N — общее число витков, L — длина соленоида (м). Чем больше витков на единицу длины, тем сильнее поле."
              color="green"
            />
            <FormulaCard
              title="Магнитный поток"
              formula="Φ = B · S · cos α"
              description="Φ — магнитный поток (Вб), B — индукция (Тл), S — площадь контура (м²), α — угол между вектором B и нормалью к поверхности."
              color="yellow"
            />
            <FormulaCard
              title="Индуктивность соленоида"
              formula="L = μ₀ · μ · n² · V"
              description="L — индуктивность (Гн), V — объём соленоида (м³). Индуктивность характеризует способность соленоида накапливать энергию магнитного поля."
              color="cyan"
            />
          </div>
        </section>

        {/* ===== QUIZ SECTION ===== */}
        <section
          id="quiz"
          ref={(el) => { sectionRefs.current["quiz"] = el; }}
          className="py-16"
        >
          <SectionHeader
            icon={<Lightbulb className="text-neon-orange" size={24} />}
            title="Проверь себя"
            subtitle="Тест по пройденному материалу"
          />

          <div className="bg-dark-card rounded-2xl p-6 sm:p-8 neon-box">
            <QuizSection />
          </div>
        </section>

        {/* ===== SUMMARY SECTION ===== */}
        <section
          id="summary"
          ref={(el) => { sectionRefs.current["summary"] = el; }}
          className="py-16"
        >
          <SectionHeader
            icon={<Star className="text-neon-green" size={24} />}
            title="Итоги урока"
            subtitle="Ключевые выводы"
          />

          <div className="bg-dark-card rounded-2xl p-6 sm:p-8 neon-box mb-8">
            <h3 className="text-xl font-bold text-white mb-6">
              📝 Что мы узнали:
            </h3>
            <div className="space-y-4">
              {[
                "Искусственные магниты создаются путём намагничивания ферромагнитных материалов или пропусканием тока через проводник",
                "Соленоид — катушка с большим числом витков, создающая однородное магнитное поле внутри себя",
                "Магнитная индукция внутри соленоида: B = μ₀nI — пропорциональна току и плотности витков",
                "Направление поля определяется правилом правой руки",
                "Ферромагнитный сердечник усиливает поле в μ раз, превращая соленоид в электромагнит",
                "Соленоиды используются в электродвигателях, реле, МРТ, ускорителях частиц и др.",
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div
                    className="w-7 h-7 rounded-lg bg-neon-cyan/10 flex items-center justify-center shrink-0 text-xs text-neon-cyan font-bold mt-0.5"
                    style={{ boxShadow: "0 0 8px #00f5ff20" }}
                  >
                    {i + 1}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Extra resources */}
          <div className="bg-gradient-to-r from-neon-cyan/5 to-neon-magenta/5 rounded-xl p-6 border border-neon-cyan/10">
            <h3 className="text-lg font-semibold text-white mb-4">
              📚 Дополнительные материалы
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Учебник Мякишев Г.Я. — §§ о магнитном поле тока",
                "Закон Био-Савара-Лапласа",
                "Теорема Ампера о циркуляции",
                "Магнитные свойства вещества",
              ].map((res, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-sm text-gray-400"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
                  {res}
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 text-sm">
              Интерактивный урок по физике • 10 класс •{" "}
              <span className="text-neon-cyan">Электромагнетизм</span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

/* ===== HELPER COMPONENTS ===== */

function SectionHeader({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div
          className="w-10 h-10 rounded-lg bg-dark-card flex items-center justify-center border border-white/10"
          style={{ boxShadow: "0 0 10px #00f5ff15" }}
        >
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-neon-cyan/30 via-neon-magenta/20 to-transparent mt-4" />
    </div>
  );
}

function NeonCard({
  children,
  color,
}: {
  children: React.ReactNode;
  color: "cyan" | "magenta";
}) {
  return (
    <div
      className={`bg-dark-card rounded-xl p-5 border transition-all ${
        color === "cyan"
          ? "border-neon-cyan/20 hover:border-neon-cyan/40"
          : "border-neon-magenta/20 hover:border-neon-magenta/40"
      }`}
      style={{
        boxShadow:
          color === "cyan"
            ? "0 0 5px #00f5ff10, inset 0 0 5px #00f5ff05"
            : "0 0 5px #ff00ff10, inset 0 0 5px #ff00ff05",
      }}
    >
      {children}
    </div>
  );
}

function InfoBadge({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: "cyan" | "green" | "magenta";
}) {
  const colorMap = {
    cyan: "text-neon-cyan bg-neon-cyan/10 border-neon-cyan/20",
    green: "text-neon-green bg-neon-green/10 border-neon-green/20",
    magenta: "text-neon-magenta bg-neon-magenta/10 border-neon-magenta/20",
  };
  return (
    <div className={`rounded-lg p-3 border ${colorMap[color]} text-center`}>
      <p className="text-xs opacity-70 mb-1">{label}</p>
      <p className="text-sm font-bold">{value}</p>
    </div>
  );
}

function ComputedValue({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: "cyan" | "magenta" | "green" | "yellow";
}) {
  const colorMap = {
    cyan: "text-neon-cyan",
    magenta: "text-neon-magenta",
    green: "text-neon-green",
    yellow: "text-neon-yellow",
  };
  return (
    <div className="text-center p-3 rounded-lg bg-white/[0.02] border border-white/5">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className={`text-lg font-bold ${colorMap[color]}`}>{value}</p>
    </div>
  );
}

function FormulaCard({
  title,
  formula,
  description,
  color,
}: {
  title: string;
  formula: string;
  description: string;
  color: "cyan" | "magenta" | "green" | "yellow";
}) {
  const colorMap = {
    cyan: {
      border: "border-neon-cyan/20 hover:border-neon-cyan/40",
      text: "text-neon-cyan",
      bg: "bg-neon-cyan/5",
      glow: "#00f5ff",
    },
    magenta: {
      border: "border-neon-magenta/20 hover:border-neon-magenta/40",
      text: "text-neon-magenta",
      bg: "bg-neon-magenta/5",
      glow: "#ff00ff",
    },
    green: {
      border: "border-neon-green/20 hover:border-neon-green/40",
      text: "text-neon-green",
      bg: "bg-neon-green/5",
      glow: "#39ff14",
    },
    yellow: {
      border: "border-neon-yellow/20 hover:border-neon-yellow/40",
      text: "text-neon-yellow",
      bg: "bg-neon-yellow/5",
      glow: "#ffff00",
    },
  };
  const c = colorMap[color];

  return (
    <div
      className={`bg-dark-card rounded-xl p-5 border transition-all ${c.border}`}
      style={{ boxShadow: `0 0 5px ${c.glow}10` }}
    >
      <p className="text-sm text-gray-400 mb-2">{title}</p>
      <div
        className={`${c.bg} rounded-lg p-4 mb-3 text-center border border-white/5`}
      >
        <p
          className={`text-2xl font-bold ${c.text} font-mono`}
          style={{ textShadow: `0 0 10px ${c.glow}40` }}
        >
          {formula}
        </p>
      </div>
      <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}
