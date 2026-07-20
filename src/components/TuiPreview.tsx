import { useState, useEffect, useRef } from 'react';
import type { ThemeTokens, ThemeMode } from '../types';
import { themeToCssVars } from '../utils/theme-to-css';
import './TuiPreview.css';

interface TuiPreviewProps {
  tokens: ThemeTokens;
  mode: ThemeMode;
  asciiArt?: string;
}

export function TuiPreview({ tokens, mode, asciiArt }: TuiPreviewProps) {
  const [inputText, setInputText] = useState<string>('');
  const [showTyping, setShowTyping] = useState<boolean>(false);
  const vars = themeToCssVars(tokens, mode);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (typingTimer.current) clearTimeout(typingTimer.current);
    };
  }, []);

  const handleInputFocus = () => {
    if (!showTyping) {
      setShowTyping(true);
      const text = 'How is authentication handled in @packages/functions/src/api/index.ts';
      let i = 0;
      const type = () => {
        if (i <= text.length) {
          setInputText(text.slice(0, i));
          i++;
          typingTimer.current = setTimeout(type, 30);
        }
      };
      type();
    }
  };

  const handleInputBlur = () => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
  };

  return (
    <div
      className="tui-preview"
      style={{
        '--mock-bg': vars['--oc-background'],
        '--mock-panel': vars['--oc-background-panel'],
        '--mock-element': vars['--oc-background-element'],
        '--mock-text': vars['--oc-text'],
        '--mock-text-muted': vars['--oc-text-muted'],
        '--mock-border': vars['--oc-border'],
        '--mock-border-active': vars['--oc-border-active'],
        '--mock-border-subtle': vars['--oc-border-subtle'],
        '--mock-primary': vars['--oc-primary'],
        '--mock-secondary': vars['--oc-secondary'],
        '--mock-accent': vars['--oc-accent'],
        '--mock-error': vars['--oc-error'],
        '--mock-warning': vars['--oc-warning'],
        '--mock-success': vars['--oc-success'],
        '--mock-info': vars['--oc-info'],
        '--mock-diff-added': vars['--oc-diff-added'],
        '--mock-diff-removed': vars['--oc-diff-removed'],
        '--mock-diff-added-bg': vars['--oc-diff-added-bg'] || 'transparent',
        '--mock-diff-removed-bg': vars['--oc-diff-removed-bg'] || 'transparent',
        '--mock-syntax-keyword': vars['--oc-syntax-keyword'],
        '--mock-syntax-function': vars['--oc-syntax-function'],
        '--mock-syntax-string': vars['--oc-syntax-string'],
        '--mock-syntax-number': vars['--oc-syntax-number'],
        '--mock-syntax-comment': vars['--oc-syntax-comment'],
        '--mock-syntax-variable': vars['--oc-syntax-variable'],
        '--mock-syntax-operator': vars['--oc-syntax-operator'],
        '--mock-syntax-type': vars['--oc-syntax-type'],
        '--mock-syntax-punctuation': vars['--oc-syntax-punctuation'],
        '--mock-markdown-heading': vars['--oc-markdown-heading'],
        '--mock-markdown-code': vars['--oc-markdown-code'],
        '--mock-markdown-link': vars['--oc-markdown-link'],
        '--mock-markdown-link-text': vars['--oc-markdown-link-text'],
        '--mock-markdown-strong': vars['--oc-markdown-strong'],
        '--mock-markdown-list-item': vars['--oc-markdown-list-item'],
      } as React.CSSProperties}
    >
      {/* Title bar */}
      <div className="tui-titlebar">
        <div className="tui-dots">
          <span className="tui-dot tui-dot-red" />
          <span className="tui-dot tui-dot-yellow" />
          <span className="tui-dot tui-dot-green" />
        </div>
        <span className="tui-titlebar-text">opencode — theme-studio</span>
      </div>

      {/* Main content */}
      <div className="tui-body">
        {/* Left panel — conversation */}
        <div className="tui-conversation">
          {/* Message 1: User */}
          <div className="tui-msg tui-msg-user">
            <div className="tui-msg-author">YOU</div>
            <div className="tui-msg-content">
              How is authentication handled in <span className="tui-link">@packages/functions/src/api/index.ts</span>
            </div>
          </div>

          {/* Message 2: Assistant */}
          <div className="tui-msg tui-msg-assistant">
            <div className="tui-msg-author tui-msg-author-primary">CLAUDE SONNET 4.5</div>
            <div className="tui-msg-content">
              <p>Looking at the codebase, authentication is handled through a middleware-based approach using JWT tokens. Here's how it works:</p>
              <div className="tui-markdown">
                <span className="tui-md-hr">―</span>
                <p><span className="tui-md-strong">Key Components:</span></p>
                <ul>
                  <li><span className="tui-md-li">•</span> <span className="tui-link">AuthMiddleware</span> — validates tokens on every request</li>
                  <li><span className="tui-md-li">•</span> <span className="tui-link">JWTService</span> — handles token creation and verification</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tool Call */}
          <div className="tui-tool-call">
            <div className="tui-tool-header">
              <span className="tui-tool-icon">⚙</span>
              <span className="tui-tool-name">readFile</span>
              <span className="tui-tool-status">completed</span>
            </div>
          </div>

          {/* Diff Output */}
          <div className="tui-diff">
            <div className="tui-diff-header">
              <span className="tui-diff-title">src/auth/middleware.ts</span>
            </div>
            <pre className="tui-diff-content">
              <span className="tui-diff-line-num">@@ -10,6 +10,8 @@</span>{'\n'}
              <span className="tui-diff-context">   const memo = [0, 1];</span>{'\n'}
              <span className="tui-diff-context">   for (let i = 2; i &lt;= n; i++) {'{'}</span>{'\n'}
              <span className="tui-diff-context">     memo[i] = memo[i - 1] + memo[i - 2];</span>{'\n'}
              <span className="tui-diff-added">+    // Track iteration count</span>{'\n'}
              <span className="tui-diff-added">+    console.log(`Iteration ${'{'}i - 1{'}'}`);</span>{'\n'}
              <span className="tui-diff-context">   {'}'}</span>{'\n'}
              <span className="tui-diff-context">   return memo[n];</span>{'\n'}
              <span className="tui-diff-context"> {'}'}</span>
            </pre>
          </div>

          {/* Assistant follow-up */}
          <div className="tui-msg tui-msg-assistant">
            <div className="tui-msg-content">
              <p>I've updated the middleware. Here's what changed:</p>
            </div>
          </div>

          {/* Code Block */}
          <div className="tui-code-block">
            <div className="tui-code-header">
              <span className="tui-code-lang">typescript</span>
            </div>
            <pre className="tui-code-content">
              <span className="tui-code-keyword">function</span> <span className="tui-code-function">fibonacci</span>(<span className="tui-code-variable">n</span>: <span className="tui-code-type">number</span>): <span className="tui-code-type">number</span> {'{'}{'\n'}
              {'  '}<span className="tui-code-keyword">if</span> (<span className="tui-code-variable">n</span> <span className="tui-code-operator">&lt;=</span> <span className="tui-code-number">1</span>) <span className="tui-code-keyword">return</span> <span className="tui-code-variable">n</span>;{'\n'}
              {'  '}<span className="tui-code-keyword">const</span> <span className="tui-code-variable">memo</span> = [<span className="tui-code-number">0</span>, <span className="tui-code-number">1</span>];{'\n'}
              {'  '}<span className="tui-code-keyword">for</span> (<span className="tui-code-keyword">let</span> <span className="tui-code-variable">i</span> = <span className="tui-code-number">2</span>; <span className="tui-code-variable">i</span> <span className="tui-code-operator">&lt;=</span> <span className="tui-code-variable">n</span>; <span className="tui-code-variable">i</span>++) {'{'}{'\n'}
              {'    '}<span className="tui-code-variable">memo</span>[<span className="tui-code-variable">i</span>] = <span className="tui-code-variable">memo</span>[<span className="tui-code-variable">i</span> - <span className="tui-code-number">1</span>] + <span className="tui-code-variable">memo</span>[<span className="tui-code-variable">i</span> - <span className="tui-code-number">2</span>];{'\n'}
              {'  }'}{'\n'}
              {'  '}<span className="tui-code-keyword">return</span> <span className="tui-code-variable">memo</span>[<span className="tui-code-variable">n</span>];{'\n'}
              {'}'}
            </pre>
          </div>
        </div>

        {/* Sidebar separator */}
        <div className="tui-sidebar-sep" />

        {/* Right panel — sidebar */}
        <div className="tui-sidebar">
          {/* ASCII Art */}
          {asciiArt && (
            <div className="tui-ascii-art">
              <pre className="tui-ascii-art-content">{asciiArt}</pre>
            </div>
          )}
          <div className="tui-sidebar-section">
            <div className="tui-sidebar-label">SESSION</div>
            <div className="tui-sidebar-value tui-sidebar-primary">theme-studio</div>
          </div>
          <div className="tui-sidebar-section">
            <div className="tui-sidebar-label">CONTEXT</div>
            <div className="tui-sidebar-value">
              <span className="tui-sidebar-warning">10.2K</span>
              <span className="tui-sidebar-muted"> tokens</span>
            </div>
          </div>
          <div className="tui-sidebar-section">
            <div className="tui-sidebar-label">COST</div>
            <div className="tui-sidebar-value tui-sidebar-success">$0.03</div>
          </div>
        </div>
      </div>

      {/* Input area */}
      <div className="tui-input-area">
        <div className="tui-input-border-top">
          <span className="tui-input-corner">╰</span>
          <span className="tui-input-border-line" />
        </div>
        <div className="tui-input-body">
          <span className="tui-input-prompt">│</span>
          <div className="tui-input-field" onClick={handleInputFocus} onBlur={handleInputBlur} tabIndex={0}>
            {inputText || <span className="tui-input-placeholder">Ask anything...</span>}
            <span className={`tui-input-cursor ${showTyping ? 'blink' : ''}`} />
          </div>
          <div className="tui-model-badge">
            <span className="tui-model-dot" />
            <span className="tui-model-name">Build</span>
            <span className="tui-model-divider">|</span>
            <span className="tui-model-full">Claude Sonnet 4.5</span>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="tui-statusbar">
        <span className="tui-status-item">● theme-studio</span>
        <span className="tui-status-divider">|</span>
        <span className="tui-status-item">/help for commands</span>
        <span className="tui-status-spacer" />
        <span className="tui-status-item tui-status-primary">Tab: Plan mode</span>
      </div>
    </div>
  );
}
