import React, {
  Component,
  createContext,
  Fragment,
  StrictMode,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { Editor, LiveError, LivePreview, LiveProvider } from 'react-live';
import { Check, Copy, RotateCcw, Terminal, Trash2 } from 'lucide-react';
import type { Lesson } from '../types';
import type { Theme } from '../hooks/useTheme';

interface PrismThemeStyle {
  color?: string;
  backgroundColor?: string;
  fontStyle?: 'normal' | 'italic';
}

interface CustomPrismTheme {
  plain: PrismThemeStyle;
  styles: Array<{
    types: string[];
    style: PrismThemeStyle;
  }>;
}

const LIGHT_THEME: CustomPrismTheme = {
  plain: { color: '#1f2937', backgroundColor: '#ffffff' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#6b7280', fontStyle: 'italic' } },
    { types: ['punctuation', 'operator'], style: { color: '#4b5563' } },
    { types: ['property', 'tag', 'boolean', 'number', 'constant', 'symbol'], style: { color: '#0e7490' } },
    { types: ['selector', 'attr-name', 'string', 'char', 'builtin'], style: { color: '#047857' } },
    { types: ['keyword', 'atrule', 'attr-value'], style: { color: '#7c3aed' } },
    { types: ['function', 'class-name'], style: { color: '#1d4ed8' } },
  ],
};

const DARK_THEME: CustomPrismTheme = {
  plain: { color: '#e5e7eb', backgroundColor: '#11161d' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#6b7280', fontStyle: 'italic' } },
    { types: ['punctuation', 'operator'], style: { color: '#9ca3af' } },
    { types: ['property', 'tag', 'boolean', 'number', 'constant', 'symbol'], style: { color: '#38bdf8' } },
    { types: ['selector', 'attr-name', 'string', 'char', 'builtin'], style: { color: '#6ee7b7' } },
    { types: ['keyword', 'atrule', 'attr-value'], style: { color: '#c4b5fd' } },
    { types: ['function', 'class-name'], style: { color: '#93c5fd' } },
  ],
};

function prepareCodeForLive(raw: string): string {
  const withoutImports = raw
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*import\s+['"][^'"]+['"];?\s*$/gm, '');
  const withoutExport = withoutImports.replace(/\bexport\s+default\s+/g, '');
  // Only treat an unindented top-level render(...) call as an explicit mount;
  // class component `  render() {` methods must still auto-append render(<App />).
  if (/^render\s*\(/m.test(withoutExport)) {
    return withoutExport;
  }
  return `${withoutExport}\n\nrender(<App />);`;
}

function formatLogArg(arg: unknown): string {
  if (typeof arg === 'string') return arg;
  if (arg instanceof Error) return arg.message;
  try {
    return JSON.stringify(arg);
  } catch {
    return String(arg);
  }
}

interface PreviewErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class PreviewErrorBoundary extends Component<
  { children: React.ReactNode; resetKey: string },
  PreviewErrorBoundaryState
> {
  state: PreviewErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): PreviewErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  componentDidUpdate(prevProps: { resetKey: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: '' });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-lg border border-[var(--danger)] bg-[var(--danger-soft)] p-3 text-xs text-[var(--danger)]">
          <p className="font-semibold">Runtime error</p>
          <p className="mt-1 font-mono">{this.state.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

interface CodeSandboxProps {
  lesson: Lesson;
  code: string;
  isModified: boolean;
  theme: Theme;
  onChangeCode: (nextCode: string) => void;
  onResetCode: () => void;
}

export function CodeSandbox({
  lesson,
  code,
  isModified,
  theme,
  onChangeCode,
  onResetCode,
}: CodeSandboxProps) {
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [mobileTab, setMobileTab] = useState<'both' | 'code' | 'preview'>('both');
  const mountedRef = useRef(true);
  const editorScrollRef = useRef<HTMLDivElement>(null);
  const previewScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Reset console output and scroll positions whenever user switches lessons
  useEffect(() => {
    setLogs([]);
    setMobileTab('both');
    if (editorScrollRef.current) editorScrollRef.current.scrollTop = 0;
    if (previewScrollRef.current) previewScrollRef.current.scrollTop = 0;
  }, [lesson.id]);

  const appendLog = useCallback((args: unknown[]) => {
    const line = args.map(formatLogArg).join(' ');
    queueMicrotask(() => {
      if (!mountedRef.current) return;
      setLogs((prev) => [...prev.slice(-19), line]);
    });
  }, []);

  const sandboxConsole = useMemo(
    () => ({
      log: (...args: unknown[]) => appendLog(args),
      warn: (...args: unknown[]) => appendLog(['warn:', ...args]),
      error: (...args: unknown[]) => appendLog(['error:', ...args]),
      info: (...args: unknown[]) => appendLog(args),
    }),
    [appendLog]
  );

  const scope = useMemo(
    () => ({
      React,
      Component,
      Fragment,
      StrictMode,
      Suspense,
      useState,
      useEffect,
      useRef,
      useContext,
      createContext,
      useReducer,
      useMemo,
      useCallback,
      createPortal,
      console: sandboxConsole,
    }),
    [sandboxConsole]
  );

  const liveCode = useMemo(() => prepareCodeForLive(code), [code]);
  const prismTheme = theme === 'dark' ? DARK_THEME : LIGHT_THEME;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be blocked in some contexts
    }
  };

  const handleReset = () => {
    setLogs([]);
    onResetCode();
  };

  return (
    <div className="flex h-full min-h-[460px] flex-col bg-[var(--surface)] lg:min-h-0">
      {/* Toolbar */}
      <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-3">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="truncate font-mono text-xs font-medium text-[var(--text)]">
            {lesson.fileName}
          </span>
          {isModified ? (
            <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]">
              Edited
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-1">
          {/* Compact mobile/narrow toggle */}
          <div className="mr-1 inline-flex rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5 text-[11px] lg:hidden">
            {(['both', 'code', 'preview'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setMobileTab(tab)}
                className={`rounded px-2 py-0.5 capitalize ${
                  mobileTab === tab
                    ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
                    : 'text-[var(--text-faint)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-[var(--text-muted)] transition hover:bg-[var(--surface)] hover:text-[var(--text)]"
            title="Copy code"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--success)]" />
                <span className="hidden sm:inline text-[var(--success)]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-[var(--text-muted)] transition hover:bg-[var(--surface)] hover:text-[var(--text)]"
            title="Reset code to starter"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Live Preview + Editable Editor */}
      <LiveProvider code={liveCode} scope={scope} noInline>
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Editable code */}
          <div
            ref={editorScrollRef}
            className={`calm-scroll live-editor-wrapper min-h-0 flex-1 overflow-auto border-b border-[var(--border)] bg-[var(--surface)] ${
              mobileTab === 'preview' ? 'hidden lg:block' : 'block'
            }`}
          >
            <Editor
              code={code}
              language="jsx"
              theme={prismTheme}
              onChange={onChangeCode}
              tabMode="indentation"
              style={{
                minHeight: '100%',
                padding: '14px 16px',
                backgroundColor: 'transparent',
              }}
            />
          </div>

          {/* Live output pane */}
          <div
            className={`flex shrink-0 flex-col bg-[var(--bg)] ${
              mobileTab === 'code'
                ? 'hidden lg:flex lg:max-h-[45%]'
                : mobileTab === 'preview'
                  ? 'flex-1'
                  : 'max-h-[45%] min-h-[168px]'
            }`}
          >
            <div className="flex h-8 shrink-0 items-center justify-between border-b border-[var(--border)] px-3">
              <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--text-faint)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                Live preview
              </span>
              <span className="text-[11px] text-[var(--text-faint)]">
                Updates as you type
              </span>
            </div>

            <div ref={previewScrollRef} className="calm-scroll flex-1 overflow-auto p-4">
              <PreviewErrorBoundary resetKey={`${lesson.id}:${code}`}>
                <LivePreview />
              </PreviewErrorBoundary>
              <LiveError className="mt-2 whitespace-pre-wrap rounded-lg border border-[var(--danger)] bg-[var(--danger-soft)] p-3 font-mono text-xs text-[var(--danger)]" />
            </div>

            {lesson.showConsole || logs.length > 0 ? (
              <div className="shrink-0 border-t border-[var(--border)] bg-[var(--surface)]">
                <div className="flex h-7 items-center justify-between border-b border-[var(--border)] px-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-faint)]">
                    <Terminal className="h-3 w-3" />
                    Console {logs.length > 0 ? `(${logs.length})` : ''}
                  </span>
                  {logs.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setLogs([])}
                      className="inline-flex items-center gap-1 text-[10px] text-[var(--text-faint)] hover:text-[var(--text)]"
                    >
                      <Trash2 className="h-3 w-3" />
                      Clear
                    </button>
                  ) : null}
                </div>
                <div className="calm-scroll max-h-24 overflow-auto px-3 py-2 font-mono text-[11px]">
                  {logs.length === 0 ? (
                    <p className="text-[var(--text-faint)]">
                      Console output will appear here when your code calls console.log().
                    </p>
                  ) : (
                    logs.map((line, index) => (
                      <div
                        key={`${index}-${line}`}
                        className="border-b border-[var(--border)]/50 py-0.5 text-[var(--text-muted)] last:border-b-0"
                      >
                        <span className="mr-1.5 text-[var(--accent)]">&rsaquo;</span>
                        {line}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </LiveProvider>
    </div>
  );
}
