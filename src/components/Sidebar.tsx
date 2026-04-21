import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Zap,
  FlaskConical,
  BrainCircuit,
  Target,
  Layers,
  HelpCircle,
  GraduationCap,
} from "lucide-react";

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const menuItems = [
  { id: "intro", label: "Введение", icon: BookOpen },
  { id: "theory", label: "Теория", icon: Layers },
  { id: "types", label: "Виды магнитов", icon: Target },
  { id: "solenoid", label: "Соленоид", icon: Zap },
  { id: "simulation", label: "Симуляция", icon: FlaskConical },
  { id: "formulas", label: "Формулы", icon: BrainCircuit },
  { id: "quiz", label: "Тест", icon: HelpCircle },
  { id: "summary", label: "Итоги", icon: GraduationCap },
];

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 w-10 h-10 flex items-center justify-center rounded-lg bg-dark-card border border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/10 transition-all duration-300 hover:shadow-[0_0_15px_#00f5ff40] cursor-pointer"
        style={{ boxShadow: "0 0 8px #00f5ff30" }}
      >
        {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-45 w-72 bg-dark-sidebar border-r border-neon-cyan/20 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          boxShadow: isOpen ? "4px 0 30px #00f5ff15" : "none",
        }}
      >
        {/* Header */}
        <div className="p-6 pt-16 border-b border-neon-cyan/10">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center"
              style={{ boxShadow: "0 0 10px #00f5ff30" }}
            >
              <Zap className="text-neon-cyan" size={22} />
            </div>
            <div>
              <h2
                className="text-lg font-bold text-neon-cyan"
                style={{
                  textShadow: "0 0 10px #00f5ff60",
                }}
              >
                Физика
              </h2>
              <p className="text-xs text-gray-400">10 класс</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-4 px-3">
            Навигация
          </p>
          <ul className="space-y-1">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onNavigate(item.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30"
                        : "text-gray-400 hover:bg-white/5 hover:text-gray-200 border border-transparent"
                    }`}
                    style={
                      isActive
                        ? { boxShadow: "0 0 10px #00f5ff20" }
                        : undefined
                    }
                  >
                    <span
                      className={`w-6 h-6 rounded flex items-center justify-center text-xs ${
                        isActive
                          ? "bg-neon-cyan/20 text-neon-cyan"
                          : "bg-white/5 text-gray-500"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-neon-cyan/10">
          <div className="bg-neon-magenta/5 rounded-lg p-3 border border-neon-magenta/20">
            <p className="text-xs text-neon-magenta font-medium">
              💡 Совет
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Проходите разделы последовательно для лучшего усвоения материала
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
