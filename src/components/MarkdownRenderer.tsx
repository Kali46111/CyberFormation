"use client";

export default function MarkdownRenderer({ content }: { content: string }) {
  const renderMarkdown = (md: string): string => {
    let html = md;

    // Code blocks (```...```)
    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
      return `<pre class="bg-[#0d1117] border border-slate-700/50 rounded-lg p-4 overflow-x-auto my-4"><code class="text-sm text-slate-300">${escapeHtml(code.trim())}</code></pre>`;
    });

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Tables
    html = html.replace(/^\|(.+)\|$/gm, (match) => match);
    const lines = html.split("\n");
    let inTable = false;
    const processedLines: string[] = [];
    let tableRows: string[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith("|") && line.endsWith("|")) {
        if (!inTable) {
          inTable = true;
          tableRows = [];
        }
        // Skip separator row
        if (/^\|[\s-:|]+\|$/.test(line)) continue;
        tableRows.push(line);
      } else {
        if (inTable) {
          // Build table
          let table = '<table>';
          tableRows.forEach((row, idx) => {
            const cells = row.split("|").filter((c) => c.trim() !== "");
            const tag = idx === 0 ? "th" : "td";
            const rowTag = idx === 0 ? "thead" : "";
            const rowEndTag = idx === 0 ? "thead" : "";
            if (idx === 0) table += "<thead>";
            if (idx === 1) table += "<tbody>";
            table += "<tr>";
            cells.forEach((cell) => {
              table += `<${tag}>${processInline(cell.trim())}</${tag}>`;
            });
            table += "</tr>";
            if (idx === 0) table += "</thead>";
          });
          table += "</tbody></table>";
          processedLines.push(table);
          inTable = false;
          tableRows = [];
        }
        processedLines.push(line);
      }
    }

    if (inTable && tableRows.length > 0) {
      let table = '<table>';
      tableRows.forEach((row, idx) => {
        const cells = row.split("|").filter((c) => c.trim() !== "");
        const tag = idx === 0 ? "th" : "td";
        if (idx === 0) table += "<thead>";
        if (idx === 1) table += "<tbody>";
        table += "<tr>";
        cells.forEach((cell) => {
          table += `<${tag}>${processInline(cell.trim())}</${tag}>`;
        });
        table += "</tr>";
        if (idx === 0) table += "</thead>";
      });
      table += "</tbody></table>";
      processedLines.push(table);
    }

    html = processedLines.join("\n");

    // Blockquotes
    html = html.replace(/^>\s*(.+)$/gm, "<blockquote><p>$1</p></blockquote>");

    // Headers
    html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
    html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
    html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");

    // Bold and italic
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

    // Unordered lists
    html = html.replace(/^- (.+)$/gm, "<li>$1</li>");
    html = html.replace(/(<li>.*<\/li>\n?)+/g, "<ul>$&</ul>");

    // Paragraphs (lines that aren't already tags)
    html = html
      .split("\n")
      .map((line) => {
        const trimmed = line.trim();
        if (
          trimmed === "" ||
          trimmed.startsWith("<") ||
          trimmed.startsWith("|")
        )
          return line;
        return `<p>${trimmed}</p>`;
      })
      .join("\n");

    // Clean up extra paragraph tags
    html = html.replace(/<p><(h[1-3]|ul|ol|li|table|thead|tbody|tr|th|td|blockquote|pre|div)/g, "<$1");
    html = html.replace(/<\/(h[1-3]|ul|ol|li|table|thead|tbody|tr|th|td|blockquote|pre|div)><\/p>/g, "</$1>");

    return html;
  };

  const escapeHtml = (text: string) => {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  };

  const processInline = (text: string) => {
    let result = text;
    result = result.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    result = result.replace(/`([^`]+)`/g, '<code>$1</code>');
    return result;
  };

  return (
    <div
      className="markdown-content"
      dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
    />
  );
}
