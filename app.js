var I18N = {
  en: {
    tagline: "Turn AI chats & notes into clean, print-ready documents.",
    pill: "Free · No Sign-Up · 100% Local",
    docTitle: "Document Title",
    docSub: "Subtitle / Source",
    theme: "Export Theme",
    themeClean: "Clean White",
    themeAcademic: "Academic Serif",
    themeSlate: "Midnight Slate",
    textSize: "Text Size",
    sizeCompact: "Compact",
    sizeStandard: "Standard",
    sizeLarge: "Large",
    pasteLabel: "Paste Conversation or Notes",
    pasteHint: "Just select all and copy from ChatGPT, Gemini, or Claude and paste here — “You said / ChatGPT said” lines are detected automatically. “User: / Assistant:” also works. Markdown headings, lists, tables, bold and code blocks are kept. You can also drop a .txt / .md file onto the box.",
    loadSample: "Load Sample",
    clear: "Clear",
    printPdf: "Print / Save as PDF",
        exportMd: "Download Markdown",
    exportHtml: "Download HTML (for PDF)",
    copyMd: "Copy Markdown",
    importFile: "Import .txt / .md",
    pdfHint: "For PDF: click Print / Save as PDF above, or open the downloaded HTML file and print it.",
    footer: "Everything is processed locally in your browser. Nothing is uploaded, and nothing is saved when you close this page — download your document before leaving.",
    roleUser: "User",
    roleAssistant: "Assistant",
    roleNote: "Note",
    empty: "Paste a conversation on the left and the clean document will appear here.",
    untitled: "Untitled Document",
    stats: function (m, w, c) { return m + " message" + (m === 1 ? "" : "s") + " · " + w + " words · " + c + " characters"; },
    mdDone: "Markdown downloaded.",
    htmlDone: "HTML file downloaded — open it and Print → Save as PDF.",
    copied: "Markdown copied to clipboard.",
    copyFailed: "Copy failed — use Download Markdown instead.",
    cleared: "Cleared.",
    sampleLoaded: "Sample loaded.",
    imported: "File imported.",
    nothing: "Nothing to export yet — paste some text first."
  },
  zh: {
    tagline: "把 AI 对话和笔记变成干净、可打印的文档。",
    pill: "免费 · 无需注册 · 100% 本地处理",
    docTitle: "文档标题",
    docSub: "副标题 / 来源",
    theme: "导出主题",
    themeClean: "清爽白",
    themeAcademic: "学术衬线",
    themeSlate: "深夜蓝灰",
    textSize: "字号",
    sizeCompact: "紧凑",
    sizeStandard: "标准",
    sizeLarge: "大号",
    pasteLabel: "粘贴对话或笔记",
    pasteHint: "在 ChatGPT、Gemini 或 Claude 网页端全选复制，粘贴到这里即可——「你说 / ChatGPT 说」会自动分角色。「用户：/ 助手：」也行。Markdown 标题、列表、表格、加粗和代码块都会保留。也可以把 .txt / .md 文件拖到输入框里。",
    loadSample: "载入示例",
    clear: "清空",
    printPdf: "直接打印 / 存为 PDF",
        exportMd: "下载 Markdown",
    exportHtml: "下载 HTML（转 PDF）",
    copyMd: "复制 Markdown",
    importFile: "导入 .txt / .md",
    pdfHint: "要 PDF：点上面的「直接打印 / 存为 PDF」，或打开下载的 HTML 文件再打印。",
    footer: "所有内容都在你的浏览器本地处理，不上传任何数据；关闭页面后不保存，离开前记得先下载文档。",
    roleUser: "用户",
    roleAssistant: "助手",
    roleNote: "笔记",
    empty: "在左侧粘贴对话，排版好的文档会显示在这里。",
    untitled: "未命名文档",
    stats: function (m, w, c) { return m + " 条消息 · " + w + " 词 · " + c + " 字符"; },
    mdDone: "Markdown 已下载。",
    htmlDone: "HTML 文件已下载——打开后打印 → 另存为 PDF。",
    copied: "Markdown 已复制到剪贴板。",
    copyFailed: "复制失败，请改用下载 Markdown。",
    cleared: "已清空。",
    sampleLoaded: "示例已载入。",
    imported: "文件已导入。",
    nothing: "还没有可导出的内容，请先粘贴文本。"
  }
};

var PASTE_HINTS = {
  en: {
    home: "Just select all and copy from ChatGPT, Gemini, or Claude and paste here — “You said / ChatGPT said”, “You said / Claude said”, and “You said / Gemini said” lines are detected automatically. “User: / Assistant:” also works. Markdown headings, lists, tables, bold and code blocks are kept. You can also drop a .txt / .md file onto the box.",
    chatgpt: "Just select all and copy from ChatGPT and paste here — “You said / ChatGPT said” lines are detected automatically. “User: / Assistant:” also works. Markdown headings, lists, tables, bold and code blocks are kept. You can also drop a .txt / .md file onto the box.",
    claude: "Just select all and copy from Claude and paste here — “You said / Claude said” lines are detected automatically. “User: / Assistant:” also works. Markdown headings, lists, tables, bold and code blocks are kept. You can also drop a .txt / .md file onto the box.",
    gemini: "Just select all and copy from Gemini and paste here — “You said / Gemini said” lines are detected automatically. “User: / Assistant:” also works. Markdown headings, lists, tables, bold and code blocks are kept. You can also drop a .txt / .md file onto the box."
  },
  zh: {
    home: "在 ChatGPT、Gemini 或 Claude 网页端全选复制，粘贴到这里即可——「你说 / ChatGPT 说」「你说 / Claude 说」「你说 / Gemini 说」会自动分角色。「用户：/ 助手：」也行。Markdown 标题、列表、表格、加粗和代码块都会保留。也可以把 .txt / .md 文件拖到输入框里。",
    chatgpt: "在 ChatGPT 网页端全选复制，粘贴到这里即可——「你说 / ChatGPT 说」会自动分角色。「用户：/ 助手：」也行。Markdown 标题、列表、表格、加粗和代码块都会保留。也可以把 .txt / .md 文件拖到输入框里。",
    claude: "在 Claude 网页端全选复制，粘贴到这里即可——「你说 / Claude 说」会自动分角色。「用户：/ 助手：」也行。Markdown 标题、列表、表格、加粗和代码块都会保留。也可以把 .txt / .md 文件拖到输入框里。",
    gemini: "在 Gemini 网页端全选复制，粘贴到这里即可——「你说 / Gemini 说」会自动分角色。「用户：/ 助手：」也行。Markdown 标题、列表、表格、加粗和代码块都会保留。也可以把 .txt / .md 文件拖到输入框里。"
  }
};

var SAMPLE = [
  "User: How do I make my study notes easier to review before an exam?",
  "",
  "Assistant: Turn each topic into a one-page brief. A simple structure works well:",
  "",
  "## One-page brief",
  "- **Core idea** in one sentence",
  "- 3 key facts or formulas",
  "- 1 worked example",
  "- Common mistakes to avoid",
  "",
  "Review the briefs in short sessions — `25 minutes` of focused recall beats re-reading everything.",
  "",
  "User: Can you show a tiny example?",
  "",
  "Assistant: Sure. For photosynthesis:",
  "",
  "```text",
  "6CO2 + 6H2O + light -> C6H12O6 + 6O2",
  "```",
  "",
  "> Plants convert light energy into chemical energy stored in glucose.",
  "",
  "That single line plus the equation is enough to trigger the rest of what you know."
].join("\n");


var PRESET = (document.body && document.body.getAttribute("data-preset")) || "home";
var SAMPLES = {
  home: SAMPLE,
  chatgpt: [
    "You said",
    "Summarize the water cycle for a school poster, with a small table.",
    "",
    "ChatGPT said",
    "Here is a poster-ready summary:",
    "",
    "| Stage | What happens |",
    "| --- | --- |",
    "| Evaporation | Water rises as vapor |",
    "| Condensation | Vapor cools into clouds |",
    "| Precipitation | Rain or snow falls |",
    "",
    "Copy",
    "You said",
    "Thanks — now make it one sentence.",
    "",
    "ChatGPT said",
    "Water evaporates, condenses into clouds, falls as precipitation, and collects again."
  ].join("\n"),
  claude: [
    "You said",
    "Draft a polite follow-up email after a job interview.",
    "",
    "Claude said",
    "Here is a concise draft:",
    "",
    "> Thank you for your time today. I enjoyed learning about the role and the team, and I would be glad to provide anything else that would help.",
    "",
    "Copy",
    "You said",
    "Make it warmer, but keep it short.",
    "",
    "Claude said",
    "Thank you so much for a great conversation today — I left even more excited about the role, and I am happy to share anything else you need."
  ].join("\n"),
  gemini: [
    "You said",
    "Turn these travel notes into a Markdown checklist.",
    "",
    "Gemini said",
    "## Kyoto two-day checklist",
    "",
    "- **Day 1**: Fushimi Inari, Kiyomizu-dera",
    "- **Day 2**: Arashiyama bamboo grove, Togetsukyo Bridge",
    "",
    "| Item | Budget |",
    "| --- | --- |",
    "| Transport | 2000 yen |",
    "| Tickets | 1500 yen |",
    "",
    "Copy",
    "You said",
    "Add one reminder.",
    "",
    "Gemini said",
    "Book popular sights early and save confirmations as notes."
  ].join("\n")
};
function presetSample() { return SAMPLES[PRESET] || SAMPLE; }

var lang = "en";
var els = {};
["docTitle", "docSub", "themeSelect", "sizeSelect", "chatInput", "previewCard",
 "previewTitle", "previewSub", "previewBody", "stats", "status", "fileInput",
 "langEn", "langZh"].forEach(function (id) { els[id] = document.getElementById(id); });

function t(key) { return I18N[lang][key]; }

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

var USER_WORDS = ["user", "you", "human", "me", "用户", "你", "我", "提问者"];
var ASSISTANT_WORDS = ["assistant", "chatgpt", "claude", "gemini", "ai", "model", "bot", "助手", "人工智能", "回答者"];
var ROLE_RE = /^\s*(?:#{1,6}\s*)?(?:\*\*)?([A-Za-z\u4e00-\u9fa5 ]{1,16}?)(?:\*\*)?\s*[:：]\s?(.*)$/;
var ROLE_ONLY_RE = /^\s*(?:#{1,6}\s*)?(?:\*\*)?([A-Za-z\u4e00-\u9fa5 ]{1,16}?)(?:\*\*)?\s*[:：]?\s*$/;

function roleOf(word) {
  var w = word.trim().toLowerCase();
  if (USER_WORDS.indexOf(w) !== -1) return "user";
  if (ASSISTANT_WORDS.indexOf(w) !== -1) return "assistant";
  if (w === "system" || w === "系统") return "note";
  return null;
}


var NOISE_LINES = ["copy", "copy code", "edit", "show drafts", "复制", "复制代码", "编辑"];
var SAID_RE = /^\s*(?:\*\*)?(you|chatgpt|gemini|claude|你|我)\s*(?:said|说)(?:\*\*)?\s*[:：]?\s*$/i;
function saidRole(line) {
  var m = line.match(SAID_RE);
  if (!m) return null;
  var w = m[1].toLowerCase();
  return (w === "you" || w === "你" || w === "我") ? "user" : "assistant";
}
function isNoise(line) {
  return NOISE_LINES.indexOf(line.trim().toLowerCase().replace(/[:：]$/, "")) !== -1;
}

function parseChat(text) {
  var lines = text.replace(/\r\n?/g, "\n").split("\n");
  var messages = [];
  var current = null;
  var sawRole = false;
  lines.forEach(function (line) {
    if (isNoise(line)) return;
    var said = saidRole(line);
    if (said) {
      sawRole = true;
      current = { role: said, lines: [] };
      messages.push(current);
      return;
    }
    var m = line.match(ROLE_RE);
    var role = m ? roleOf(m[1]) : null;
    if (!role) {
      var m2 = line.match(ROLE_ONLY_RE);
      var r2 = m2 ? roleOf(m2[1]) : null;
      if (r2 && /[:：#*]/.test(line)) { role = r2; m = [line, m2[1], ""]; }
    }
    if (role) {
      sawRole = true;
      current = { role: role, lines: m[2] ? [m[2]] : [] };
      messages.push(current);
    } else {
      if (!current) {
        current = { role: "note", lines: [] };
        messages.push(current);
      }
      current.lines.push(line);
    }
  });
  messages = messages
    .map(function (msg) { return { role: msg.role, text: msg.lines.join("\n").trim() }; })
    .filter(function (msg) { return msg.text.length > 0; });
  if (!sawRole && messages.length) {
    return [{ role: "note", text: text.trim() }];
  }
  return messages;
}

function inlineMd(s) {
  var codes = [];
  s = escapeHtml(s).replace(/`([^`]+)`/g, function (_, code) {
    codes.push(code);
    return "\u0001" + (codes.length - 1) + "\u0002";
  });
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  s = s.replace(/\u0001(\d+)\u0002/g, function (_, i) {
    return "<code>" + codes[Number(i)] + "</code>";
  });
  return s;
}

function mdToHtml(text) {
  var lines = text.split("\n");
  var html = "";
  var i = 0;
  while (i < lines.length) {
    var line = lines[i];
    if (/^\s*```/.test(line)) {
      var buf = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) { buf.push(lines[i]); i++; }
      i++;
      html += "<pre><code>" + escapeHtml(buf.join("\n")) + "</code></pre>";
      continue;
    }
    if (!line.trim()) { i++; continue; }
    var h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      var level = Math.min(h[1].length + 2, 5);
      html += "<h" + level + ">" + inlineMd(h[2].trim()) + "</h" + level + ">";
      i++;
      continue;
    }
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { html += "<hr />"; i++; continue; }
    if (/^\s*[-*+]\s+/.test(line)) {
      html += "<ul>";
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        html += "<li>" + inlineMd(lines[i].replace(/^\s*[-*+]\s+/, "")) + "</li>";
        i++;
      }
      html += "</ul>";
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      html += "<ol>";
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        html += "<li>" + inlineMd(lines[i].replace(/^\s*\d+[.)]\s+/, "")) + "</li>";
        i++;
      }
      html += "</ol>";
      continue;
    }
    if (/^\s*>\s?/.test(line)) {
      var q = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        q.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      html += "<blockquote>" + mdToHtml(q.join("\n")) + "</blockquote>";
      continue;
    }

    if (line.indexOf("|") !== -1 && i + 1 < lines.length &&
        /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1]) && lines[i + 1].indexOf("-") !== -1) {
      var splitRow = function (row) {
        return row.trim().replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); });
      };
      var head = splitRow(line);
      var aligns = splitRow(lines[i + 1]).map(function (c) {
        if (/^:-+:$/.test(c)) return "center";
        if (/^-+:$/.test(c)) return "right";
        return "left";
      });
      i += 2;
      var rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].indexOf("|") !== -1) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      html += "<table><thead><tr>" + head.map(function (c, idx) {
        return '<th style="text-align:' + (aligns[idx] || "left") + '">' + inlineMd(c) + "</th>";
      }).join("") + "</tr></thead><tbody>" + rows.map(function (row) {
        return "<tr>" + head.map(function (_, idx) {
          return '<td style="text-align:' + (aligns[idx] || "left") + '">' + inlineMd(row[idx] || "") + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table>";
      continue;
    }
    var para = [line.trim()];
    i++;
    while (i < lines.length && lines[i].trim() &&
           !/^(#{1,6}\s|\s*```|\s*[-*+]\s|\s*\d+[.)]\s|\s*>)/.test(lines[i]) &&
           !(lines[i].indexOf("|") !== -1 && i + 1 < lines.length &&
             /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1]) && lines[i + 1].indexOf("-") !== -1)) {
      para.push(lines[i].trim());
      i++;
    }
    html += "<p>" + para.map(inlineMd).join("<br />") + "</p>";
  }
  return html;
}

function roleLabel(role) {
  if (role === "user") return t("roleUser");
  if (role === "assistant") return t("roleAssistant");
  return t("roleNote");
}

function currentMessages() { return parseChat(els.chatInput.value); }

function render() {
  var title = els.docTitle.value.trim() || t("untitled");
  els.previewTitle.textContent = title;
  els.previewSub.textContent = els.docSub.value.trim();
  els.previewSub.style.display = els.docSub.value.trim() ? "" : "none";
  els.previewCard.className = "preview-card theme-" + els.themeSelect.value +
    " size-" + els.sizeSelect.value;

  var messages = currentMessages();
  if (!messages.length) {
    els.previewBody.innerHTML = '<p class="empty-note">' + escapeHtml(t("empty")) + "</p>";
  } else {
    els.previewBody.innerHTML = messages.map(function (msg) {
      return '<div class="msg ' + msg.role + '">' +
        '<div class="msg-role">' + escapeHtml(roleLabel(msg.role)) + "</div>" +
        '<div class="msg-body">' + mdToHtml(msg.text) + "</div></div>";
    }).join("");
  }

  var raw = els.chatInput.value;
  var words = (raw.match(/[\u4e00-\u9fa5]|[A-Za-z0-9']+/g) || []).length;
  els.stats.textContent = t("stats")(messages.length, words, raw.length);
}

function setStatus(msg) { els.status.textContent = msg; }

function buildMarkdown() {
  var title = els.docTitle.value.trim() || t("untitled");
  var sub = els.docSub.value.trim();
  var parts = ["# " + title];
  if (sub) parts.push("*" + sub + "*");
  currentMessages().forEach(function (msg) {
    parts.push("## " + roleLabel(msg.role) + "\n\n" + msg.text);
  });
  parts.push("---\n\n*Exported with ChatDoc Studio · chtdocstudio.xyz*");
  return parts.join("\n\n") + "\n";
}

var THEME_CSS = {
  notion: "body{background:#fff;color:#1f2937}.msg.user{background:#f3f4f6}.msg.assistant{border:1px solid #e5e7eb}.msg.note{border:1px dashed #d1d5db}",
  academic: "body{background:#faf8f3;color:#1c1917;font-family:Georgia,'Times New Roman','Songti SC',serif}.msg.user{background:#f0ece1;border-left:3px solid #57534e}.msg.assistant{border-bottom:1px solid #d6d3d1;border-radius:0}.msg.note{border-bottom:1px dashed #d6d3d1;border-radius:0}",
  slate: "body{background:#0f172a;color:#e2e8f0}.msg.user{background:#1e293b;border:1px solid #334155}.msg.assistant{border:1px solid #1e293b}.msg.note{border:1px dashed #334155}"
};

function buildPrintHtml() {
  var title = els.docTitle.value.trim() || t("untitled");
  var sub = els.docSub.value.trim();
  var size = { compact: "14px", standard: "16px", large: "18px" }[els.sizeSelect.value];
  var body = currentMessages().map(function (msg) {
    return '<div class="msg ' + msg.role + '"><div class="msg-role">' +
      escapeHtml(roleLabel(msg.role)) + '</div><div class="msg-body">' +
      mdToHtml(msg.text) + "</div></div>";
  }).join("\n");
  return "<!DOCTYPE html>\n<html lang=\"" + (lang === "zh" ? "zh-CN" : "en") + "\">\n<head>\n" +
    '<meta charset="UTF-8" />\n<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
    "<title>" + escapeHtml(title) + "</title>\n<style>\n" +
    "body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'PingFang SC','Microsoft YaHei',sans-serif;max-width:800px;margin:36px auto;padding:0 22px;line-height:1.6;font-size:" + size + "}\n" +
    ".doc-header{border-bottom:2px solid currentColor;padding-bottom:12px;margin-bottom:20px}.doc-header h1{margin:0;font-size:1.6rem}.doc-header p{margin:4px 0 0;opacity:.75;font-size:.9rem}\n" +
    ".msg{margin-bottom:16px;padding:12px 14px;border-radius:10px;break-inside:avoid}.msg-role{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;opacity:.7}\n" +
    ".msg-body p{margin:0 0 8px}.msg-body ul,.msg-body ol{margin:0 0 8px;padding-left:1.4em}.msg-body blockquote{margin:0 0 8px;padding-left:12px;border-left:3px solid currentColor;opacity:.85}\n" +
    ".msg-body pre{background:rgba(127,127,127,.14);padding:10px 12px;border-radius:8px;overflow-x:auto;font-size:.85em}.msg-body code{font-family:ui-monospace,Menlo,Consolas,monospace;background:rgba(127,127,127,.14);padding:1px 4px;border-radius:4px}.msg-body pre code{background:transparent;padding:0}\n" +
    ".msg-body a{color:inherit}.msg-body pre,.msg-body code{white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;overflow-x:visible}.msg-body table{border-collapse:collapse;margin:0 0 10px;width:100%}.msg-body th,.msg-body td{border:1px solid rgba(127,127,127,.45);padding:6px 9px;text-align:left;vertical-align:top}.msg-body th{background:rgba(127,127,127,.12)}.doc-source{margin-top:18px;padding-top:10px;border-top:1px solid rgba(127,127,127,.35);font-size:.78rem;opacity:.65}\n" + THEME_CSS[els.themeSelect.value] + "\n" +
    "@page{margin:18mm}@media print{body{margin:0;max-width:none;print-color-adjust:exact;-webkit-print-color-adjust:exact}}\n</style>\n</head>\n<body>\n" +
    '<div class="doc-header"><h1>' + escapeHtml(title) + "</h1>" +
    (sub ? "<p>" + escapeHtml(sub) + "</p>" : "") + "</div>\n" + body + "\n" +
    '<div class="doc-source">Exported with ChatDoc Studio · chtdocstudio.xyz</div>\n</body>\n</html>\n';
}

function safeFileName() {
  var name = (els.docTitle.value.trim() || "chatdoc")
    .replace(/[\\/:*?"<>|]/g, "_").replace(/\s+/g, "-").slice(0, 60);
  return name || "chatdoc";
}

function download(filename, content, type) {
  var blob = new Blob([content], { type: type });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

function guardExport() {
  if (!currentMessages().length) { setStatus(t("nothing")); return false; }
  return true;
}

document.getElementById("printBtn").addEventListener("click", function () {
  if (!guardExport()) return;
  window.print();
});
document.getElementById("exportMdBtn").addEventListener("click", function () {
  if (!guardExport()) return;
  download(safeFileName() + ".md", buildMarkdown(), "text/markdown;charset=utf-8");
  setStatus(t("mdDone"));
});
document.getElementById("exportHtmlBtn").addEventListener("click", function () {
  if (!guardExport()) return;
  download(safeFileName() + ".html", buildPrintHtml(), "text/html;charset=utf-8");
  setStatus(t("htmlDone"));
});
document.getElementById("copyMdBtn").addEventListener("click", function () {
  if (!guardExport()) return;
  var md = buildMarkdown();
  function fallback() {
    var ta = document.createElement("textarea");
    ta.value = md;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    setStatus(ok ? t("copied") : t("copyFailed"));
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(md).then(
      function () { setStatus(t("copied")); }, fallback);
  } else {
    fallback();
  }
});
document.getElementById("sampleBtn").addEventListener("click", function () {
  els.chatInput.value = presetSample();
  render();
  setStatus(t("sampleLoaded"));
});
document.getElementById("clearBtn").addEventListener("click", function () {
  els.chatInput.value = "";
  render();
  setStatus(t("cleared"));
  els.chatInput.focus();
});
document.getElementById("importBtn").addEventListener("click", function () {
  els.fileInput.click();
});
els.fileInput.addEventListener("change", function () {
  var file = els.fileInput.files && els.fileInput.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function () {
    els.chatInput.value = String(reader.result || "");
    render();
    setStatus(t("imported"));
  };
  reader.readAsText(file);
  els.fileInput.value = "";
});
["dragenter", "dragover"].forEach(function (ev) {
  els.chatInput.addEventListener(ev, function (e) {
    e.preventDefault();
    els.chatInput.classList.add("dragover");
  });
});
["dragleave", "drop"].forEach(function (ev) {
  els.chatInput.addEventListener(ev, function (e) {
    e.preventDefault();
    els.chatInput.classList.remove("dragover");
  });
});
els.chatInput.addEventListener("drop", function (e) {
  var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function () {
    els.chatInput.value = String(reader.result || "");
    render();
    setStatus(t("imported"));
  };
  reader.readAsText(file);
});

["docTitle", "docSub", "chatInput"].forEach(function (id) {
  els[id].addEventListener("input", render);
});
els.themeSelect.addEventListener("change", render);
els.sizeSelect.addEventListener("change", render);

function setLang(next) {
  lang = next;
  document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  els.langEn.classList.toggle("active", next === "en");
  els.langZh.classList.toggle("active", next === "zh");
  document.querySelectorAll("[data-i18n]").forEach(function (node) {
    node.textContent = t(node.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-faq-lang]").forEach(function (node) {
    node.style.display = node.getAttribute("data-faq-lang") === next ? "" : "none";
  });
  document.querySelectorAll("[data-title-en]").forEach(function (node) {
    node.textContent = next === "zh" ? node.getAttribute("data-title-zh") : node.getAttribute("data-title-en");
  });
  var hintNode = document.querySelector('[data-i18n="pasteHint"]');
  if (hintNode && PASTE_HINTS[next][PRESET]) hintNode.textContent = PASTE_HINTS[next][PRESET];
  setStatus("");
  render();
}
els.langEn.addEventListener("click", function () { setLang("en"); });
els.langZh.addEventListener("click", function () { setLang("zh"); });

els.chatInput.value = presetSample();
render();
