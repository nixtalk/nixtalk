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
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            className={`group relative flex flex-col justify-between p-5 rounded-2xl border-2 transition-all cursor-pointer text-left ${
              isSelected
                ? 'border-[#7958F5] bg-[#7958F5]/5 ring-4 ring-[#7958F5]/10 shadow-sm'
                : 'border-slate-100 dark:border-[#2B2363] hover:border-[#7958F5]/60 hover:bg-slate-50 dark:hover:bg-[#130F35] hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className={`p-3 rounded-xl transition-transform group-hover:scale-105 ${
                  isSelected 
                    ? 'bg-[#7958F5] text-white shadow-md shadow-[#7958F5]/20' 
                    : 'bg-slate-100 dark:bg-[#2B2363] text-slate-700 dark:text-slate-300'
                }`}>
                  {scenario.icon}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff] uppercase tracking-wider">
                    {scenario.level}
                  </span>
                </div>
              </div>

              <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1 group-hover:text-[#7958F5] transition-colors">
                {scenario.title}
              </h4>
              
              <div className="flex items-center gap-1 text-[11px] font-semibold text-purple-600 dark:text-purple-400 mb-2">
                <span>AI Role:</span>
                <span className="underline decoration-[#7958F5]/40">{scenario.role}</span>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {scenario.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between">
              <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium truncate max-w-[200px]">
                {scenario.objective}
              </span>
              <span className="text-xs font-bold text-[#7958F5] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                Start &rarr;
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
