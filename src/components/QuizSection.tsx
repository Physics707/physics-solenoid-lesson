import { useState } from "react";
import { CheckCircle, XCircle, RotateCcw, Trophy } from "lucide-react";

interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    text: "Что такое соленоид?",
    options: [
      "Постоянный магнит цилиндрической формы",
      "Катушка с большим числом витков проволоки, по которой протекает ток",
      "Прибор для измерения магнитного поля",
      "Электрический конденсатор особой формы",
    ],
    correct: 1,
    explanation:
      "Соленоид — это катушка, состоящая из большого числа витков проволоки, намотанной на цилиндрический каркас, по которой протекает электрический ток.",
  },
  {
    id: 2,
    text: "Какая формула описывает магнитное поле внутри соленоида?",
    options: ["B = μ₀I/2πr", "B = μ₀nI", "B = μ₀I/2R", "B = F/qv"],
    correct: 1,
    explanation:
      "Магнитная индукция внутри длинного соленоида B = μ₀nI, где μ₀ — магнитная постоянная, n — число витков на единицу длины, I — сила тока.",
  },
  {
    id: 3,
    text: "Как определить полюса соленоида?",
    options: [
      "По цвету проволоки",
      "По правилу буравчика (правой руки)",
      "По массе катушки",
      "По диаметру проволоки",
    ],
    correct: 1,
    explanation:
      "Полюса соленоида определяются по правилу правой руки: если обхватить соленоид правой рукой так, чтобы четыре пальца указывали направление тока в витках, то отогнутый большой палец укажет направление магнитного поля (северный полюс).",
  },
  {
    id: 4,
    text: "Какое поле создаёт соленоид внутри себя?",
    options: [
      "Неоднородное электрическое поле",
      "Однородное магнитное поле",
      "Гравитационное поле",
      "Переменное электромагнитное поле",
    ],
    correct: 1,
    explanation:
      "Внутри длинного соленоида создаётся практически однородное магнитное поле — линии магнитной индукции параллельны оси соленоида.",
  },
  {
    id: 5,
    text: "Что произойдёт с магнитным полем соленоида, если внутрь поместить железный сердечник?",
    options: [
      "Поле исчезнет",
      "Поле не изменится",
      "Поле значительно усилится",
      "Поле станет электрическим",
    ],
    correct: 2,
    explanation:
      "Железный сердечник намагничивается и значительно усиливает магнитное поле. Это принцип работы электромагнита. Индукция увеличивается в μ раз (μ — магнитная проницаемость материала).",
  },
  {
    id: 6,
    text: "Чему равна магнитная постоянная μ₀?",
    options: [
      "4π × 10⁻⁷ Гн/м",
      "9 × 10⁹ Н·м²/Кл²",
      "6.67 × 10⁻¹¹ Н·м²/кг²",
      "1.6 × 10⁻¹⁹ Кл",
    ],
    correct: 0,
    explanation:
      "Магнитная постоянная μ₀ = 4π × 10⁻⁷ Гн/м ≈ 1.257 × 10⁻⁶ Гн/м. Это фундаментальная физическая постоянная, характеризующая магнитные свойства вакуума.",
  },
  {
    id: 7,
    text: "Какое устройство является примером использования соленоида?",
    options: [
      "Лампа накаливания",
      "Электромагнитное реле",
      "Солнечная батарея",
      "Термометр",
    ],
    correct: 1,
    explanation:
      "Электромагнитное реле использует соленоид (электромагнит) для замыкания/размыкания контактов. Соленоиды также применяются в электродвигателях, генераторах, МРТ-сканерах и многих других устройствах.",
  },
  {
    id: 8,
    text: "Что происходит при увеличении числа витков соленоида?",
    options: [
      "Магнитное поле уменьшается",
      "Магнитное поле увеличивается",
      "Магнитное поле не изменяется",
      "Магнитное поле исчезает",
    ],
    correct: 1,
    explanation:
      "По формуле B = μ₀nI, магнитная индукция прямо пропорциональна n (числу витков на единицу длины). Увеличение числа витков ведёт к усилению поля.",
  },
];

export default function QuizSection() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const question = questions[currentQ];

  const handleSelect = (idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === question.correct) {
      setScore((s) => s + 1);
      setAnswers((a) => [...a, true]);
    } else {
      setAnswers((a) => [...a, false]);
    }
  };

  const handleNext = () => {
    if (currentQ + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowResult(false);
    }
  };

  const handleReset = () => {
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
    setAnswers([]);
  };

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);
    let grade = "";
    let gradeColor = "";
    if (percentage >= 90) {
      grade = "Отлично! 🌟";
      gradeColor = "text-neon-green";
    } else if (percentage >= 70) {
      grade = "Хорошо! 👍";
      gradeColor = "text-neon-cyan";
    } else if (percentage >= 50) {
      grade = "Удовлетворительно 📚";
      gradeColor = "text-neon-yellow";
    } else {
      grade = "Нужно повторить материал 📖";
      gradeColor = "text-neon-orange";
    }

    return (
      <div className="text-center py-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neon-cyan/10 mb-6" style={{ boxShadow: "0 0 30px #00f5ff30" }}>
          <Trophy className="text-neon-cyan" size={40} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Тест завершён!</h3>
        <p className={`text-xl font-semibold ${gradeColor} mb-4`}>{grade}</p>
        <div className="bg-dark-card rounded-xl p-6 neon-box max-w-md mx-auto mb-6">
          <p className="text-3xl font-bold text-neon-cyan mb-2">
            {score}/{questions.length}
          </p>
          <p className="text-gray-400">правильных ответов ({percentage}%)</p>
          <div className="mt-4 flex gap-2 justify-center flex-wrap">
            {answers.map((correct, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                  correct
                    ? "bg-neon-green/20 text-neon-green border border-neon-green/30"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                }`}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30 hover:bg-neon-cyan/20 transition-all cursor-pointer"
          style={{ boxShadow: "0 0 10px #00f5ff20" }}
        >
          <RotateCcw size={18} />
          Пройти заново
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-sm text-gray-400">
          Вопрос {currentQ + 1} из {questions.length}
        </span>
        <div className="flex-1 h-2 bg-dark-card rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-full transition-all duration-500"
            style={{
              width: `${((currentQ + 1) / questions.length) * 100}%`,
              boxShadow: "0 0 10px #00f5ff60",
            }}
          />
        </div>
        <span className="text-sm text-neon-cyan font-medium">
          {score} ✓
        </span>
      </div>

      {/* Question */}
      <div className="bg-dark-card rounded-xl p-6 neon-box mb-6">
        <p className="text-lg font-medium text-white">{question.text}</p>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, idx) => {
          let borderClass = "border-dark-border hover:border-neon-cyan/40";
          let bgClass = "bg-dark-card hover:bg-neon-cyan/5";
          let textClass = "text-gray-300";
          let icon = null;

          if (showResult) {
            if (idx === question.correct) {
              borderClass = "border-neon-green/50";
              bgClass = "bg-neon-green/10";
              textClass = "text-neon-green";
              icon = <CheckCircle size={20} className="text-neon-green" />;
            } else if (idx === selected && idx !== question.correct) {
              borderClass = "border-red-500/50";
              bgClass = "bg-red-500/10";
              textClass = "text-red-400";
              icon = <XCircle size={20} className="text-red-400" />;
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={showResult}
              className={`w-full text-left flex items-center gap-3 p-4 rounded-xl border ${borderClass} ${bgClass} ${textClass} transition-all duration-200 ${!showResult ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
                  showResult && idx === question.correct
                    ? "bg-neon-green/20 text-neon-green"
                    : showResult && idx === selected
                    ? "bg-red-500/20 text-red-400"
                    : "bg-white/5 text-gray-500"
                }`}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1">{option}</span>
              {icon}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {showResult && (
        <div className="bg-neon-cyan/5 border border-neon-cyan/20 rounded-xl p-5 mb-6">
          <p className="text-sm text-neon-cyan font-medium mb-1">💡 Пояснение:</p>
          <p className="text-sm text-gray-300">{question.explanation}</p>
        </div>
      )}

      {/* Next button */}
      {showResult && (
        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-neon-magenta/20 text-white border border-neon-cyan/30 hover:from-neon-cyan/30 hover:to-neon-magenta/30 transition-all cursor-pointer font-medium"
            style={{ boxShadow: "0 0 15px #00f5ff20" }}
          >
            {currentQ + 1 >= questions.length ? "Завершить тест" : "Следующий вопрос →"}
          </button>
        </div>
      )}
    </div>
  );
}
