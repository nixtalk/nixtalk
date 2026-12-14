import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Lock,
  Play,
  RotateCcw,
  Clock,
  BookOpen,
  Award,
  Zap,
  Target,
  Sparkles,
} from 'lucide-react';
import { Course, CourseModule, Lesson, getLocalizedText } from '../../lib/courseCatalogData';
import { Button } from '../common/Button';

interface CourseOverviewProps {
  course: Course;
  nativeLanguageCode: string;
  nativeLanguage: string;
  courseProgress: Record<string, any>;
  onSelectLesson: (lesson: Lesson) => void;
  onBackToCatalog: () => void;
}

export const CourseOverview: React.FC<CourseOverviewProps> = ({
  course,
  nativeLanguageCode,
  nativeLanguage,
  courseProgress,
  onSelectLesson,
  onBackToCatalog,
}) => {
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    // Expand the first module by default
    const initial: Record<string, boolean> = {};
    if (course.modules && course.modules.length > 0) {
      initial[course.modules[0].id] = true;
    }
    return initial;
  });

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  // Flattened lessons list
  const allLessons = course.lessons || [];
  const totalLessons = allLessons.length;

  // Calculate completion
  const completedLessons = allLessons.filter(l => {
    const key = `${course.id}_${l.id}`;
    return courseProgress[key]?.status === 'completed';
  });
  const completedCount = completedLessons.length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  // Find the next lesson to continue
  const nextLesson = allLessons.find(l => {
    const key = `${course.id}_${l.id}`;
    return courseProgress[key]?.status !== 'completed';
  }) || allLessons[0];

  // Helper to determine if a lesson is locked
  const isLessonLocked = (lessonIndex: number): boolean => {
    if (lessonIndex === 0) return false;
    const prevLesson = allLessons[lessonIndex - 1];
    if (!prevLesson) return false;
    const prevKey = `${course.id}_${prevLesson.id}`;
    return courseProgress[prevKey]?.status !== 'completed';
  };

  const courseTitle = getLocalizedText(course.title, course.titleByNative, nativeLanguageCode);
  const courseDescription = getLocalizedText(course.description, course.descriptionByNative, nativeLanguageCode);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#7958F5] dark:hover:text-[#a085ff] transition-colors cursor-pointer py-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Course Catalog</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{course.language}</span>
          <span aria-hidden="true">·</span>
          <span>{course.level}</span>
          <span aria-hidden="true">·</span>
          <span>Explanation: {nativeLanguage}</span>
        </div>
      </div>

      {/* Hero Overview Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-sm relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{course.flag}</span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7958F5]">
                    {course.standard} Pathway
                  </span>
                  <span className="text-xs text-slate-400 font-medium">·</span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {course.level}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-0.5">
                  {courseTitle}
                </h2>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {courseDescription}
            </p>

            {/* Learning Objectives */}
            {course.learningObjectives && course.learningObjectives.length > 0 && (
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-[#7958F5]" />
                  What You Will Master:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {course.learningObjectives.map((obj, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Progress & CTA Panel */}
          <div className="lg:w-72 shrink-0 p-5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Course Progress</span>
                <span className="font-bold text-[#7958F5] tabular-nums">{progressPercent}%</span>
              </div>
              <div className="w-full h-2 bg-slate-200 dark:bg-[#2B2363] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#7958F5] to-[#3878F6] rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1.5 tabular-nums">
                <span>{completedCount} of {totalLessons} lessons completed</span>
                <span>{course.estimatedDuration}</span>
              </div>
            </div>

            {nextLesson && (
              <Button
                variant="primary"
                className="w-full shadow-md shadow-[#7958F5]/25"
                leftIcon={<Play className="w-4 h-4 fill-current" />}
                onClick={() => onSelectLesson(nextLesson)}
              >
                {completedCount === 0 ? 'Start Course' : completedCount === totalLessons ? 'Review Course' : 'Continue Learning'}
              </Button>
            )}

            <div className="pt-2 border-t border-slate-200/60 dark:border-[#2B2363] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> {course.modules.length} Modules
              </span>
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> CEFR / JLPT Aligned
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Modules & Lessons List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#7958F5]" />
            Curriculum Structure
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Sequential lesson progression
          </span>
        </div>

        <div className="space-y-3">
          {course.modules.map((module: CourseModule, mIdx: number) => {
            const isExpanded = Boolean(expandedModules[module.id]);
            const moduleLessons = module.lessons || [];
            const moduleCompletedCount = moduleLessons.filter(l => {
              const key = `${course.id}_${l.id}`;
              return courseProgress[key]?.status === 'completed';
            }).length;

            const modTitle = getLocalizedText(module.title, module.titleByNative, nativeLanguageCode);

            return (
              <div
                key={module.id}
                className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] overflow-hidden transition-all shadow-xs"
              >
                {/* Module Header Toggle */}
                <div
                  onClick={() => toggleModule(module.id)}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-[#130F35]/50 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#7958F5]/10 text-[#7958F5] flex items-center justify-center font-bold text-xs shrink-0">
                      M{mIdx + 1}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {modTitle}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {module.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-slate-400 tabular-nums hidden sm:inline">
                      {moduleCompletedCount} / {moduleLessons.length}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </div>

                {/* Lessons in Module */}
                {isExpanded && (
                  <div className="border-t border-slate-100 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363] bg-slate-50/40 dark:bg-[#130F35]/40">
                    {moduleLessons.map((lesson: Lesson) => {
                      const globalLessonIndex = allLessons.findIndex(l => l.id === lesson.id);
                      const locked = isLessonLocked(globalLessonIndex);
                      const key = `${course.id}_${lesson.id}`;
                      const progress = courseProgress[key];
                      const isCompleted = progress?.status === 'completed';
                      const isInProgress = progress?.status === 'in_progress';

                      const lessonTitle = getLocalizedText(lesson.title, lesson.titleByNative, nativeLanguageCode);

                      return (
                        <div
                          key={lesson.id}
                          className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                            locked ? 'opacity-60 bg-slate-100/50 dark:bg-slate-900/30' : 'hover:bg-white dark:hover:bg-[#18143F]'
                          }`}
                        >
                          <div className="flex items-start sm:items-center gap-3 min-w-0">
                            <div className="mt-0.5 sm:mt-0 shrink-0">
                              {isCompleted ? (
                                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                                  <CheckCircle2 className="w-4 h-4" />
                                </div>
                              ) : isInProgress ? (
                                <div className="w-7 h-7 rounded-lg bg-[#7958F5]/10 text-[#7958F5] flex items-center justify-center">
                                  <Zap className="w-4 h-4 fill-current animate-pulse" />
                                </div>
                              ) : locked ? (
                                <div className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-[#2B2363] text-slate-400 flex items-center justify-center">
                                  <Lock className="w-3.5 h-3.5" />
                                </div>
                              ) : (
                                <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-[#2B2363] text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold text-xs">
                                  {lesson.lessonNumber}
                                </div>
                              )}
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                                  {lessonTitle}
                                </h5>
                                {isCompleted && (
                                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
                                    Done
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" /> {lesson.estimatedMinutes} min
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{lesson.vocabulary?.length || 0} vocabulary</span>
                                <span aria-hidden="true">·</span>
                                <span>{lesson.items?.length || 0} exercises</span>
                              </div>
                            </div>
                          </div>

                          <div className="shrink-0 flex items-center justify-end">
                            <Button
                              size="sm"
                              variant={isCompleted ? 'outline' : locked ? 'ghost' : 'primary'}
                              disabled={locked}
                              onClick={() => onSelectLesson(lesson)}
                              leftIcon={
                                isCompleted ? (
                                  <RotateCcw className="w-3.5 h-3.5" />
                                ) : locked ? (
                                  <Lock className="w-3.5 h-3.5" />
                                ) : (
                                  <Play className="w-3.5 h-3.5 fill-current" />
                                )
                              }
                            >
                              {isCompleted ? 'Review' : isInProgress ? 'Resume' : locked ? 'Locked' : 'Start'}
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
