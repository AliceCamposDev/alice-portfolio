import { Fragment, useState, type ReactNode } from "react";
import "./kit.css";

export interface CodePreviewProps {
  title: string;
  language?: string;
  code: string;
  badge?: string;
  badgeTone?: "success" | "warning" | "info" | "highlight";
}

const SQL_TOKEN_REGEX =
  /('[^']*'|"[^"]*")|(\b\d+(?:\.\d+)?\b)|(\b(?:select|from|where|join|inner|left|right|outer|on|update|set|delete|insert|into|values|with|nolock|top|as|and|or|not|in|is|null|order|group|by|having|drop|truncate|table|create|alter|distinct|union|case|when|then|else|end)\b)|(\bdbo\b(?=\.))|(>=|<=|<>|!=|=|;|,|\(|\))/gi;

function splitSqlComment(line: string): [string, string | null] {
  let inSingle = false;
  let inDouble = false;

  for (let i = 0; i < line.length - 1; i += 1) {
    const ch = line[i];
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
    } else if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
    } else if (!inSingle && !inDouble && ch === "-" && line[i + 1] === "-") {
      return [line.slice(0, i), line.slice(i)];
    }
  }

  return [line, null];
}

function highlightSqlLine(line: string, lineIndex: number): ReactNode {
  const [codePart, commentPart] = splitSqlComment(line);
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let tokenIndex = 0;

  SQL_TOKEN_REGEX.lastIndex = 0;
  let match = SQL_TOKEN_REGEX.exec(codePart);

  while (match !== null) {
    if (match.index > lastIndex) {
      nodes.push(codePart.slice(lastIndex, match.index));
    }

    const [full, str, num, kw, schema, op] = match;
    let className = "";

    if (str) className = "ui-token--string";
    else if (num) className = "ui-token--number";
    else if (kw) className = "ui-token--keyword";
    else if (schema) className = "ui-token--identifier";
    else if (op) className = "ui-token--operator";

    nodes.push(
      <span key={`${lineIndex}-${tokenIndex}`} className={className}>
        {full}
      </span>,
    );

    tokenIndex += 1;
    lastIndex = match.index + full.length;
    match = SQL_TOKEN_REGEX.exec(codePart);
  }

  if (lastIndex < codePart.length) {
    nodes.push(codePart.slice(lastIndex));
  }

  if (commentPart) {
    nodes.push(
      <span key={`${lineIndex}-comment`} className="ui-token--comment">
        {commentPart}
      </span>,
    );
  }

  return nodes;
}

function highlightEnvLine(line: string, lineIndex: number): ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("#")) {
    return <span className="ui-token--comment">{line}</span>;
  }

  const eqIndex = line.indexOf("=");
  if (eqIndex === -1) return line;

  const key = line.slice(0, eqIndex);
  const rest = line.slice(eqIndex + 1);
  const hashIndex = rest.indexOf(" #");
  const value = hashIndex === -1 ? rest : rest.slice(0, hashIndex);
  const comment = hashIndex === -1 ? null : rest.slice(hashIndex);

  return (
    <Fragment key={lineIndex}>
      <span className="ui-token--keyword">{key}</span>
      <span className="ui-token--operator">=</span>
      <span className="ui-token--string">{value}</span>
      {comment && <span className="ui-token--comment">{comment}</span>}
    </Fragment>
  );
}

function highlightShellLine(line: string, lineIndex: number): ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("#")) {
    return <span className="ui-token--comment">{line}</span>;
  }

  const parts = line.split(/(\s+)/);
  let seenCommand = false;

  return parts.map((part, idx) => {
    if (!part || /^\s+$/.test(part)) return part;

    if (!seenCommand) {
      seenCommand = true;
      return (
        <span key={`${lineIndex}-${idx}`} className="ui-token--keyword">
          {part}
        </span>
      );
    }

    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <span key={`${lineIndex}-${idx}`} className="ui-token--string">
          {part}
        </span>
      );
    }

    if (part.startsWith("-") || part.includes(":")) {
      return (
        <span key={`${lineIndex}-${idx}`} className="ui-token--identifier">
          {part}
        </span>
      );
    }

    return part;
  });
}

function renderHighlightedCode(code: string, language: string): ReactNode {
  const lang = language.toLowerCase();
  const lines = code.split("\n");

  return lines.map((line, index) => {
    let content: ReactNode = line;

    if (lang.includes("sql")) {
      content = highlightSqlLine(line, index);
    } else if (lang === "env" || lang === ".env") {
      content = highlightEnvLine(line, index);
    } else if (
      lang.includes("powershell") ||
      lang.includes("bash") ||
      lang.includes("sh")
    ) {
      content = highlightShellLine(line, index);
    }

    return (
      <Fragment key={index}>
        {content}
        {index < lines.length - 1 ? "\n" : null}
      </Fragment>
    );
  });
}

export function CodePreview({
  title,
  language = "T-SQL",
  code,
  badge,
  badgeTone = "info",
}: CodePreviewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="ui-code-preview">
      <div className="ui-code-preview__header">
        <div className="ui-code-preview__meta">
          <span className="ui-code-preview__title">{title}</span>
          <span className="ui-code-preview__lang">{language}</span>
          {badge && (
            <span className={`ui-badge ui-badge--${badgeTone}`}>{badge}</span>
          )}
        </div>
        <button
          type="button"
          className="ui-code-preview__copy"
          onClick={handleCopy}
        >
          {copied ? "Copiado ✓" : "Copiar"}
        </button>
      </div>
      <pre className="ui-code-preview__body">
        <code>{renderHighlightedCode(code, language)}</code>
      </pre>
    </div>
  );
}
