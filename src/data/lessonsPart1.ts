import type { Lesson } from '../types';

export const LESSONS_PART_1: Lesson[] = [
  {
    id: 'components',
    order: 1,
    stageId: 'foundations',
    title: 'Components',
    summary: 'Break your UI into small, reusable JavaScript functions.',
    explanation: [
      'A React component is simply a JavaScript function that returns UI. Its name always starts with a capital letter so React can tell it apart from plain HTML tags like <button> or <div>.',
      'Instead of building one giant page, you snap small components together like Lego bricks into a component tree — for example, App contains a Greeting card and a Badge.',
    ],
    keyTakeaways: [
      'Component names must be PascalCase (e.g. ProfileCard, not profileCard).',
      'Reuse the same component as many times as you want without repeating markup.',
    ],
    fileName: 'Components.jsx',
    visualizer: 'component-tree',
    challengePrompt:
      'Create a small StatusBadge component that returns a pill saying "Ready" and render it inside GreetingCard.',
    hint: 'Define function StatusBadge() { return <span>Ready</span>; } above GreetingCard, then render <StatusBadge /> inside it.',
    starterCode: `function GreetingCard() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <h3 className="text-base font-semibold">Hello, React learner</h3>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        This card is its own reusable component.
      </p>
    </div>
  );
}

function App() {
  return (
    <div className="space-y-3">
      <GreetingCard />
      <GreetingCard />
    </div>
  );
}`,
    solutionCode: `function StatusBadge() {
  return (
    <span className="inline-block rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]">
      Ready
    </span>
  );
}

function GreetingCard() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold">Hello, React learner</h3>
        <StatusBadge />
      </div>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        This card is its own reusable component.
      </p>
    </div>
  );
}

function App() {
  return (
    <div className="space-y-3">
      <GreetingCard />
      <GreetingCard />
    </div>
  );
}`,
  },
  {
    id: 'jsx',
    order: 2,
    stageId: 'foundations',
    title: 'JSX',
    summary: 'Write HTML-like markup directly inside JavaScript.',
    explanation: [
      'JSX looks like HTML, yet it is actually syntactic sugar for JavaScript function calls. Tools like Vite transform your JSX into plain JavaScript before the browser ever sees it.',
      'Because JSX lives inside JavaScript, a few attribute names change: class becomes className, for becomes htmlFor, and every tag must be closed (like <img /> or <input />).',
    ],
    keyTakeaways: [
      'Use className instead of class because class is a reserved JS keyword.',
      'Return a single root element from each component.',
      'Self-close empty tags like <hr /> and <br />.',
    ],
    fileName: 'JsxRules.jsx',
    challengePrompt:
      'Link the <label> to the <input> using JSX\'s htmlFor + id, then turn the helper note text green once connected.',
    hint: 'Add id="first-name" on <input> and htmlFor="first-name" on <label> (JSX uses htmlFor instead of HTML\'s for).',
    starterCode: `function App() {
  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <h3 className="text-base font-semibold">Quick signup</h3>
      <label className="block text-sm text-[var(--text-muted)]">
        Your first name
      </label>
      <input
        type="text"
        placeholder="Type here..."
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"
      />
      <p className="text-xs text-[var(--text-faint)]">
        Try changing className to class to see what React says!
      </p>
    </div>
  );
}`,
    solutionCode: `function App() {
  return (
    <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <h3 className="text-base font-semibold">Quick signup</h3>
      <label htmlFor="first-name" className="block text-sm text-[var(--text-muted)]">
        Your first name
      </label>
      <input
        id="first-name"
        type="text"
        placeholder="Type here..."
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"
      />
      <p className="text-xs text-[var(--success)]">
        Valid JSX: htmlFor matches id, className is used, and tags are closed.
      </p>
    </div>
  );
}`,
  },
  {
    id: 'curly-braces',
    order: 3,
    stageId: 'foundations',
    title: 'Curly Braces',
    summary: 'Open a window into JavaScript right inside your JSX.',
    explanation: [
      'Whenever you want dynamic content inside JSX — a variable, a math expression, a function call, or a ternary condition — wrap it in curly braces { }.',
      'You can use curly braces both inside tags (<h1>{name}</h1>) and inside attribute values (style={{ color: accent }}). That double brace in style is simply an object literal inside JSX braces.',
    ],
    keyTakeaways: [
      'Anything that produces a value (an expression) works inside { }.',
      'Statements like if or for go outside the return, not directly inside { }.',
    ],
    fileName: 'CurlyBraces.jsx',
    challengePrompt:
      'Add a discount calculation inside curly braces so the card shows the final price after 20% off.',
    hint: 'Create const discounted = price * 0.8; and render ${discounted.toFixed(2)} inside JSX curly braces.',
    starterCode: `function App() {
  const course = 'React Fundamentals';
  const lessons = 20;
  const price = 40;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--accent)]">
        {course.toUpperCase()}
      </p>
      <h3 className="mt-1 text-lg font-semibold">
        {lessons} bite-sized lessons
      </h3>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        Regular price: \${price} — try calculating a 20% discount in {'{ }'}!
      </p>
    </div>
  );
}`,
    solutionCode: `function App() {
  const course = 'React Fundamentals';
  const lessons = 20;
  const price = 40;
  const discounted = price * 0.8;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--accent)]">
        {course.toUpperCase()}
      </p>
      <h3 className="mt-1 text-lg font-semibold">
        {lessons} bite-sized lessons
      </h3>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        <span className="line-through">\${price}</span>{' '}
        <span className="font-semibold text-[var(--success)]">
          \${discounted.toFixed(2)}
        </span>{' '}
        after 20% off
      </p>
    </div>
  );
}`,
  },
  {
    id: 'fragments',
    order: 4,
    stageId: 'foundations',
    title: 'Fragments',
    summary: 'Return sibling elements without adding extra wrapper divs.',
    explanation: [
      'A component can only return one root element because a JavaScript function can only return one value. Wrapping siblings in a <div> works, but it clutters the real DOM and can break flex/grid layouts.',
      'A Fragment — written <>...</> — groups sibling elements together for React while disappearing completely from the actual HTML output.',
    ],
    keyTakeaways: [
      'Use <>...</> for the common shorthand syntax.',
      'Use <Fragment key={id}> when rendering a keyed Fragment inside a list.',
    ],
    fileName: 'Fragments.jsx',
    challengePrompt:
      'Replace the unnecessary outer <div> in HeaderItems with a Fragment (<>...</>) so the grid places all three items directly side by side.',
    hint: 'Swap <div> and </div> inside HeaderItems for <> and </>. Watch how the 3 items snap into columns!',
    starterCode: `function HeaderItems() {
  // This extra <div> breaks the parent 3-column grid!
  return (
    <div>
      <div className="rounded-lg bg-[var(--accent-soft)] p-3 text-center text-sm font-medium text-[var(--accent)]">
        Learn
      </div>
      <div className="rounded-lg bg-[var(--accent-soft)] p-3 text-center text-sm font-medium text-[var(--accent)]">
        Practice
      </div>
      <div className="rounded-lg bg-[var(--accent-soft)] p-3 text-center text-sm font-medium text-[var(--accent)]">
        Build
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <HeaderItems />
    </div>
  );
}`,
    solutionCode: `function HeaderItems() {
  return (
    <>
      <div className="rounded-lg bg-[var(--accent-soft)] p-3 text-center text-sm font-medium text-[var(--accent)]">
        Learn
      </div>
      <div className="rounded-lg bg-[var(--accent-soft)] p-3 text-center text-sm font-medium text-[var(--accent)]">
        Practice
      </div>
      <div className="rounded-lg bg-[var(--accent-soft)] p-3 text-center text-sm font-medium text-[var(--accent)]">
        Build
      </div>
    </>
  );
}

function App() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <HeaderItems />
    </div>
  );
}`,
  },
  {
    id: 'props',
    order: 5,
    stageId: 'foundations',
    title: 'Props',
    summary: 'Pass data downward from parent to child components.',
    explanation: [
      'Props are the arguments you pass into a component, just like parameters to a function. They let one reusable component render completely different data each time.',
      'Props are read-only and flow one way — from parent down to child. Destructuring them in the parameter list ({ title, minutes }) keeps your code easy to scan.',
    ],
    keyTakeaways: [
      'Pass strings with quotes and numbers, objects, or functions with { }.',
      'Never mutate props inside a child component.',
    ],
    fileName: 'Props.jsx',
    challengePrompt:
      'Add a third <TopicCard /> for "Props" and accept an optional difficulty prop with a default value of "Beginner".',
    hint: 'Update the signature to function TopicCard({ title, minutes, difficulty = "Beginner" }) and render {difficulty}.',
    starterCode: `function TopicCard({ title, minutes }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
      <span className="font-medium">{title}</span>
      <span className="text-xs text-[var(--text-faint)]">{minutes} min</span>
    </div>
  );
}

function App() {
  return (
    <div className="space-y-2">
      <TopicCard title="Components" minutes={2} />
      <TopicCard title="JSX" minutes={3} />
    </div>
  );
}`,
    solutionCode: `function TopicCard({ title, minutes, difficulty = 'Beginner' }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-xs text-[var(--accent)]">{difficulty}</p>
      </div>
      <span className="text-xs text-[var(--text-faint)]">{minutes} min</span>
    </div>
  );
}

function App() {
  return (
    <div className="space-y-2">
      <TopicCard title="Components" minutes={2} />
      <TopicCard title="JSX" minutes={3} />
      <TopicCard title="Props" minutes={4} difficulty="Core" />
    </div>
  );
}`,
  },
  {
    id: 'children',
    order: 6,
    stageId: 'composition',
    title: 'Children',
    summary: 'Nest any JSX inside a component using the special children prop.',
    explanation: [
      'When you put elements between an opening and closing component tag — like <Callout>Hello</Callout> — React hands everything inside to that component as a prop named children.',
      'This pattern is called composition. Wrapper components like Card, Modal, or Layout do not need to know what is inside them ahead of time, which keeps your app flexible and clean.',
    ],
    keyTakeaways: [
      'children can be text, elements, arrays, or even other components.',
      'Prefer composition over piling on dozens of rigid configuration props.',
    ],
    fileName: 'Children.jsx',
    challengePrompt:
      'Add a second <NoteBox /> wrapping a short list (<ul>) or button to see how children accepts any JSX.',
    hint: 'Reuse <NoteBox title="Try this">…your custom JSX…</NoteBox> directly inside App.',
    starterCode: `function NoteBox({ title, children }) {
  return (
    <section className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
      <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
        {title}
      </h4>
      <div className="mt-1.5 text-sm text-[var(--text)]">{children}</div>
    </section>
  );
}

function App() {
  return (
    <div className="space-y-3">
      <NoteBox title="Mental model">
        <p>Anything placed between the opening and closing tags becomes <code>children</code>.</p>
      </NoteBox>
    </div>
  );
}`,
    solutionCode: `function NoteBox({ title, children }) {
  return (
    <section className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
      <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
        {title}
      </h4>
      <div className="mt-1.5 text-sm text-[var(--text)]">{children}</div>
    </section>
  );
}

function App() {
  return (
    <div className="space-y-3">
      <NoteBox title="Mental model">
        <p>Anything placed between the opening and closing tags becomes <code>children</code>.</p>
      </NoteBox>
      <NoteBox title="Flexible content">
        <ul className="list-disc pl-4 space-y-1">
          <li>Plain paragraphs</li>
          <li>Buttons and forms</li>
          <li>Entire nested components</li>
        </ul>
      </NoteBox>
    </div>
  );
}`,
  },
  {
    id: 'keys',
    order: 7,
    stageId: 'composition',
    title: 'Keys',
    summary: 'Give each list item a stable ID so React tracks updates accurately.',
    explanation: [
      'You render lists in React by turning an array into JSX with .map(). React needs a unique key prop on each item so it knows which item was added, removed, or reordered between renders.',
      'Avoid using the array index as a key whenever a list can change order or items can be inserted or deleted — doing so causes subtle bugs where inputs or state stick to the wrong row.',
    ],
    keyTakeaways: [
      'Keys must be unique among siblings and stay stable across renders.',
      'Use a database/item ID (like item.id), not the array index, for dynamic lists.',
    ],
    fileName: 'Keys.jsx',
    visualizer: 'keys-reorder',
    challengePrompt:
      'Replace key={index} with key={item.id} so each row keeps its own identity when reversed.',
    hint: 'Pass key={item.id} to the <li> inside items.map((item) => …).',
    starterCode: `function App() {
  const [items, setItems] = useState([
    { id: 'comp', label: 'Components' },
    { id: 'jsx', label: 'JSX' },
    { id: 'props', label: 'Props' },
  ]);

  const reverse = () => setItems((prev) => [...prev].reverse());

  return (
    <div className="space-y-3">
      <button
        onClick={reverse}
        className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
      >
        Reverse list
      </button>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-sm"
          >
            <span>{item.label}</span>
            <input
              placeholder="Note..."
              className="w-32 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs"
            />
          </li>
        ))}
      </ul>
      <p className="text-xs text-[var(--text-faint)]">
        Type a note beside "Components", then click Reverse list to spot the index-key bug!
      </p>
    </div>
  );
}`,
    solutionCode: `function App() {
  const [items, setItems] = useState([
    { id: 'comp', label: 'Components' },
    { id: 'jsx', label: 'JSX' },
    { id: 'props', label: 'Props' },
  ]);

  const reverse = () => setItems((prev) => [...prev].reverse());

  return (
    <div className="space-y-3">
      <button
        onClick={reverse}
        className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white dark:text-slate-950"
      >
        Reverse list
      </button>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-sm"
          >
            <span>{item.label}</span>
            <input
              placeholder="Note..."
              className="w-32 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs"
            />
          </li>
        ))}
      </ul>
      <p className="text-xs text-[var(--success)]">
        Fixed! Now your note travels with "Components" when the list reverses.
      </p>
    </div>
  );
}`,
  },
  {
    id: 'rendering',
    order: 8,
    stageId: 'composition',
    title: 'Rendering',
    summary: 'React turns your state into UI through Trigger, Render, and Commit.',
    explanation: [
      'Rendering is React calling your component functions to figure out what the screen should look like right now. It happens in three calm steps: Trigger (state changes), Render (React calculates the new virtual UI tree), and Commit (React updates only the DOM parts that changed).',
      'That means you never manually hunt down elements with document.querySelector — you simply describe what the UI should be for the current data, and React handles the minimal DOM patch.',
    ],
    keyTakeaways: [
      'Rendering ≠ rewriting the whole DOM; React commits only the differences.',
      'Use conditional rendering (ternaries or &&) to describe every UI state declaratively.',
    ],
    fileName: 'Rendering.jsx',
    visualizer: 'render-cycle',
    challengePrompt:
      'Add a third view mode called "compact" using a ternary expression so clicking the button cycles full → compact → hidden.',
    hint: 'Store mode in state (e.g. "full" | "compact" | "hidden") and render different JSX for each value.',
    starterCode: `function App() {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="space-y-3">
      <button
        onClick={() => setExpanded((prev) => !prev)}
        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
      >
        {expanded ? 'Hide details' : 'Show details'}
      </button>

      {expanded ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm">
          <p className="font-medium">Declarative UI</p>
          <p className="mt-1 text-[var(--text-muted)]">
            When state flips, React re-runs App and commits just this panel.
          </p>
        </div>
      ) : (
        <p className="text-sm text-[var(--text-faint)]">Details are hidden.</p>
      )}
    </div>
  );
}`,
    solutionCode: `function App() {
  const modes = ['full', 'compact', 'hidden'];
  const [index, setIndex] = useState(0);
  const mode = modes[index];

  const cycle = () => setIndex((prev) => (prev + 1) % modes.length);

  return (
    <div className="space-y-3">
      <button
        onClick={cycle}
        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium"
      >
        View: {mode} (click to cycle)
      </button>

      {mode === 'full' ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm">
          <p className="font-medium">Declarative UI</p>
          <p className="mt-1 text-[var(--text-muted)]">
            When state flips, React re-runs App and commits just this panel.
          </p>
        </div>
      ) : mode === 'compact' ? (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-xs font-medium">
          Declarative UI — compact view
        </div>
      ) : (
        <p className="text-sm text-[var(--text-faint)]">Details are hidden.</p>
      )}
    </div>
  );
}`,
  },
];
