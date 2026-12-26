import React from 'react';
import { Coffee, Briefcase, ShoppingBag, MapPin, Utensils, Users, Plane, GraduationCap } from 'lucide-react';

export interface TutorScenario {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  role: string;
  level: string;
  objective?: string;
}

export const TUTOR_SCENARIOS: TutorScenario[] = [
  {
    id: 'intro',
    title: 'Introducing Yourself',
    description: 'Practice basic greetings, stating your name, origin, hobbies, and asking about the other person.',
    icon: <Users className="w-5 h-5" />,
    level: 'A1',
    role: 'Friendly Local',
    objective: 'Introduce yourself naturally and share 2-3 personal details.',
  },
  {
    id: 'cafe',
    title: 'Ordering at a Café',
    description: 'Order your favorite drink and a snack, ask about ingredients or prices, and ask for the check.',
    icon: <Coffee className="w-5 h-5" />,
    level: 'A1-A2',
    role: 'Café Barista',
    objective: 'Order a beverage and pastry, ask about oat milk or prices, and pay the bill.',
  },
  {
    id: 'directions',
    title: 'Asking for Directions',
    description: 'Find your way to the train station or a museum by understanding landmarks and turns.',
    icon: <MapPin className="w-5 h-5" />,
    level: 'A2',
    role: 'Local Pedestrian',
    objective: 'Ask how to reach a destination and confirm directions.',
  },
  {
    id: 'shopping',
    title: 'Shopping for Clothes',
    description: 'Ask about sizes, colors, fitting rooms, and prices in a clothing store.',
    icon: <ShoppingBag className="w-5 h-5" />,
    level: 'A2-B1',
    role: 'Clothing Store Associate',
    objective: 'Find a specific clothing item, ask to try it on, and inquire about discounts.',
  },
  {
    id: 'restaurant',
    title: 'Dinner at a Restaurant',
    description: 'Request a table, ask for chef recommendations, order a multi-course meal, and pay.',
    icon: <Utensils className="w-5 h-5" />,
    level: 'B1',
    role: 'Restaurant Server',
    objective: 'Book or request a table, discuss menu options, and order dinner.',
  },
  {
    id: 'travel',
    title: 'Airport & Travel',
    description: 'Check in for your flight, verify luggage allowances, and ask about boarding gates.',
    icon: <Plane className="w-5 h-5" />,
    level: 'B1-B2',
    role: 'Airport Gate Agent',
    objective: 'Present your ticket, check baggage, and ask gate & departure details.',
  },
  {
    id: 'interview',
    title: 'Job Interview',
    description: 'Answer common interview questions, present your work experience, and highlight your strengths.',
    icon: <Briefcase className="w-5 h-5" />,
    level: 'B2-C1',
    role: 'Hiring Manager',
    objective: 'Introduce your qualifications, explain past projects, and answer behavioral questions.',
  },
  {
    id: 'university',
    title: 'University Life',
    description: 'Discuss courses, professors, study groups, and campus activities with a fellow student.',
    icon: <GraduationCap className="w-5 h-5" />,
    level: 'C1-C2',
    role: 'Fellow University Student',
    objective: 'Talk about academic subjects, schedule study sessions, and share campus tips.',
  },
];

interface TutorScenarioSelectorProps {
  onSelect: (scenario: TutorScenario) => void;
  selectedId?: string;
}

export const TutorScenarioSelector: React.FC<TutorScenarioSelectorProps> = ({ onSelect, selectedId }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      {TUTOR_SCENARIOS.map((scenario) => {
        const isSelected = selectedId === scenario.id;
        return (
          <div
            key={scenario.id}
            onClick={() => onSelect(scenario)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(scenario);
              }
            }}
            className={`group relative flex flex-col justify-between p-4 sm:p-5 rounded-xl border transition-colors duration-150 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] ${
              isSelected
                ? 'border-[#7655F6] bg-[#7655F6]/[0.05] dark:bg-[#7655F6]/12'
                : 'border-slate-200 dark:border-[#2A225E] bg-white dark:bg-[#161238] hover:border-[#7655F6]/50 hover:bg-slate-50/60 dark:hover:bg-[#1D1847]'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                    isSelected
                      ? 'bg-[#7655F6] text-white'
                      : 'bg-slate-100 dark:bg-[#1D1847] text-slate-600 dark:text-slate-300 group-hover:text-[#7655F6] dark:group-hover:text-[#b8a5ff]'
                  }`}
                >
                  {scenario.icon}
                </div>
                <span className="text-[12px] font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                  {scenario.level}
                </span>
              </div>

              <h4 className="font-semibold text-[#1F1B35] dark:text-white text-[15px] mb-1 group-hover:text-[#7655F6] dark:group-hover:text-[#b8a5ff] transition-colors">
                {scenario.title}
              </h4>

              <p className="text-[12px] font-medium text-[#5B3BD6] dark:text-[#C4B5FD] mb-2">
                Role: {scenario.role}
              </p>

              <p className="text-[13px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {scenario.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#221C4D] flex items-center justify-between gap-3">
              <span className="text-[12px] text-slate-400 dark:text-slate-500 truncate">
                {scenario.objective}
              </span>
              <span className="text-[12.5px] font-semibold text-[#7655F6] dark:text-[#b8a5ff] whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
                Start &rarr;
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
