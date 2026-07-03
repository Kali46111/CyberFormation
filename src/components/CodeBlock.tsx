"use client";

import { useState } from "react";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language = "python" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Basic syntax highlighting for Python
  const highlightCode = (code: string) => {
    if (language !== "python") return code;

    return code
      .split("\n")
      .map((line) => {
        // Comments
        const commentIndex = line.indexOf("#");
        let codePart = line;
        let commentPart = "";

        if (commentIndex !== -1) {
          // Check if # is inside a string
          const beforeHash = line.substring(0, commentIndex);
          const singleQuotes = (beforeHash.match(/'/g) || []).length;
          const doubleQuotes = (beforeHash.match(/"/g) || []).length;
          if (singleQuotes % 2 === 0 && doubleQuotes % 2 === 0) {
            codePart = line.substring(0, commentIndex);
            commentPart = line.substring(commentIndex);
          }
        }

        // Highlight keywords
        const keywords = [
          "import",
          "from",
          "def",
          "class",
          "return",
          "if",
          "else",
          "elif",
          "for",
          "while",
          "in",
          "not",
          "and",
          "or",
          "try",
          "except",
          "with",
          "as",
          "True",
          "False",
          "None",
          "print",
          "lambda",
          "raise",
          "pass",
          "break",
          "continue",
        ];

        let highlighted = codePart;
        keywords.forEach((kw) => {
          const regex = new RegExp(`\\b(${kw})\\b`, "g");
          highlighted = highlighted.replace(
            regex,
            `<span class="text-purple-400">$1</span>`
          );
        });

        // Strings
        highlighted = highlighted.replace(
          /(["'])(?:(?=(\\?))\2.)*?\1/g,
          '<span class="text-emerald-400">$&</span>'
        );

        // f-strings
        highlighted = highlighted.replace(
          /\bf(["'])/g,
          '<span class="text-emerald-400">f$1</span>'
        );

        // Numbers
        highlighted = highlighted.replace(
          /\b(\d+)\b/g,
          '<span class="text-amber-400">$1</span>'
        );

        if (commentPart) {
          highlighted += `<span class="text-slate-500 italic">${commentPart}</span>`;
        }

        return highlighted;
      })
      .join("\n");
  };

  return (
    <div className="code-block relative group">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-700/50 bg-[#161b22]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <span className="text-xs text-slate-500 ml-2">{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded hover:bg-slate-700/50 transition-colors"
        >
          {copied ? "✅ Copié !" : "📋 Copier"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed">
        <code dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />
      </pre>
    </div>
  );
}
