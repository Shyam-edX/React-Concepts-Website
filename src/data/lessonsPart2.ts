import type { Lesson } from '../types';

export const LESSONS_PART_2: Lesson[] = [
  {
    id: 'event-handling',
    order: 9,
    stageId: 'interactivity',
    title: 'Event Handling',
    summary: 'Respond to clicks, typing, and submissions with camelCase handlers.',
    explanation: [
      'React lets you attach event handlers directly to JSX elements using camelCase names like onClick, onChange, and onSubmit. You pass the function itself — not the result of calling it.',
      'Your handler receives a SyntheticEvent object that behaves consistently across browsers. Call e.preventDefault() inside form submit handlers to keep the page from reloading.',
    ],
    keyTakeaways: [
      'Write onClick={handleClick}, NOT onClick={handleClick()} (which runs immediately).',
      'Pass an arrow function like () => handlePick(id) when passing custom arguments.',
    ],
    fileName: 'Events.jsx',
    showConsole: true,
    challengePrompt:
      'Add a second button that logs "Saved: My notes" to the Console pane using an inline arrow function.',
    hint: 'Add <button onClick={() => handleSave("My notes")}>Save notes</button> next to the first button.',
    starterCode: `function App() {
  const handlePing = () => {
    console.log('Button clicked!');
  };

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <p className="text-sm text-[var(--text-muted)]">
        Click the button and inspect the console output below.
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handlePing}
          className="rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          Send ping
        </button>
      </div>
    </div>
  );
}`,
    solutionCode: `function App() {
  const handlePing = () => {
    console.log('Button clicked!');
  };

  const handleSave = (label) => {
    console.log('Saved:', label);
  };

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <p className="text-sm text-[var(--text-muted)]">
        Pass a function reference, or wrap calls with arguments in an arrow function.
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handlePing}
          className="rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          Send ping
        </button>
        <button
          onClick={() => handleSave('My notes')}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-medium"
        >
          Save notes
        </button>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'state',
    order: 10,
    stageId: 'interactivity',
    title: 'State',
    summary: 'Give a component memory that triggers a re-render when it changes.',
    explanation: [
      'Regular variables reset on every render and never tell React to update the screen. State — created with useState(initialValue) — persists across renders and schedules a fresh render whenever you call its setter.',
      'State updates are queued and batched like a snapshot: calling setCount(count + 1) three times in one click still only adds 1 because count stays frozen for that render. Use the updater form setCount((c) => c + 1) when the next value depends on the previous one.',
    ],
    keyTakeaways: [
      'Never mutate state directly — always call the setter function.',
      'Use setCount((c) => c + 1) whenever stacking multiple updates in one handler.',
    ],
    fileName: 'State.jsx',
    visualizer: 'state-batching',
    challengePrompt:
      'Fix the "+3" button so one click truly increments the counter by 3 instead of 1.',
    hint: 'Switch setCount(count + 1) inside addThree to the updater function: setCount((c) => c + 1).',
    starterCode: `function App() {
  const [count, setCount] = useState(0);

  const addThree = () => {
    // Bug: all three read the same stale snapshot of count!
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-5">
      <div className="text-3xl font-semibold tabular-nums">{count}</div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setCount((c) => c + 1)}
          className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          +1
        </button>
        <button
          onClick={addThree}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
        >
          +3 (try me!)
        </button>
        <button
          onClick={() => setCount(0)}
          className="rounded-lg px-3 py-1.5 text-sm text-[var(--text-faint)]"
        >
          Reset
        </button>
      </div>
    </div>
  );
}`,
    solutionCode: `function App() {
  const [count, setCount] = useState(0);

  const addThree = () => {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-5">
      <div className="text-3xl font-semibold tabular-nums">{count}</div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setCount((c) => c + 1)}
          className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          +1
        </button>
        <button
          onClick={addThree}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
        >
          +3 (fixed!)
        </button>
        <button
          onClick={() => setCount(0)}
          className="rounded-lg px-3 py-1.5 text-sm text-[var(--text-faint)]"
        >
          Reset
        </button>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'controlled-components',
    order: 11,
    stageId: 'interactivity',
    title: 'Controlled Components',
    summary: 'Make React state the single source of truth for form inputs.',
    explanation: [
      'Normally an HTML <input> keeps its own internal text inside the DOM. In a controlled component, you hand both value={text} and onChange={(e) => setText(e.target.value)} to the input so React always owns the exact value.',
      'Once state drives the input, live validation, character counters, instant filtering, and one-click form resets take just a single line of code.',
    ],
    keyTakeaways: [
      'Controlled = value prop + onChange handler updating React state.',
      'Always derive live counts (like text.length) straight from state instead of duplicating them.',
    ],
    fileName: 'ControlledForm.jsx',
    challengePrompt:
      'Add a Clear button that resets the input to empty, and disable the Submit button when the message is blank.',
    hint: 'Use disabled={text.trim().length === 0} on Submit, and onClick={() => setText("")} on Clear.',
    starterCode: `function App() {
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="space-y-1.5">
        <label htmlFor="msg" className="block text-sm font-medium">
          Leave a quick takeaway
        </label>
        <input
          id="msg"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Controlled inputs stay in sync..."
          className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm"
        />
        <p className="text-xs text-[var(--text-faint)]">
          Characters: {text.length}
        </p>
      </div>
      <button
        type="submit"
        className="rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-sm font-medium text-white dark:text-slate-950"
      >
        Submit
      </button>
      {submitted ? (
        <p className="text-sm text-[var(--success)]">Saved: "{submitted}"</p>
      ) : null}
    </form>
  );
}`,
    solutionCode: `function App() {
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState('');
  const isEmpty = text.trim().length === 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEmpty) return;
    setSubmitted(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="space-y-1.5">
        <label htmlFor="msg" className="block text-sm font-medium">
          Leave a quick takeaway
        </label>
        <input
          id="msg"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Controlled inputs stay in sync..."
          className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm"
        />
        <p className="text-xs text-[var(--text-faint)]">
          Characters: {text.length}
        </p>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isEmpty}
          className="rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-sm font-medium text-white disabled:opacity-40 dark:text-slate-950"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={() => setText('')}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-medium"
        >
          Clear
        </button>
      </div>
      {submitted ? (
        <p className="text-sm text-[var(--success)]">Saved: "{submitted}"</p>
      ) : null}
    </form>
  );
}`,
  },
  {
    id: 'hooks',
    order: 12,
    stageId: 'interactivity',
    title: 'Hooks',
    summary: 'Built-in functions starting with "use" that plug React features into components.',
    explanation: [
      'Hooks (like useState, useEffect, useRef, and useContext) let plain function components tap into React state, lifecycle timing, and shared context. You can even bundle multiple built-in hooks into your own custom hook like useToggle().',
      'Two golden rules keep Hooks predictable: only call them at the very top level of a component (never inside if statements, loops, or nested functions), and only call them from React components or custom hooks.',
    ],
    keyTakeaways: [
      'Call hooks in the exact same order on every render.',
      'Custom hooks always start with "use" and let you share stateful logic cleanly.',
    ],
    fileName: 'CustomHook.jsx',
    challengePrompt:
      'Add a step parameter to useCounter(initial = 0, step = 1) so the button can increment by 5.',
    hint: 'Update inc to () => setValue((v) => v + step) and pass useCounter(0, 5) in App.',
    starterCode: `function useCounter(initial = 0) {
  const [value, setValue] = useState(initial);
  const inc = () => setValue((v) => v + 1);
  const dec = () => setValue((v) => v - 1);
  const reset = () => setValue(initial);
  return { value, inc, dec, reset };
}

function App() {
  const counter = useCounter(0);

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--accent)]">
        useCounter custom hook
      </p>
      <div className="text-2xl font-semibold tabular-nums">{counter.value}</div>
      <div className="flex gap-2">
        <button
          onClick={counter.dec}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-sm"
        >
          -
        </button>
        <button
          onClick={counter.inc}
          className="rounded-lg bg-[var(--accent)] px-3 py-1 text-sm font-medium text-white dark:text-slate-950"
        >
          +
        </button>
        <button
          onClick={counter.reset}
          className="rounded-lg px-3 py-1 text-sm text-[var(--text-faint)]"
        >
          Reset
        </button>
      </div>
    </div>
  );
}`,
    solutionCode: `function useCounter(initial = 0, step = 1) {
  const [value, setValue] = useState(initial);
  const inc = () => setValue((v) => v + step);
  const dec = () => setValue((v) => v - step);
  const reset = () => setValue(initial);
  return { value, inc, dec, reset };
}

function App() {
  const counter = useCounter(0, 5);

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--accent)]">
        useCounter(0, 5)
      </p>
      <div className="text-2xl font-semibold tabular-nums">{counter.value}</div>
      <div className="flex gap-2">
        <button
          onClick={counter.dec}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-sm"
        >
          -5
        </button>
        <button
          onClick={counter.inc}
          className="rounded-lg bg-[var(--accent)] px-3 py-1 text-sm font-medium text-white dark:text-slate-950"
        >
          +5
        </button>
        <button
          onClick={counter.reset}
          className="rounded-lg px-3 py-1 text-sm text-[var(--text-faint)]"
        >
          Reset
        </button>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'purity',
    order: 13,
    stageId: 'interactivity',
    title: 'Purity',
    summary: 'Given the same props and state, a component should always return the same JSX.',
    explanation: [
      'React assumes every component function is pure while rendering: it reads inputs (props, state, context) and returns JSX without mutating variables or objects outside itself.',
      'If a component modifies an external variable during render, re-rendering twice (or in a different order) silently corrupts your UI — like showing "Guest #3" instead of "Guest #1".',
    ],
    keyTakeaways: [
      'Never modify outside variables, arrays, or props during render.',
      'Keep side effects inside event handlers or useEffect instead.',
    ],
    fileName: 'Purity.jsx',
    visualizer: 'purity-compare',
    challengePrompt:
      'Extend the pure Guest component with a checkedIn prop so each row displays "(arrived)" or "(waiting)" without touching outside variables.',
    hint: 'Add checkedIn to function Guest({ seat, name, checkedIn }) and pass it from each guest object in App.',
    starterCode: `// Pure components receive everything they need through props.
function Guest({ seat, name }) {
  return (
    <li className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-sm">
      <span>{name}</span>
      <span className="font-mono text-xs text-[var(--accent)]">Seat #{seat}</span>
    </li>
  );
}

function App() {
  const guests = ['Asha', 'Sam', 'Maya'];
  return (
    <ul className="space-y-2">
      {guests.map((name, i) => (
        <Guest key={name} name={name} seat={i + 1} />
      ))}
    </ul>
  );
}`,
    solutionCode: `function Guest({ seat, name, checkedIn }) {
  return (
    <li className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-sm">
      <span>
        {name}{' '}
        <span className="text-xs text-[var(--text-faint)]">
          ({checkedIn ? 'arrived' : 'waiting'})
        </span>
      </span>
      <span className="font-mono text-xs text-[var(--accent)]">Seat #{seat}</span>
    </li>
  );
}

function App() {
  const guests = [
    { id: 'a', name: 'Asha', checkedIn: true },
    { id: 's', name: 'Sam', checkedIn: false },
    { id: 'm', name: 'Maya', checkedIn: true },
  ];

  return (
    <ul className="space-y-2">
      {guests.map((guest, i) => (
        <Guest
          key={guest.id}
          name={guest.name}
          seat={i + 1}
          checkedIn={guest.checkedIn}
        />
      ))}
    </ul>
  );
}`,
  },
  {
    id: 'strict-mode',
    order: 14,
    stageId: 'advanced',
    title: 'Strict Mode',
    summary: 'A development-only safety net that intentionally double-runs renders and effects.',
    explanation: [
      'Wrapping your app in <StrictMode> activates extra checks during development — and turns off completely in production with zero performance cost.',
      'In development, React renders components twice and runs Effect setup → cleanup → setup once more. If something breaks or duplicates under Strict Mode, you just caught an impurity or missing cleanup bug early!',
    ],
    keyTakeaways: [
      'Double console logs in dev are usually <StrictMode> helping you, not a bug.',
      'Strict Mode runs zero extra checks in your production build.',
    ],
    fileName: 'StrictMode.jsx',
    showConsole: true,
    challengePrompt:
      'Try setting withCleanup={false} and toggle Unmount/Mount to see how Strict Mode reveals leaked intervals in the Console — then keep cleanup enabled.',
    hint: 'Always return a cleanup function like () => clearInterval(id) from your Effect.',
    starterCode: `function Timer({ withCleanup }) {
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    console.log('Effect mounted (withCleanup=' + withCleanup + ')');
    const id = setInterval(() => setTicks((t) => t + 1), 1000);

    if (withCleanup) {
      return () => {
        console.log('Cleanup cleared interval');
        clearInterval(id);
      };
    }
    return undefined;
  }, [withCleanup]);

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3 text-sm">
      Ticks: <span className="font-mono font-semibold">{ticks}</span>
    </div>
  );
}

function App() {
  const [show, setShow] = useState(true);

  return (
    <div className="space-y-3">
      <button
        onClick={() => setShow((s) => !s)}
        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
      >
        {show ? 'Unmount Timer' : 'Mount Timer'}
      </button>
      {show ? (
        <StrictMode>
          <Timer withCleanup={true} />
        </StrictMode>
      ) : (
        <p className="text-xs text-[var(--text-faint)]">Timer unmounted.</p>
      )}
    </div>
  );
}`,
    solutionCode: `function Timer({ withCleanup }) {
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    console.log('Effect mounted (withCleanup=' + withCleanup + ')');
    const id = setInterval(() => setTicks((t) => t + 1), 1000);

    return () => {
      console.log('Cleanup cleared interval cleanly');
      clearInterval(id);
    };
  }, [withCleanup]);

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3 text-sm">
      Ticks: <span className="font-mono font-semibold">{ticks}</span>
    </div>
  );
}

function App() {
  const [show, setShow] = useState(true);

  return (
    <div className="space-y-3">
      <button
        onClick={() => setShow((s) => !s)}
        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
      >
        {show ? 'Unmount Timer' : 'Mount Timer'}
      </button>
      {show ? (
        <StrictMode>
          <Timer withCleanup={true} />
        </StrictMode>
      ) : (
        <p className="text-xs text-[var(--success)]">
          Unmounted cleanly — no leaked timers!
        </p>
      )}
    </div>
  );
}`,
  },
  {
    id: 'effects',
    order: 15,
    stageId: 'advanced',
    title: 'Effects',
    summary: 'Synchronize your component with systems outside React using useEffect.',
    explanation: [
      'Sometimes a component needs to talk to the outside world — timers, event listeners, browser APIs, or fetching data. useEffect runs after React commits the DOM so it never blocks rendering.',
      'The dependency array controls when it re-runs: [] runs once on mount, [count] runs whenever count changes, and returning a function cleans up before the next run or unmount.',
    ],
    keyTakeaways: [
      'If you can compute a value from props/state during render, you do NOT need an Effect.',
      'Always clean up timers, subscriptions, and window event listeners.',
    ],
    fileName: 'Effects.jsx',
    visualizer: 'effect-timeline',
    showConsole: true,
    challengePrompt:
      'Add a second dependency (like step) or log when the Effect cleans up as you press the button.',
    hint: 'Return () => console.log("Cleaning up count=" + count) from inside useEffect.',
    starterCode: `function App() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return;
    console.log('Timer started');
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => {
      console.log('Timer paused / cleaned up');
      clearInterval(id);
    };
  }, [running]);

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <div className="font-mono text-2xl font-semibold tabular-nums">
        {seconds}s
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setRunning((r) => !r)}
          className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setSeconds(0);
          }}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm"
        >
          Reset
        </button>
      </div>
    </div>
  );
}`,
    solutionCode: `function App() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return;
    console.log('Timer started at ' + seconds + 's');
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => {
      console.log('Cleanup ran — interval cleared');
      clearInterval(id);
    };
  }, [running]);

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <div className="font-mono text-2xl font-semibold tabular-nums">
        {seconds}s
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setRunning((r) => !r)}
          className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setSeconds(0);
          }}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm"
        >
          Reset
        </button>
      </div>
      <p className="text-xs text-[var(--text-faint)]">
        Status: {running ? 'Running interval' : 'Idle (cleaned up)'}
      </p>
    </div>
  );
}`,
  },
  {
    id: 'refs',
    order: 16,
    stageId: 'advanced',
    title: 'Refs',
    summary: 'Hold a mutable box or grab a real DOM node without triggering re-renders.',
    explanation: [
      'useRef(initial) returns a tiny plain object { current: initial } that survives every render. Unlike state, changing ref.current does NOT schedule a re-render.',
      'Use refs for two things: storing behind-the-scenes values (like timer IDs) and reaching directly into a DOM node (like calling inputRef.current.focus() or scrolling into view).',
    ],
    keyTakeaways: [
      'State updates re-render the UI; ref updates stay quiet.',
      'Attach a ref to a DOM element with ref={inputRef} and read inputRef.current inside handlers or effects.',
    ],
    fileName: 'Refs.jsx',
    visualizer: 'ref-vs-state',
    challengePrompt:
      'Add a second button that selects all text inside the input using inputRef.current?.select().',
    hint: 'Call inputRef.current?.select() inside a new onClick handler.',
    starterCode: `function App() {
  const inputRef = useRef(null);
  const [name, setName] = useState('React');

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <input
        ref={inputRef}
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm"
      />
      <div className="flex flex-wrap gap-2">
        <button
          onClick={focusInput}
          className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          Focus input
        </button>
      </div>
    </div>
  );
}`,
    solutionCode: `function App() {
  const inputRef = useRef(null);
  const [name, setName] = useState('React');

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const selectAll = () => {
    inputRef.current?.focus();
    inputRef.current?.select();
  };

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <input
        ref={inputRef}
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm"
      />
      <div className="flex flex-wrap gap-2">
        <button
          onClick={focusInput}
          className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          Focus input
        </button>
        <button
          onClick={selectAll}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
        >
          Select text
        </button>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'context',
    order: 17,
    stageId: 'advanced',
    title: 'Context',
    summary: 'Share data across deeply nested components without prop drilling.',
    explanation: [
      'When a value like the active theme, signed-in user, or language is needed deep in your component tree, passing it through five middle components as props ("prop drilling") gets tedious fast.',
      'Context lets a parent Provider broadcast a value down the tree, and any descendant can tune in directly with useContext(MyContext) — no middlemen required.',
    ],
    keyTakeaways: [
      'Three steps: createContext(), wrap with <Ctx.Provider value={...}>, read with useContext(Ctx).',
      'Great for low-frequency global values like theme, auth, or locale.',
    ],
    fileName: 'Context.jsx',
    visualizer: 'context-tree',
    challengePrompt:
      'Add a third "warm" tone to the Context cycle and confirm DeepBadge updates with zero props passed through MiddleLayout.',
    hint: 'Keep tones = ["ocean", "forest", "warm"] in App state, pass accent to AccentContext.Provider, and map colors inside DeepBadge.',
    starterCode: `const AccentContext = createContext('ocean');

function DeepBadge() {
  const accent = useContext(AccentContext);
  const label = accent === 'ocean' ? 'Ocean teal' : 'Forest emerald';
  const color = accent === 'ocean' ? 'var(--accent)' : 'var(--success)';

  return (
    <span
      className="inline-block rounded-full border px-3 py-1 text-xs font-medium"
      style={{ borderColor: color, color: color }}
    >
      Deep child reads: {label}
    </span>
  );
}

function MiddleLayout() {
  // Zero props passed through here!
  return (
    <div className="rounded-lg border border-dashed border-[var(--border-strong)] p-3">
      <p className="mb-2 text-xs text-[var(--text-faint)]">MiddleLayout (no props)</p>
      <DeepBadge />
    </div>
  );
}

function App() {
  const [accent, setAccent] = useState('ocean');

  return (
    <AccentContext.Provider value={accent}>
      <div className="space-y-3">
        <button
          onClick={() => setAccent((a) => (a === 'ocean' ? 'forest' : 'ocean'))}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
        >
          Switch Context: {accent}
        </button>
        <MiddleLayout />
      </div>
    </AccentContext.Provider>
  );
}`,
    solutionCode: `const AccentContext = createContext('ocean');

function DeepBadge() {
  const accent = useContext(AccentContext);
  const map = {
    ocean: { label: 'Ocean teal', color: 'var(--accent)' },
    forest: { label: 'Forest emerald', color: 'var(--success)' },
    warm: { label: 'Warm coral', color: 'var(--danger)' },
  };
  const current = map[accent];

  return (
    <span
      className="inline-block rounded-full border px-3 py-1 text-xs font-medium"
      style={{ borderColor: current.color, color: current.color }}
    >
      Deep child reads: {current.label}
    </span>
  );
}

function MiddleLayout() {
  return (
    <div className="rounded-lg border border-dashed border-[var(--border-strong)] p-3">
      <p className="mb-2 text-xs text-[var(--text-faint)]">MiddleLayout (no props)</p>
      <DeepBadge />
    </div>
  );
}

function App() {
  const tones = ['ocean', 'forest', 'warm'];
  const [index, setIndex] = useState(0);
  const accent = tones[index];

  return (
    <AccentContext.Provider value={accent}>
      <div className="space-y-3">
        <button
          onClick={() => setIndex((i) => (i + 1) % tones.length)}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
        >
          Cycle Context ({accent})
        </button>
        <MiddleLayout />
      </div>
    </AccentContext.Provider>
  );
}`,
  },
  {
    id: 'portals',
    order: 18,
    stageId: 'advanced',
    title: 'Portals',
    summary: 'Render a component into a different DOM node outside its parent.',
    explanation: [
      'Modals, tooltips, and toast notifications often get clipped if a parent has overflow: hidden or a lower z-index. createPortal(children, domNode) teleports their rendered HTML straight into document.body (or a dedicated modal root).',
      'Even though the DOM node moves elsewhere, the component still stays inside your React tree — so Context and events bubble right up to its React parent as usual.',
    ],
    keyTakeaways: [
      'Ideal for modals, popovers, dropdown menus, and toasts.',
      'React events and Context still flow through the React component tree.',
    ],
    fileName: 'Portals.jsx',
    visualizer: 'portal-dom',
    challengePrompt:
      'Notice the card has overflow-hidden and a tiny height. Click "Open Portal Modal" to watch createPortal escape it cleanly!',
    hint: 'Return createPortal(modalJSX, document.body) when open is true.',
    starterCode: `function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-28 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <p className="text-xs text-[var(--text-faint)]">
        This box has <code>overflow-hidden</code> and fixed height.
      </p>
      <button
        onClick={() => setOpen(true)}
        className="mt-3 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
      >
        Open Portal Modal
      </button>

      {open
        ? createPortal(
            <div
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl"
              >
                <h3 className="text-base font-semibold">Rendered via Portal</h3>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  I live in <code>document.body</code>, completely free from the clipped box!
                </p>
                <button
                  onClick={() => setOpen(false)}
                  className="mt-4 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
                >
                  Close
                </button>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}`,
    solutionCode: `function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-28 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <p className="text-xs text-[var(--text-faint)]">
        This box has <code>overflow-hidden</code> and fixed height.
      </p>
      <button
        onClick={() => setOpen(true)}
        className="mt-3 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
      >
        Open Portal Modal
      </button>

      {open
        ? createPortal(
            <div
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl"
              >
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--accent)]">
                  createPortal → document.body
                </p>
                <h3 className="mt-1 text-base font-semibold">Escaped overflow-hidden</h3>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  Clicking inside stops propagation; clicking the backdrop closes via React state.
                </p>
                <button
                  onClick={() => setOpen(false)}
                  className="mt-4 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
                >
                  Close modal
                </button>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}`,
  },
  {
    id: 'suspense',
    order: 19,
    stageId: 'advanced',
    title: 'Suspense',
    summary: 'Show a calm loading fallback automatically while a child component waits.',
    explanation: [
      'Instead of scattering if (isLoading) return <Spinner /> checks inside every component, wrap a subtree in <Suspense fallback={...}>. React shows the fallback while lazy components or Suspense-aware data finish loading.',
      'Once ready, React swaps the fallback out cleanly for the real UI — letting you keep components focused on the happy path.',
    ],
    keyTakeaways: [
      'Pairs naturally with React.lazy() for code-splitting and modern data fetching.',
      'Place Suspense boundaries around independent panels so one slow widget does not block the whole page.',
    ],
    fileName: 'Suspense.jsx',
    visualizer: 'suspense-flow',
    challengePrompt:
      'Customize the fallback prop inside <Suspense> to show a more descriptive loading card, then click Reload.',
    hint: 'Change fallback={<p>Loading…</p>} to any JSX skeleton or message you prefer.',
    starterCode: `function createDelayedPanel(delayMs) {
  let status = 'pending';
  let value = '';
  let promise;
  return function DelayedPanel() {
    if (status === 'pending') {
      if (!promise) {
        promise = new Promise((resolve) => {
          setTimeout(() => {
            status = 'done';
            value = 'Loaded lazily in ' + delayMs + 'ms!';
            resolve();
          }, delayMs);
        });
      }
      throw promise;
    }
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm">
        <p className="font-medium text-[var(--success)]">Ready</p>
        <p className="mt-1 text-[var(--text-muted)]">{value}</p>
      </div>
    );
  };
}

function App() {
  const [run, setRun] = useState(0);
  const Panel = useMemo(() => createDelayedPanel(1100), [run]);

  return (
    <div className="space-y-3">
      <button
        onClick={() => setRun((r) => r + 1)}
        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
      >
        Simulate reload
      </button>

      <Suspense
        fallback={
          <div className="animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm text-[var(--text-faint)]">
            Loading component…
          </div>
        }
      >
        <Panel />
      </Suspense>
    </div>
  );
}`,
    solutionCode: `function createDelayedPanel(delayMs) {
  let status = 'pending';
  let value = '';
  let promise;
  return function DelayedPanel() {
    if (status === 'pending') {
      if (!promise) {
        promise = new Promise((resolve) => {
          setTimeout(() => {
            status = 'done';
            value = 'Loaded lazily in ' + delayMs + 'ms!';
            resolve();
          }, delayMs);
        });
      }
      throw promise;
    }
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm">
        <p className="font-medium text-[var(--success)]">Content ready</p>
        <p className="mt-1 text-[var(--text-muted)]">{value}</p>
      </div>
    );
  };
}

function App() {
  const [run, setRun] = useState(0);
  const Panel = useMemo(() => createDelayedPanel(1100), [run]);

  return (
    <div className="space-y-3">
      <button
        onClick={() => setRun((r) => r + 1)}
        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
      >
        Simulate reload
      </button>

      <Suspense
        fallback={
          <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
            <div className="h-3 w-24 animate-pulse rounded bg-[var(--border-strong)]" />
            <div className="h-3 w-48 animate-pulse rounded bg-[var(--border)]" />
            <p className="pt-1 text-xs text-[var(--text-faint)]">Fetching widget…</p>
          </div>
        }
      >
        <Panel />
      </Suspense>
    </div>
  );
}`,
  },
  {
    id: 'error-boundaries',
    order: 20,
    stageId: 'advanced',
    title: 'Error Boundaries',
    summary: 'Catch render errors gracefully so one broken widget never crashes the whole app.',
    explanation: [
      'Without an Error Boundary, a single JavaScript error thrown while rendering unmounts your entire React app into a blank screen. An Error Boundary wraps a risky subtree and swaps in a calm fallback UI instead.',
      'Error Boundaries must be class components defining getDerivedStateFromError (or you can use the lightweight react-error-boundary package in real projects). Note that they catch render errors, not errors inside event handlers.',
    ],
    keyTakeaways: [
      'Wrap risky widgets separately so the rest of the page stays usable.',
      'Use try/catch inside click handlers and async code; Error Boundaries handle render errors.',
    ],
    fileName: 'ErrorBoundary.jsx',
    visualizer: 'error-boundary',
    challengePrompt:
      'Click "Trigger crash" to watch SafeBoundary catch the error, then capture error.message in getDerivedStateFromError and show it in the fallback.',
    hint: 'Return { hasError: true, message: error.message } from static getDerivedStateFromError(error).',
    starterCode: `class SafeBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-xl border border-[var(--danger)] bg-[var(--danger-soft)] p-4 text-sm">
          <p className="font-semibold text-[var(--danger)]">This widget crashed safely.</p>
          <p className="mt-1 text-[var(--text-muted)]">The rest of the app is still alive.</p>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              this.props.onReset();
            }}
            className="mt-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-xs font-medium"
          >
            Recover widget
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function RiskyWidget({ shouldCrash }) {
  if (shouldCrash) {
    throw new Error('Unexpected data shape');
  }
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm">
      Widget is healthy and running normally.
    </div>
  );
}

function App() {
  const [crash, setCrash] = useState(false);

  return (
    <div className="space-y-3">
      <button
        onClick={() => setCrash(true)}
        className="rounded-lg border border-[var(--danger)] px-3 py-1.5 text-sm font-medium text-[var(--danger)]"
      >
        Trigger crash
      </button>
      <SafeBoundary onReset={() => setCrash(false)}>
        <RiskyWidget shouldCrash={crash} />
      </SafeBoundary>
    </div>
  );
}`,
    solutionCode: `class SafeBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-xl border border-[var(--danger)] bg-[var(--danger-soft)] p-4 text-sm">
          <p className="font-semibold text-[var(--danger)]">Couldn't load this panel</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Reason: {this.state.message}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, message: '' });
              this.props.onReset();
            }}
            className="mt-3 rounded-lg bg-[var(--accent)] px-3 py-1 text-xs font-medium text-white dark:text-slate-950"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function RiskyWidget({ shouldCrash }) {
  if (shouldCrash) {
    throw new Error('Unexpected data shape');
  }
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm">
      Widget is healthy and running normally.
    </div>
  );
}

function App() {
  const [crash, setCrash] = useState(false);

  return (
    <div className="space-y-3">
      <button
        onClick={() => setCrash(true)}
        className="rounded-lg border border-[var(--danger)] px-3 py-1.5 text-sm font-medium text-[var(--danger)]"
      >
        Trigger crash
      </button>
      <SafeBoundary onReset={() => setCrash(false)}>
        <RiskyWidget shouldCrash={crash} />
      </SafeBoundary>
    </div>
  );
}`,
  },
  {
    id: 'use-reducer',
    order: 21,
    stageId: 'advanced',
    title: 'useReducer',
    summary: 'Consolidate complex state transitions into one predictable reducer function.',
    explanation: [
      'When a component juggles several related state updates — like loading flags, items, and errors — scattering setState calls across event handlers gets hard to follow. useReducer(reducer, initialState) moves all update rules into one clean function.',
      'Instead of mutating state directly, your UI sends a plain action object via dispatch({ type: "increment" }). The reducer takes (state, action) and returns the next state — making logic easy to test, reuse, and reason about.',
    ],
    keyTakeaways: [
      'dispatch(action) describes what happened; the reducer decides how state changes.',
      'Always return a new state object instead of mutating state in place.',
      'Ideal when the next state depends on multiple previous values or many event types.',
    ],
    fileName: 'UseReducer.jsx',
    visualizer: 'reducer-flow',
    challengePrompt:
      'Add a "double" action to the reducer and wire up a Double button that multiplies count by 2.',
    hint: 'Add case "double": return { ...state, count: state.count * 2 }; inside reducer, then dispatch({ type: "double" }).',
    starterCode: `function reducer(state, action) {
  switch (action.type) {
    case 'inc':
      return { ...state, count: state.count + state.step };
    case 'dec':
      return { ...state, count: state.count - state.step };
    case 'setStep':
      return { ...state, step: action.value };
    case 'reset':
      return { count: 0, step: 1 };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0, step: 1 });

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-3xl font-semibold tabular-nums">
          {state.count}
        </span>
        <span className="text-xs text-[var(--text-faint)]">
          step: {state.step}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => dispatch({ type: 'dec' })}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
        >
          -{state.step}
        </button>
        <button
          onClick={() => dispatch({ type: 'inc' })}
          className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          +{state.step}
        </button>
        <button
          onClick={() => dispatch({ type: 'setStep', value: state.step === 1 ? 5 : 1 })}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm"
        >
          Toggle step (1 / 5)
        </button>
        <button
          onClick={() => dispatch({ type: 'reset' })}
          className="rounded-lg px-2.5 py-1.5 text-sm text-[var(--text-faint)]"
        >
          Reset
        </button>
      </div>
    </div>
  );
}`,
    solutionCode: `function reducer(state, action) {
  switch (action.type) {
    case 'inc':
      return { ...state, count: state.count + state.step };
    case 'dec':
      return { ...state, count: state.count - state.step };
    case 'double':
      return { ...state, count: state.count * 2 };
    case 'setStep':
      return { ...state, step: action.value };
    case 'reset':
      return { count: 0, step: 1 };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, { count: 1, step: 1 });

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-3xl font-semibold tabular-nums">
          {state.count}
        </span>
        <span className="text-xs text-[var(--text-faint)]">
          step: {state.step}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => dispatch({ type: 'dec' })}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
        >
          -{state.step}
        </button>
        <button
          onClick={() => dispatch({ type: 'inc' })}
          className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
        >
          +{state.step}
        </button>
        <button
          onClick={() => dispatch({ type: 'double' })}
          className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1.5 text-sm font-medium text-[var(--accent)]"
        >
          Double ×2
        </button>
        <button
          onClick={() => dispatch({ type: 'setStep', value: state.step === 1 ? 5 : 1 })}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm"
        >
          Toggle step (1 / 5)
        </button>
        <button
          onClick={() => dispatch({ type: 'reset' })}
          className="rounded-lg px-2.5 py-1.5 text-sm text-[var(--text-faint)]"
        >
          Reset
        </button>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'use-memo',
    order: 22,
    stageId: 'advanced',
    title: 'useMemo',
    summary: 'Cache expensive derived calculations so unrelated renders stay fast.',
    explanation: [
      'Every time a component re-renders, all code inside its body runs again. For cheap expressions that is instant, but if you filter or sort a huge array, repeating that work on an unrelated toggle wastes CPU.',
      'useMemo(() => compute(a, b), [a, b]) remembers the returned result and only recomputes it when one of its dependencies changes. Think of it as a smart cache tied to a render.',
    ],
    keyTakeaways: [
      'Do not wrap every line in useMemo — reach for it when profiling shows slow work or stable object references matter.',
      'Every reactive value used inside the calculation belongs in the dependency array.',
    ],
    fileName: 'UseMemo.jsx',
    visualizer: 'memo-cache',
    showConsole: true,
    challengePrompt:
      'Click "Unrelated counter" and watch the Console stay quiet. Then change the search filter to trigger a fresh memoized calculation, and add a Sort toggle backed by useMemo.',
    hint: 'Add const [reverse, setReverse] = useState(false); and include reverse in the dependency array [query, reverse].',
    starterCode: `const TOPICS = [
  'Components', 'JSX', 'Props', 'State', 'Hooks',
  'Effects', 'Refs', 'Context', 'Portals', 'Suspense',
  'useReducer', 'useMemo', 'React Compiler',
];

function App() {
  const [query, setQuery] = useState('');
  const [clicks, setClicks] = useState(0);

  const filtered = useMemo(() => {
    console.log('Recomputing filtered list for query="' + query + '"');
    const q = query.trim().toLowerCase();
    return TOPICS.filter((item) => item.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter topics..."
          className="flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm"
        />
        <button
          onClick={() => setClicks((c) => c + 1)}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium"
        >
          Unrelated counter: {clicks}
        </button>
      </div>

      <p className="text-xs text-[var(--text-faint)]">
        Matches ({filtered.length}): {filtered.join(', ') || 'None'}
      </p>
    </div>
  );
}`,
    solutionCode: `const TOPICS = [
  'Components', 'JSX', 'Props', 'State', 'Hooks',
  'Effects', 'Refs', 'Context', 'Portals', 'Suspense',
  'useReducer', 'useMemo', 'React Compiler',
];

function App() {
  const [query, setQuery] = useState('');
  const [reverse, setReverse] = useState(false);
  const [clicks, setClicks] = useState(0);

  const filtered = useMemo(() => {
    console.log('Recomputing (query="' + query + '", reverse=' + reverse + ')');
    const q = query.trim().toLowerCase();
    const matches = TOPICS.filter((item) => item.toLowerCase().includes(q));
    return reverse ? [...matches].reverse() : matches;
  }, [query, reverse]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter topics..."
          className="min-w-[140px] flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm"
        />
        <button
          onClick={() => setReverse((r) => !r)}
          className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent)]"
        >
          {reverse ? 'Z → A' : 'A → Z'}
        </button>
        <button
          onClick={() => setClicks((c) => c + 1)}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium"
        >
          Unrelated: {clicks}
        </button>
      </div>

      <p className="text-xs text-[var(--text-faint)]">
        Matches ({filtered.length}): {filtered.join(', ') || 'None'}
      </p>
    </div>
  );
}`,
  },
  {
    id: 'react-compiler',
    order: 23,
    stageId: 'advanced',
    title: 'React Compiler',
    summary: 'Automatic build-time memoization so you write clean React without manual tuning.',
    explanation: [
      'Traditionally, developers had to sprinkle useMemo, useCallback, and React.memo by hand to stop slow re-renders — easy to forget, easy to get dependency arrays wrong, and noisy to read.',
      'React Compiler analyzes your pure components and hooks during the build step and inserts fine-grained memoization automatically. You just follow the Rules of React (pure renders and immutable state) and write straightforward JavaScript.',
    ],
    keyTakeaways: [
      'Runs at build time — zero extra boilerplate inside your components.',
      'Relies on pure render logic and never mutating props or state directly.',
      'useMemo and useCallback remain available as escape hatches when needed.',
    ],
    fileName: 'ReactCompiler.jsx',
    visualizer: 'compiler-compare',
    challengePrompt:
      'Add a category total (sum of prices) directly inside ProductSummary — clean, readable code that React Compiler automatically memoizes for you.',
    hint: 'Compute const total = visible.reduce((sum, p) => sum + p.price, 0); directly in render without wrapping in useMemo.',
    starterCode: `const PRODUCTS = [
  { id: 1, name: 'Notebook', category: 'Desk', price: 12 },
  { id: 2, name: 'Pen set', category: 'Desk', price: 8 },
  { id: 3, name: 'Mug', category: 'Kitchen', price: 14 },
];

function ProductSummary({ items, filter }) {
  // Plain, readable code — no manual useMemo or useCallback boilerplate!
  const visible =
    filter === 'All'
      ? items
      : items.filter((item) => item.category === filter);

  return (
    <ul className="space-y-1.5">
      {visible.map((item) => (
        <li
          key={item.id}
          className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-sm"
        >
          <span>{item.name}</span>
          <span className="font-mono text-xs text-[var(--text-faint)]">
            \${item.price}
          </span>
        </li>
      ))}
    </ul>
  );
}

function App() {
  const [filter, setFilter] = useState('All');

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5">
        {['All', 'Desk', 'Kitchen'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={
              filter === tab
                ? 'rounded-lg bg-[var(--accent)] px-3 py-1 text-xs font-medium text-white dark:text-slate-950'
                : 'rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--text-muted)]'
            }
          >
            {tab}
          </button>
        ))}
      </div>
      <ProductSummary items={PRODUCTS} filter={filter} />
    </div>
  );
}`,
    solutionCode: `const PRODUCTS = [
  { id: 1, name: 'Notebook', category: 'Desk', price: 12 },
  { id: 2, name: 'Pen set', category: 'Desk', price: 8 },
  { id: 3, name: 'Mug', category: 'Kitchen', price: 14 },
];

function ProductSummary({ items, filter }) {
  // Plain, pure render logic — ideal for React Compiler!
  const visible =
    filter === 'All'
      ? items
      : items.filter((item) => item.category === filter);

  const total = visible.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="space-y-2">
      <ul className="space-y-1.5">
        {visible.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-sm"
          >
            <span>{item.name}</span>
            <span className="font-mono text-xs text-[var(--text-faint)]">
              \${item.price}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex justify-between border-t border-[var(--border)] pt-2 text-xs font-medium">
        <span>Total ({visible.length} items)</span>
        <span className="font-mono text-[var(--accent)]">\${total}</span>
      </div>
    </div>
  );
}

function App() {
  const [filter, setFilter] = useState('All');

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5">
        {['All', 'Desk', 'Kitchen'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={
              filter === tab
                ? 'rounded-lg bg-[var(--accent)] px-3 py-1 text-xs font-medium text-white dark:text-slate-950'
                : 'rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--text-muted)]'
            }
          >
            {tab}
          </button>
        ))}
      </div>
      <ProductSummary items={PRODUCTS} filter={filter} />
    </div>
  );
}`,
  },
];
