import React, { useEffect, useState } from 'react';
import { EmotionTone, ReflectionEntry, ReflectionTheme } from '../../types/synapse';
import { useSynapse } from '../../context/SynapseContext';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

const THEMES: ReflectionTheme[] = [
  'Cognitive Reframing',
  'Emotional Awareness',
  'Values & Purpose',
  'Boundaries',
  'Evening Synthesis',
];

const EMOTIONS: EmotionTone[] = [
  'Calm',
  'Focused',
  'Reflective',
  'Energized',
  'Overwhelmed',
  'Uncertain',
];

interface ReflectionModalProps {
  editingEntry?: ReflectionEntry | null;
  onCloseEdit?: () => void;
}

export function ReflectionModal({ editingEntry, onCloseEdit }: ReflectionModalProps) {
  const {
    isReflectionModalOpen,
    setIsReflectionModalOpen,
    prefilledPrompt,
    addReflection,
    updateReflection,
  } = useSynapse();

  const isOpen = isReflectionModalOpen || Boolean(editingEntry);

  const [title, setTitle] = useState('');
  const [theme, setTheme] = useState<ReflectionTheme>('Cognitive Reframing');
  const [emotion, setEmotion] = useState<EmotionTone>('Reflective');
  const [clarityScore, setClarityScore] = useState(7);
  const [durationMinutes, setDurationMinutes] = useState(10);
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [reframe, setReframe] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingEntry) {
      setTitle(editingEntry.title);
      setTheme(editingEntry.theme);
      setEmotion(editingEntry.emotion);
      setClarityScore(editingEntry.clarityScore);
      setDurationMinutes(editingEntry.durationMinutes);
      setPrompt(editingEntry.prompt);
      setResponse(editingEntry.response);
      setReframe(editingEntry.reframe ?? '');
      setError('');
    } else if (isReflectionModalOpen) {
      setTitle('');
      setTheme('Cognitive Reframing');
      setEmotion('Reflective');
      setClarityScore(7);
      setDurationMinutes(10);
      setPrompt(
        prefilledPrompt ??
          'What pattern, emotion, or assumption stood out most clearly in your day?'
      );
      setResponse('');
      setReframe('');
      setError('');
    }
  }, [editingEntry, isReflectionModalOpen, prefilledPrompt]);

  const handleClose = () => {
    setIsReflectionModalOpen(false);
    onCloseEdit?.();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !response.trim()) {
      setError('Please enter both a reflection title and your response before saving.');
      return;
    }

    if (editingEntry) {
      updateReflection(editingEntry.id, {
        title: title.trim(),
        theme,
        emotion,
        clarityScore,
        durationMinutes,
        prompt: prompt.trim(),
        response: response.trim(),
        reframe: reframe.trim() || undefined,
      });
    } else {
      addReflection({
        title: title.trim(),
        theme,
        emotion,
        clarityScore,
        date: '2026-11-26',
        durationMinutes,
        prompt: prompt.trim(),
        response: response.trim(),
        reframe: reframe.trim() || undefined,
      });
    }

    handleClose();
  };

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      title={editingEntry ? 'Edit Reflection Entry' : 'New Guided Reflection'}
      subtitle="Capture an observation, emotional shift, or cognitive reframe in your local journal."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="px-4 py-3 rounded-lg bg-[#93000A]/30 border border-[#FFB4AB]/30 text-sm text-[#FFB4AB]">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="ref-title" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
            Reflection Title
          </label>
          <input
            id="ref-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Pausing before reacting to unexpected feedback"
            className="w-full h-10 px-3.5 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="ref-theme" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
              Growth Theme
            </label>
            <select
              id="ref-theme"
              value={theme}
              onChange={(e) => setTheme(e.target.value as ReflectionTheme)}
              className="w-full h-10 px-3 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
            >
              {THEMES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ref-emotion" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
              Emotional Tone
            </label>
            <select
              id="ref-emotion"
              value={emotion}
              onChange={(e) => setEmotion(e.target.value as EmotionTone)}
              className="w-full h-10 px-3 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
            >
              {EMOTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ref-clarity" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
              Clarity Rating ({clarityScore}/10)
            </label>
            <input
              id="ref-clarity"
              type="range"
              min={1}
              max={10}
              value={clarityScore}
              onChange={(e) => setClarityScore(Number(e.target.value))}
              className="w-full h-10 accent-[#00D4FF] cursor-pointer"
            />
          </div>
        </div>

        <div>
          <label htmlFor="ref-prompt" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
            Guiding Question
          </label>
          <input
            id="ref-prompt"
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-10 px-3.5 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#94A3B8] focus:text-[#F1F5F9] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
          />
        </div>

        <div>
          <label htmlFor="ref-response" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
            Your Reflection
          </label>
          <textarea
            id="ref-response"
            rows={4}
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Describe what happened, what you felt, and what became clearer..."
            className="w-full p-3.5 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF] resize-y"
          />
        </div>

        <div>
          <label htmlFor="ref-reframe" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
            Balanced Perspective / Reframe (Optional)
          </label>
          <input
            id="ref-reframe"
            type="text"
            value={reframe}
            onChange={(e) => setReframe(e.target.value)}
            placeholder="e.g., Friction is feedback for my pacing, not proof of failure."
            className="w-full h-10 px-3.5 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#232938]">
          <Button variant="ghost" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {editingEntry ? 'Save Changes' : 'Save Reflection'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
