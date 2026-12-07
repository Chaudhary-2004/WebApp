import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { CodeSnippet } from '../types';

const C_KEYWORDS = new Set([
  'int', 'char', 'void', 'return', 'for', 'while', 'if', 'else', 'struct',
  'typedef', 'const', 'static', 'sizeof', 'pid_t', 'NULL', 'STDIN_FILENO', 'STDOUT_FILENO',
]);

const PY_KEYWORDS = new Set([
  'import', 'from', 'class', 'def', 'return', 'with', 'as', 'if', 'else', 'elif',
  'for', 'in', 'try', 'except', 'None', 'True', 'False', 'self', 'super', 'str', 'int', 'float',
]);

function highlightLine(line: string, lang: CodeSnippet['language']) {
  const commentIndex = lang === 'c' ? line.indexOf('//') : line.indexOf('#');
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : '';
  const keywords = lang === 'c' ? C_KEYWORDS : PY_KEYWORDS;

  const tokens = codePart.split(/("[^"]*"|'[^']*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (tok.startsWith('"') || tok.startsWith("'")) {
          return (
            <span key={i} className="text-[#A5D6FF]">
              {tok}
            </span>
          );
        }
        if (keywords.has(tok)) {
          return (
            <span key={i} className="text-[#76B900] font-medium">
              {tok}
            </span>
          );
        }
        if (/^\d+(?:\.\d+)?$/.test(tok)) {
          return (
            <span key={i} className="text-[#36C5F0]">
              {tok}
            </span>
          );
        }
        if (tokens[i + 1]?.startsWith('(') && /^[A-Za-z_][A-Za-z0-9_]*$/.test(tok)) {
          return (
            <span key={i} className="text-[#E2C08D]">
              {tok}
            </span>
          );
        }
        return <span key={i}>{tok}</span>;
      })}
      {commentPart && <span className="text-[#6E7C8A] italic">{commentPart}</span>}
    </>
  );
}

export function CodeBlock({ snippet }: { snippet: CodeSnippet }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = snippet.code.split('\n');

  return (
    <div className="rounded-xl border border-[#303A44] bg-[#0C1014] overflow-hidden text-[#E6EDF3]">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#151B22] border-b border-[#2A333D]">
        <div className="flex items-center gap-2 min-w-0 text-xs">
          <span className="font-medium text-[#F5F7FA] truncate">{snippet.title}</span>
          <span className="text-[#6E7C8A]" aria-hidden="true">·</span>
          <span className="font-mono text-[#76B900] uppercase">{snippet.language}</span>
          {snippet.isIllustrative && (
            <>
              <span className="hidden sm:inline text-[#6E7C8A]" aria-hidden="true">·</span>
              <span className="hidden sm:inline text-[#82909E]">Illustrative pattern</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded border border-[#2D3843] text-[#AAB4BE] hover:text-white hover:border-[#76B900]/60 transition-colors whitespace-nowrap shrink-0"
          aria-label={`Copy ${snippet.title}`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#76B900]" />
              <span className="text-[#76B900]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="table-row">
              <span className="table-cell pr-4 text-right select-none text-[#53606D] tabular-nums w-8">
                {idx + 1}
              </span>
              <span className="table-cell whitespace-pre">
                {highlightLine(line, snippet.language)}
              </span>
            </div>
          ))}
        </code>
      </pre>

      <div className="px-4 py-2 border-t border-[#222B34] bg-[#10151B] text-[11px] text-[#8E9CA9]">
        {snippet.caption}
      </div>
    </div>
  );
}
