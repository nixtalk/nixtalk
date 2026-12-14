import React from 'react';
import {
  Languages,
  MessageSquare,
  Radio,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Globe2,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../common/Button';

interface WelcomeScreenProps {
  onGetStarted: () => void;
  onOpenRoadmap: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onGetStarted,
  onOpenRoadmap,
}) => {
  return (
    <div className="min-h-screen bg-[#F7F6FF] dark:bg-[#100D2B] text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-[#7958F5] selection:text-white">
      {/* Top Bar */}
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7958F5] to-[#3878F6] flex items-center justify-center text-white shadow-lg shadow-[#7958F5]/30">
            <Languages className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              NixTalk
            </span>
            <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff]">
              Stage 1
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onOpenRoadmap}>
            View Roadmap
          </Button>
          <Button variant="primary" size="sm" onClick={onGetStarted}>
            Enter App
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto px-6 py-12 lg:py-16 text-center flex flex-col items-center">
        {/* Anti-slop: clean kicker without pulsing dots or code comments */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff] text-xs font-semibold mb-6 border border-[#7958F5]/20">
          <Globe2 className="w-3.5 h-3.5" />
          <span>Stage 1: Project Foundation & Interactive UI</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-3xl leading-tight">
          Connect. Speak. Learn.
        </h1>

        <p className="mt-5 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          The premium social messaging and language-learning space. Drop into live voice rooms, practice with native speakers, and master new languages through natural conversation.
        </p>

        {/* CTA Group */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
          <Button
            variant="primary"
            size="lg"
            onClick={onGetStarted}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="w-full sm:w-auto shadow-lg shadow-[#7958F5]/30"
          >
            Get Started with Demo Profile
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={onOpenRoadmap}
            className="w-full sm:w-auto"
          >
            Review 5-Stage Architecture
          </Button>
        </div>

        {/* Notice of Stage 1 */}
        <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <CheckCircle2 className="w-4 h-4 text-[#24C58A]" />
          <span>Complete UI foundation with full navigation & working interactive state</span>
        </div>

        {/* 3 Pillars Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left w-full">
          {/* Card 1: Chats */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-sm hover:border-[#7958F5]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff] flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Bilingual Messaging
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Direct & group chats with inline translation toggles, media attachments, and real-time conversation filters.
            </p>
            <div className="mt-4 text-xs font-semibold text-[#7958F5] dark:text-[#a085ff]">
              Interactive composer active
            </div>
          </div>

          {/* Card 2: Voice Rooms */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-sm hover:border-[#3878F6]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#3878F6]/10 text-[#3878F6] dark:text-[#7bb0ff] flex items-center justify-center mb-4">
              <Radio className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Drop-In Voice Rooms
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Join active audio spaces by target language & CEFR level. Hop on stage to speak or listen comfortably as an audience member.
            </p>
            <div className="mt-4 text-xs font-semibold text-[#3878F6] dark:text-[#7bb0ff]">
              Visual stage & controls ready
            </div>
          </div>

          {/* Card 3: Learn */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-sm hover:border-[#24C58A]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#24C58A]/10 text-[#1da674] dark:text-[#38e0a3] flex items-center justify-center mb-4">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Vocabulary & Quizzes
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Interactive flashcard flip decks with native phonetics, contextual sentences, and rapid multiple-choice quizzes.
            </p>
            <div className="mt-4 text-xs font-semibold text-[#24C58A] dark:text-[#38e0a3]">
              Daily streak & quiz engine active
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-[#2B2363] py-6 px-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 NixTalk. Built with modern React, TypeScript & Tailwind CSS.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Stage 1 of 5: Project Foundation and UI</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
