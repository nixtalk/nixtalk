import React, { useState } from 'react';
import {
  Brain,
  Target,
  Sparkles,
  Check,
  Edit2,
  Trash2,
  Plus,
  ShieldCheck,
  AlertTriangle,
  X,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import {
  CoachMemoryProfile,
  CompanionMemoryItem,
  MemoryCategory,
} from '../../lib/learningService';

interface CompanionMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  memory: CoachMemoryProfile | null;
  onAddItem: (category: MemoryCategory, text: string) => Promise<void>;
  onEditItem: (category: MemoryCategory, idOrValue: string, newText: string) => Promise<void>;
  onDeleteItem: (category: MemoryCategory, idOrValue: string) => Promise<void>;
  onUpdateStyle: (preferredStyle: string) => Promise<void>;
  onClearAll: () => Promise<void>;
}

const STYLE_OPTIONS = [
  'Balanced, warm & concise',
  'Gentle & step-by-step',
  'Direct corrections & high rigor',
  'Conversational & encouraging',
];

export const CompanionMemoryModal: React.FC<CompanionMemoryModalProps> = ({
  isOpen,
  onClose,
  memory,
  onAddItem,
  onEditItem,
  onDeleteItem,
  onUpdateStyle,
  onClearAll,
}) => {
  const [newCategory, setNewCategory] = useState<'goal' | 'preference' | 'fact'>('goal');
  const [newText, setNewText] = useState('');
  const [saving, setSaving] = useState(false);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const goals = memory?.learningGoals || [];
  const preferences = memory?.approvedPreferences || [];
  const facts = memory?.answeredFacts || [];
  const mistakes = memory?.frequentMistakes || [];
  const topics = memory?.studiedTopics || [];
  const masteredConcepts = memory?.masteredConcepts || [];
  const resolvedWeaknesses = memory?.resolvedWeaknesses || [];
  const totalMemoryCount =
    goals.length +
    preferences.length +
    facts.length +
    mistakes.length +
    topics.length +
    masteredConcepts.length;

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newText.trim();
    if (!clean || saving) return;
    setSaving(true);
    try {
      await onAddItem(newCategory, clean);
      setNewText('');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveEdit = async (category: MemoryCategory, idOrValue: string) => {
    const clean = editingText.trim();
    if (!clean || saving) return;
    setSaving(true);
    try {
      await onEditItem(category, idOrValue, clean);
      setEditingKey(null);
      setEditingText('');
    } finally {
      setSaving(false);
    }
  };

  const renderStructuredSection = (
    title: string,
    category: 'goal' | 'preference' | 'fact',
    items: CompanionMemoryItem[],
    emptyHint: string
  ) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title} ({items.length})
        </h4>
      </div>
      {items.length === 0 ? (
        <p className="text-xs text-slate-400 italic py-1">{emptyHint}</p>
      ) : (
        <div className="space-y-1.5">
          {items.map(item => {
            const rowKey = `${category}:${item.id}`;
            const isEditing = editingKey === rowKey;
            return (
              <div
                key={item.id}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex items-center justify-between gap-2"
              >
                {isEditing ? (
                  <div className="flex-1 flex items-center gap-1.5 min-w-0">
                    <input
                      type="text"
                      value={editingText}
                      onChange={e => setEditingText(e.target.value)}
                      maxLength={220}
                      className="flex-1 min-w-0 px-2.5 py-1.5 text-xs rounded-lg bg-white dark:bg-[#18143F] border border-[#7958F5] text-slate-900 dark:text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => handleSaveEdit(category, item.id)}
                      aria-label="Save memory edit"
                      className="min-w-[36px] min-h-[36px] rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingKey(null);
                        setEditingText('');
                      }}
                      aria-label="Cancel memory edit"
                      className="min-w-[36px] min-h-[36px] rounded-lg bg-slate-200/70 dark:bg-[#221B54] text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-800 dark:text-slate-100 break-words">
                        {item.text}
                      </p>
                      <span className="text-[10px] text-slate-400">
                        {item.source === 'companion' ? 'Remembered from chat' : 'Added by you'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingKey(rowKey);
                          setEditingText(item.text);
                        }}
                        aria-label={`Edit ${item.text}`}
                        className="min-w-[36px] min-h-[36px] rounded-lg text-slate-400 hover:text-[#7958F5] hover:bg-[#7958F5]/10 flex items-center justify-center cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => onDeleteItem(category, item.id)}
                        aria-label={`Delete ${item.text}`}
                        className="min-w-[36px] min-h-[36px] rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Personal AI Companion Memory"
      description="View, update, or remove what Nix remembers across your private sessions."
    >
      <div className="space-y-4 max-h-[70dvh] overflow-y-auto scroll-touch pr-1">
        {/* Privacy Guarantee */}
        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Strictly private to your NixTalk account. Other users cannot view or access your memory.</span>
        </div>

        {/* Communication Style Selector */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Preferred Communication Style
          </label>
          <select
            aria-label="Preferred Communication Style"
            value={memory?.preferredStyle || STYLE_OPTIONS[0]}
            onChange={e => onUpdateStyle(e.target.value)}
            className="w-full min-h-[42px] px-3 py-2 text-xs font-medium rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
          >
            {STYLE_OPTIONS.map(opt => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Add Memory Entry Form */}
        <form onSubmit={handleAdd} className="p-3 rounded-2xl bg-[#7958F5]/5 border border-[#7958F5]/20 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#7958F5]" />
              Add Something for Nix to Remember
            </span>
            <select
              aria-label="Memory category"
              value={newCategory}
              onChange={e => setNewCategory(e.target.value as 'goal' | 'preference' | 'fact')}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200"
            >
              <option value="goal">Learning Goal</option>
              <option value="preference">Preference</option>
              <option value="fact">Personal Context / Role</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newText}
              onChange={e => setNewText(e.target.value)}
              maxLength={220}
              placeholder={
                newCategory === 'goal'
                  ? 'e.g. Prepare for software developer interviews in English'
                  : newCategory === 'preference'
                  ? 'e.g. Keep explanations concise with 1 example'
                  : 'e.g. I work as a backend developer in Madrid'
              }
              className="flex-1 min-w-0 min-h-[40px] px-3 py-2 text-xs rounded-xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={!newText.trim() || saving}
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              className="min-h-[40px] px-3 shrink-0"
            >
              Save
            </Button>
          </div>
        </form>

        {/* Structured Memory Categories */}
        {renderStructuredSection(
          'Goals & Focus',
          'goal',
          goals,
          'No learning goals saved yet.'
        )}

        {renderStructuredSection(
          'Preferences',
          'preference',
          preferences,
          'No custom preferences saved yet.'
        )}

        {renderStructuredSection(
          'Known Context & Answered Facts',
          'fact',
          facts,
          'Facts you share (like your role or projects) appear here so Nix never asks twice.'
        )}

        {/* Recurring Mistakes */}
        {mistakes.length > 0 && (
          <div className="space-y-1.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Recurring Focus & Corrections ({mistakes.length})
            </h4>
            <div className="space-y-1.5">
              {mistakes.map((m, idx) => (
                <div
                  key={`${m}_${idx}`}
                  className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200"
                >
                  <span className="break-words min-w-0 flex-1">{m}</span>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => onDeleteItem('mistake', m)}
                    aria-label={`Remove mistake ${m}`}
                    className="min-w-[34px] min-h-[34px] rounded-lg text-amber-700 dark:text-amber-300 hover:bg-rose-500/10 hover:text-rose-500 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Studied Topics */}
        {topics.length > 0 && (
          <div className="space-y-1.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Studied Topics ({topics.length})
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {topics.map(t => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[11px] text-slate-700 dark:text-slate-200"
                >
                  <Target className="w-3 h-3 text-[#7958F5]" />
                  <span>{t}</span>
                  <button
                    type="button"
                    onClick={() => onDeleteItem('topic', t)}
                    aria-label={`Remove topic ${t}`}
                    className="ml-0.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Mastered Concepts & Reconsidered Weaknesses */}
        {masteredConcepts.length > 0 && (
          <div className="space-y-1.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Mastered Concepts ({masteredConcepts.length})
            </h4>
            <div className="space-y-1.5">
              {masteredConcepts.map(concept => (
                <div
                  key={concept}
                  className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between gap-2 text-xs text-emerald-800 dark:text-emerald-200"
                >
                  <span className="break-words min-w-0 flex-1">{concept}</span>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => onDeleteItem('mastered', concept)}
                    aria-label={`Remove mastered concept ${concept}`}
                    className="min-w-[34px] min-h-[34px] rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-rose-500/10 hover:text-rose-500 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {resolvedWeaknesses.length > 0 && (
          <div className="space-y-1.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Improved & Reconsidered ({resolvedWeaknesses.length})
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {resolvedWeaknesses.join(' · ')}
            </p>
          </div>
        )}

        {/* Clear All Section */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2">
          {confirmClearAll ? (
            <div className="w-full p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5 text-rose-700 dark:text-rose-300 font-medium">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                Reset all companion memory?
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setConfirmClearAll(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="bg-rose-600 hover:bg-rose-700 text-white"
                  onClick={async () => {
                    await onClearAll();
                    setConfirmClearAll(false);
                  }}
                >
                  Confirm Clear
                </Button>
              </div>
            </div>
          ) : (
            <>
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <Brain className="w-3.5 h-3.5 text-[#7958F5]" />
                {totalMemoryCount} stored item{totalMemoryCount === 1 ? '' : 's'}
              </span>
              <div className="flex items-center gap-2">
                {totalMemoryCount > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setConfirmClearAll(true)}
                    className="text-rose-600 border-rose-200 hover:bg-rose-50 dark:border-rose-900/60 dark:text-rose-400"
                  >
                    Clear All
                  </Button>
                )}
                <Button variant="primary" size="sm" onClick={onClose}>
                  Done
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
};
