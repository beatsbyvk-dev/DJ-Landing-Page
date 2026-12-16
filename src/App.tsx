import { useState } from 'react';
import { EventFormatsSection } from './components/EventFormatsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  QuoteRequestSection,
  type SubmittedQuote,
} from './components/QuoteRequestSection';
import { RigSetupSection } from './components/RigSetupSection';
import {
  EVENT_FORMATS,
  type EventFormatItem,
  type EventTypeOption,
  type VibeOption,
} from './data/bookingData';

const STORAGE_KEY = 'dj_vas_last_quote';

function loadSavedQuote(): SubmittedQuote | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SubmittedQuote;
  } catch {
    return null;
  }
}

export default function App() {
  const [selectedEventType, setSelectedEventType] =
    useState<EventTypeOption>('Weddings & Sangeets');
  const [selectedVibes, setSelectedVibes] = useState<VibeOption[]>([]);
  const [notes, setNotes] = useState('');
  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(
    () => loadSavedQuote()
  );

  function syncVibesIntoNotes(nextVibes: VibeOption[], currentNotes: string): string {
    const lines = currentNotes
      .split('\n')
      .filter((line) => !line.startsWith('Requested vibes:'));
    const body = lines.join('\n').trim();
    if (nextVibes.length === 0) {
      return body;
    }
    const vibesLine = `Requested vibes: ${nextVibes.join(', ')}.`;
    return body ? `${vibesLine}\n${body}` : vibesLine;
  }

  function handleSelectFormat(format: EventFormatItem) {
    setSelectedEventType(format.eventValue);

    const existingDefaultNotes = EVENT_FORMATS.map((f) => f.defaultNote);
    const cleanedLines = notes
      .split('\n')
      .filter((line) => !existingDefaultNotes.includes(line.trim()));

    const nonVibeLines = cleanedLines.filter(
      (line) => !line.startsWith('Requested vibes:') && line.trim() !== ''
    );
    const vibeLine = cleanedLines.find((line) =>
      line.startsWith('Requested vibes:')
    );

    if (nonVibeLines.length === 0) {
      const parts = [vibeLine, format.defaultNote].filter(Boolean);
      setNotes(parts.join('\n'));
    }

    const quoteSection = document.getElementById('quote-request');
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleToggleVibe(vibe: VibeOption) {
    const nextVibes = selectedVibes.includes(vibe)
      ? selectedVibes.filter((v) => v !== vibe)
      : [...selectedVibes, vibe];
    setSelectedVibes(nextVibes);
    setNotes((prev) => syncVibesIntoNotes(nextVibes, prev));
  }

  function handleSubmitSuccess(quote: SubmittedQuote) {
    setSubmittedQuote(quote);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quote));
    } catch {
      // Ignore storage quota errors
    }
  }

  function handleClearSubmittedQuote() {
    setSubmittedQuote(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header />

      <main id="top" className="flex-1">
        <HeroSection />
        <EventFormatsSection
          selectedEventType={selectedEventType}
          onSelectFormat={handleSelectFormat}
        />
        <RigSetupSection />
        <QuoteRequestSection
          selectedEventType={selectedEventType}
          onEventTypeChange={setSelectedEventType}
          selectedVibes={selectedVibes}
          onToggleVibe={handleToggleVibe}
          notes={notes}
          onNotesChange={setNotes}
          submittedQuote={submittedQuote}
          onSubmitSuccess={handleSubmitSuccess}
          onClearSubmittedQuote={handleClearSubmittedQuote}
        />
      </main>

      <Footer />
    </div>
  );
}
