import React from 'react';
import { CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';

interface RoadmapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoadmapModal: React.FC<RoadmapModalProps> = ({ isOpen, onClose }) => {
  const stages = [
    {
      number: 'Stage 1',
      title: 'Project Foundation and UI',
      status: 'completed',
      description:
        'NixTalk brand identity, color palette, responsive desktop/mobile layouts, Chats interface with working local composer, Voice Rooms visual stage, Discover partners/communities, Learn flashcards & quizzes, Profile & theme preferences.',
    },
    {
      number: 'Stage 2',
      title: 'Real Authentication, User Profiles & Secure Database',
      status: 'completed',
      description:
        'Provisioned Firebase Authentication (Email/Password & Google OAuth), Cloud Firestore user profiles, hardened security rules, 4-step onboarding, and persistent sessions across page reloads.',
    },
    {
      number: 'Stage 3',
      title: 'Real-Time Private & Group Messaging',
      status: 'completed',
      description:
        'Cloud Firestore real-time message sync, deterministic direct 1-to-1 conversations between registered users, multi-user language practice groups with admin controls, live unread counts, and real-time delivery tracking.',
    },
    {
      number: 'Stage 4',
      title: 'Live Voice Rooms & WebRTC Audio Engine',
      status: 'completed',
      description:
        'Multi-user live voice room architecture via LiveKit & Cloud Firestore, interactive stage roles (Host, Speaker, Listener), active speaker pulsing, hand-raising queue, host moderation tools, language practice guidance, and user safety reporting.',
    },
    {
      number: 'Stage 5',
      title: 'AI Language Coach, Personalized Learning & QA',
      status: 'completed',
      description:
        'Secure server-side Gemini 1.5 Flash AI Language Coach, level-adaptive practice sessions, private spaced-repetition vocabulary deck (SM-2), recall quizzes, personalized learning plan dashboard, and conversation-to-learning feedback.',
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="NixTalk 5-Stage Development Plan"
      description="Roadmap tracking progress across all project stages."
      maxWidth="lg"
      footer={
        <Button variant="primary" size="sm" onClick={onClose}>
          Got it
        </Button>
      }
    >
      <div className="space-y-4 py-1">
        {stages.map(st => {
          const isDone = st.status === 'completed';
          const isActive = st.status === 'active';
          return (
            <div
              key={st.number}
              className={`p-4 rounded-2xl border transition-all ${
                isActive
                  ? 'bg-[#7958F5]/10 border-[#7958F5]/50 text-slate-900 dark:text-white shadow-xs'
                  : isDone
                  ? 'bg-[#24C58A]/5 border-[#24C58A]/30 text-slate-900 dark:text-white'
                  : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  {isDone || isActive ? (
                    <CheckCircle2 className="w-4 h-4 text-[#24C58A]" />
                  ) : (
                    <Clock className="w-4 h-4 text-slate-400" />
                  )}
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#a085ff]">
                    {st.number}
                  </span>
                  <span className="text-slate-400">·</span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {st.title}
                  </h4>
                </div>

                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-[#7958F5]/20 text-[#7958F5] dark:text-[#a085ff]'
                      : isDone
                      ? 'bg-[#24C58A]/20 text-[#1da674] dark:text-[#38e0a3]'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {isActive ? 'Active & Live' : isDone ? 'Completed' : 'Upcoming'}
                </span>
              </div>
              <p className="text-xs leading-relaxed ml-6">
                {st.description}
              </p>
            </div>
          );
        })}
      </div>
    </Modal>
  );
};
