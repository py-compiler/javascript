/**
 * Online JavaScript IDE & Interpreter Engine
 * Light Theme Edition with Full Stealth Snippets (!1..!9, !!10..!!24) & Human Typing Engine
 */

document.addEventListener('DOMContentLoaded', () => {

  let INITIAL_JS_CODE = `// Welcome to Online JavaScript IDE!
// Write your JavaScript code here and click "Run Code" (or Ctrl+Enter).

function greetUser() {
  const name = prompt("Enter your name:", "Developer");
  console.log(\`Hello, \${name}! Welcome to JS IDE.\`);
}

greetUser();

console.log("\nCounting numbers:");
for (let i = 1; i <= 3; i++) {
  console.log(\`  Number: \${i}\`);
}
`;

  // Parse shareable code parameter if present
  const urlParams = new URLSearchParams(window.location.search);
  const codeParam = urlParams.get('code');
  if (codeParam) {
    try {
      const decodedCode = atob(codeParam);
      if (decodedCode) INITIAL_JS_CODE = decodedCode;
    } catch (e) {
      console.error("Failed to decode shared code parameter.", e);
    }
  }

  // 24 JavaScript Snippets (!1..!9 and !!10..!!24)
  const DEFAULT_SNIPPETS = {
    "!1": {
      "label": "JS Snippet 1",
      "text": "// Random number sum & condition check\nconst n = Math.floor(Math.random() * 900) + 100;\nconst digits = String(n).split('').map(Number);\nconst sum = digits.reduce((a, b) => a + b, 0);\nconsole.log(n, sum % 5 === 0);"
    },
    "!2": {
      "label": "JS Snippet 2",
      "text": "// Salary tax calculation\nconst n = Number(prompt(\"Enter salary:\"));\nlet h;\nif (n <= 6000) {\n  h = 0.1;\n} else if (n <= 10000) {\n  h = 0.15;\n} else if (n <= 15000) {\n  h = 0.17;\n} else {\n  h = 0.2;\n}\nconst z = n * h;\nconsole.log(`Tax: ${z}`);\nconsole.log(`Net salary: ${n - z}`);"
    },
    "!3": {
      "label": "JS Snippet 3",
      "text": "// Purchase discount calculation\nconst n = Number(prompt(\"Enter total sum:\"));\nlet h;\nif (n <= 5000) {\n  h = 0.05;\n} else if (n <= 15000) {\n  h = 0.12;\n} else if (n <= 25000) {\n  h = 0.2;\n} else {\n  h = 0.3;\n}\nconst z = n * h;\nconsole.log(`Discount: ${z}`);\nconsole.log(`Final total: ${n - z}`);"
    },
    "!4": {
      "label": "JS Snippet 4",
      "text": "// Array filtering & product\nconst n = Number(prompt(\"Enter array size:\"));\nconst a = Array.from({ length: n }, () => Math.floor(Math.random() * 25) + 1);\nconst even = a.filter(x => x % 2 === 0);\nconst s = even.reduce((acc, x) => acc + x, 0);\nlet p = 1;\nfor (const x of even) {\n  p *= x;\n}\nconsole.log(a, s, p);"
    },
    "!5": {
      "label": "JS Snippet 5",
      "text": "// Time of day greeting\nconst n = Number(prompt(\"Enter hour (0-23):\"));\nif (n < 0 || n > 23) {\n  console.log(\"Error\");\n} else if (n >= 4 && n < 10) {\n  console.log(\"Good morning!\");\n} else if (n >= 10 && n < 16) {\n  console.log(\"Good day!\");\n} else if (n >= 16 && n < 21) {\n  console.log(\"Good evening!\");\n} else {\n  console.log(\"Good night!\");\n}"
    },
    "!6": {
      "label": "JS Snippet 6",
      "text": "// Digits range check\nconst n = Math.floor(Math.random() * 900) + 100;\nconst s = String(n).split('').reduce((acc, d) => acc + Number(d), 0);\nconsole.log(n, s >= 10 && s <= 99);"
    },
    "!7": {
      "label": "JS Snippet 7",
      "text": "// Student grades & scholarship calculator\nconst a = Number(prompt(\"Math:\"));\nconst b = Number(prompt(\"Russian:\"));\nconst c = Number(prompt(\"CS:\"));\nconst d = Number(prompt(\"Physics:\"));\nconst res1 = a + b + c + d;\nconst avg = res1 / 4;\nif (Math.min(a, b, c, d) >= 3) {\n  if (avg >= 4.5) {\n    console.log(5000);\n  } else if (avg >= 4) {\n    console.log(2500);\n  } else {\n    console.log(0);\n  }\n} else {\n  console.log(0);\n}"
    },
    "!8": {
      "label": "JS Snippet 8",
      "text": "// Array positive numbers average\nconst n = Number(prompt(\"Enter array size:\"));\nconst a = Array.from({ length: n }, () => Math.floor(Math.random() * 201) - 100);\nconst pos = a.filter(x => x > 0);\nconst avg = pos.length > 0 ? pos.reduce((acc, x) => acc + x, 0) / pos.length : 0;\nconsole.log(a, pos.length, avg);"
    },
    "!9": {
      "label": "JS Snippet 9",
      "text": "// Array max negative number\nconst n = Number(prompt(\"Enter array size:\"));\nconst a = Array.from({ length: n }, () => Math.floor(Math.random() * 101) - 50);\nconst neg = a.filter(x => x < 0);\nconsole.log(a, neg.length > 0 ? Math.max(...neg) : \"none\");"
    },
    "!!10": {
      "label": "JS Snippet 10",
      "text": "// 2D Matrix main diagonal sum\nconst n = Number(prompt(\"Enter matrix size N:\"));\nconst matrix = [];\nfor (let i = 0; i < n; i++) {\n  const row = prompt(`Enter row ${i + 1} (${n} numbers space-separated):`).split(' ').map(Number);\n  matrix.push(row);\n}\nlet diagSum = 0;\nfor (let i = 0; i < n; i++) {\n  diagSum += matrix[i][i];\n}\nconsole.log(\"Diagonal sum:\", diagSum);"
    },
    "!!11": {
      "label": "JS Snippet 11",
      "text": "// Swap min and max in array\nconst n = Number(prompt(\"Enter size:\"));\nconst a = Array.from({ length: n }, () => Math.floor(Math.random() * 51));\nlet iMax = a.indexOf(Math.max(...a));\nlet iMin = a.indexOf(Math.min(...a));\nconst temp = a[iMax];\na[iMax] = a[iMin];\na[iMin] = temp;\nconsole.log(\"Swapped array:\", a);"
    },
    "!!12": {
      "label": "JS Snippet 12",
      "text": "// Basic Calculator\nconst a = parseFloat(prompt(\"First number:\"));\nconst op = prompt(\"Operator (+, -, *, /):\");\nconst b = parseFloat(prompt(\"Second number:\"));\nif (op === \"+\") {\n  console.log(a + b);\n} else if (op === \"-\") {\n  console.log(a - b);\n} else if (op === \"*\") {\n  console.log(a * b);\n} else if (op === \"/\") {\n  console.log(a / b);\n} else {\n  console.log(\"Invalid operator!\");\n}"
    },
    "!!13": {
      "label": "JS Snippet 13",
      "text": "// Array divisibility check\nconst n = Number(prompt(\"Enter array size:\"));\nconst a = Array.from({ length: n }, () => Math.floor(Math.random() * 100) + 1);\nconst p = a.filter(x => x % 7 === 0 && x % 5 !== 0 && x % 3 !== 0);\nconsole.log(a, p.length);"
    },
    "!!14": {
      "label": "JS Snippet 14",
      "text": "// Advanced Math Calculator\nconst a = parseFloat(prompt(\"First number:\"));\nconst op = prompt(\"Operator (**, %, /):\");\nconst b = parseFloat(prompt(\"Second number:\"));\nif (op === \"**\") {\n  console.log(Math.pow(a, b));\n} else if (op === \"%\") {\n  console.log(a % b);\n} else if (op === \"/\") {\n  console.log(a / b);\n} else {\n  console.log(\"Invalid operator!\");\n}"
    },
    "!!15": {
      "label": "JS Snippet 15",
      "text": "// Set matrix main diagonal to 7\nconst n = Number(prompt(\"Enter size:\"));\nconst a = Array.from({ length: n }, () => Array(n).fill(0));\nfor (let i = 0; i < n; i++) {\n  a[i][i] = 7;\n}\nconsole.log(a);"
    },
    "!!16": {
      "label": "JS Snippet 16",
      "text": "// String Slicing & Operations\nconst s = \"programming\";\nconsole.log(s[2]);\nconsole.log(s[s.length - 2]);\nconsole.log(s.slice(0, 5));\nconsole.log(s.slice(0, -2));\nconsole.log(s.split('').filter((_, i) => i % 2 === 0).join(''));\nconsole.log(s.split('').reverse().join(''));\nconsole.log(s.length);"
    },
    "!!17": {
      "label": "JS Snippet 17",
      "text": "// Array even numbers average\nconst n = Number(prompt(\"Enter size:\"));\nconst a = Array.from({ length: n }, () => Math.floor(Math.random() * 26));\nconst even = a.filter(x => x % 2 === 0);\nconst avg = even.length > 0 ? even.reduce((a, b) => a + b, 0) / even.length : 0;\nconsole.log(a, even.length, avg);"
    },
    "!!18": {
      "label": "JS Snippet 18",
      "text": "// 5 Subjects Scholarship Check\nconst a = Number(prompt(\"Math:\"));\nconst b = Number(prompt(\"History:\"));\nconst c = Number(prompt(\"Russian:\"));\nconst d = Number(prompt(\"CS:\"));\nconst f = Number(prompt(\"Physics:\"));\nconst avg = (a + b + c + d + f) / 5;\nif (Math.min(a, b, c, d, f) >= 3) {\n  if (avg >= 4.5) {\n    console.log(3000);\n  } else if (avg >= 4) {\n    console.log(1500);\n  } else {\n    console.log(0);\n  }\n} else {\n  console.log(0);\n}"
    },
    "!!19": {
      "label": "JS Snippet 19",
      "text": "// Sales discount calculation\nconst n = Number(prompt(\"Enter sales amount:\"));\nlet p;\nif (n <= 8000) {\n  p = 0.07;\n} else if (n <= 16000) {\n  p = 0.14;\n} else if (n <= 26000) {\n  p = 0.2;\n} else {\n  p = 0.27;\n}\nconst z = n * p;\nconsole.log(`Discount: ${z}`);\nconsole.log(`Final amount: ${n - z}`);"
    },
    "!!20": {
      "label": "JS Snippet 20",
      "text": "// Division remainder subtraction loop\nlet a = Number(prompt(\"Enter A:\"));\nconst b = Number(prompt(\"Enter B:\"));\nwhile (a >= b) {\n  a -= b;\n}\nconsole.log(\"Remainder:\", a);"
    },
    "!!21": {
      "label": "JS Snippet 21",
      "text": "// Salary tax calculation 2\nconst n = Number(prompt(\"Enter salary:\"));\nlet p;\nif (n <= 8000) {\n  p = 0.12;\n} else if (n <= 15000) {\n  p = 0.15;\n} else if (n <= 20000) {\n  p = 0.18;\n} else {\n  p = 0.2;\n}\nconst z = n * p;\nconsole.log(`Salary: ${n}`);\nconsole.log(`Tax: ${z}`);\nconsole.log(`Net salary: ${n - z}`);"
    },
    "!!22": {
      "label": "JS Snippet 22",
      "text": "// Array odd numbers product\nconst n = Number(prompt(\"Enter size:\"));\nconst a = Array.from({ length: n }, () => Math.floor(Math.random() * 61) + 25);\nconst odd = a.filter(x => x % 2 !== 0);\nconst sum = odd.reduce((acc, x) => acc + x, 0);\nlet p = 1;\nfor (const x of odd) {\n  p *= x;\n}\nconsole.log(a, sum, p);"
    },
    "!!23": {
      "label": "JS Snippet 23",
      "text": "// Polygon sides classifier\nconst n = Number(prompt(\"Enter number of sides:\"));\nif (n < 3) {\n  console.log(\"Error\");\n} else if (n === 3) {\n  console.log(\"Triangle\");\n} else if (n === 4) {\n  console.log(\"Quadrilateral\");\n} else if (n === 5) {\n  console.log(\"Pentagon\");\n} else if (n === 6) {\n  console.log(\"Hexagon\");\n} else if (n === 7) {\n  console.log(\"Heptagon\");\n} else if (n === 8) {\n  console.log(\"Octagon\");\n} else {\n  console.log(\"Polygon\");\n}"
    },
    "!!24": {
      "label": "JS Snippet 24",
      "text": "// Season classifier\nconst m = Number(prompt(\"Enter month number (1-12):\"));\nif ([12, 1, 2].includes(m)) {\n  console.log(\"Winter\");\n} else if ([3, 4, 5].includes(m)) {\n  console.log(\"Spring\");\n} else if ([6, 7, 8].includes(m)) {\n  console.log(\"Summer\");\n} else if ([9, 10, 11].includes(m)) {\n  console.log(\"Autumn\");\n} else {\n  console.log(\"Error\");\n}"
    }
  };

  // State
  let snippets = loadSnippets();
  let tabs = [
    { id: 'main-js', title: 'main.js', content: INITIAL_JS_CODE, active: true }
  ];
  let activeTabId = 'main-js';

  // History Stack for Undo/Redo
  let historyStack = [];
  let historyIndex = -1;

  // DOM Elements
  const textarea = document.getElementById('editor-textarea');
  const gutter = document.getElementById('editor-gutter');
  const footerPos = document.getElementById('footer-pos');
  const editorTabs = document.getElementById('editor-tabs');

  const terminalScreen = document.getElementById('terminal-screen');
  const promptRow = document.getElementById('prompt-row');
  const runBtn = document.getElementById('run-btn');

  const btnClearOut = document.getElementById('btn-clear-out');
  const btnCopyOut = document.getElementById('btn-copy-out');
  const btnDownloadOut = document.getElementById('btn-download-out');

  function loadSnippets() {
    const saved = localStorage.getItem('online_js_snippets');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return Object.assign({}, DEFAULT_SNIPPETS, parsed);
      } catch (e) {}
    }
    return Object.assign({}, DEFAULT_SNIPPETS);
  }

  function getActiveTab() {
    return tabs.find(t => t.id === activeTabId);
  }

  function initEditor() {
    const tab = getActiveTab();
    if (tab) {
      textarea.value = tab.content;
      updateEditorDisplay();
    }
    renderTabs();
    saveHistoryState();
  }

  function updateEditorDisplay() {
    const text = textarea.value;
    const tab = getActiveTab();
    if (tab) tab.content = text;

    // Line Numbers Gutter
    const lines = text.split('\n');
    const { line: curLine } = getCaretPosition();

    let gutterHTML = '';
    for (let i = 1; i <= lines.length; i++) {
      const isActive = i === curLine ? ' active' : '';
      gutterHTML += `<div class="gutter-line${isActive}">${i}</div>`;
    }
    gutter.innerHTML = gutterHTML;

    updateCaretStatus();
  }

  function getCaretPosition() {
    const pos = textarea.selectionStart;
    const text = textarea.value;
    const lines = text.substring(0, pos).split('\n');
    return {
      line: lines.length,
      col: lines[lines.length - 1].length + 1
    };
  }

  function updateCaretStatus() {
    const { line, col } = getCaretPosition();
    footerPos.textContent = `Line ${line}, Column ${col}`;
  }

  // ==========================================================================
  // Undo / Redo History Core
  // ==========================================================================
  function saveHistoryState() {
    if (historyIndex >= 0 && historyStack[historyIndex].content === textarea.value && historyStack[historyIndex].tabId === activeTabId) {
      return;
    }
    historyStack = historyStack.slice(0, historyIndex + 1);
    historyStack.push({
      tabId: activeTabId,
      content: textarea.value,
      cursorStart: textarea.selectionStart,
      cursorEnd: textarea.selectionEnd
    });
    historyIndex = historyStack.length - 1;
  }

  document.getElementById('undo-editor')?.addEventListener('click', () => {
    if (historyIndex > 0) {
      historyIndex--;
      const state = historyStack[historyIndex];
      if (activeTabId !== state.tabId) switchTab(state.tabId);
      textarea.value = state.content;
      textarea.selectionStart = state.cursorStart;
      textarea.selectionEnd = state.cursorEnd;
      updateEditorDisplay();
    }
  });

  document.getElementById('redo-editor')?.addEventListener('click', () => {
    if (historyIndex < historyStack.length - 1) {
      historyIndex++;
      const state = historyStack[historyIndex];
      if (activeTabId !== state.tabId) switchTab(state.tabId);
      textarea.value = state.content;
      textarea.selectionStart = state.cursorStart;
      textarea.selectionEnd = state.cursorEnd;
      updateEditorDisplay();
    }
  });

  // ==========================================================================
  // Command Snippet Expansion (!1..!9, !!10..!!24 and ?!1, ?!!10 human mode)
  // ==========================================================================
  let isHumanTypingActive = false;
  let isCapsLockActive = true;
  let activeTypingSessionId = 0;

  function updateCapsLockState(e) {
    if (e && typeof e.getModifierState === 'function') {
      isCapsLockActive = e.getModifierState('CapsLock');
    }
  }

  window.addEventListener('keydown', (e) => {
    updateCapsLockState(e);
    if (e.key === 'CapsLock') {
      isCapsLockActive = !isCapsLockActive;
    }
    if (e.key === 'Escape') {
      isHumanTypingActive = false;
      activeTypingSessionId++;
    }
  }, true);

  window.addEventListener('keyup', updateCapsLockState, true);
  window.addEventListener('mousemove', updateCapsLockState, true);
  window.addEventListener('mousedown', updateCapsLockState, true);
  window.addEventListener('click', updateCapsLockState, true);

  function checkSnippetTrigger() {
    const text = textarea.value;
    const pos = textarea.selectionStart;
    const textBefore = text.substring(0, pos);
    const match = textBefore.match(/(\??)(!!\d+|!\d+)$/);

    if (match) {
      const isSlowHuman = match[1] === '?';
      const triggerKey = match[2];
      if (snippets[triggerKey]) {
        isHumanTypingActive = false;
        activeTypingSessionId++;
        expandSnippet(triggerKey, match.index, pos, isSlowHuman);
      }
    }
  }

  function expandSnippet(triggerKey, matchIndex, endPos, isSlowHuman = false) {
    const snippet = snippets[triggerKey];
    if (!snippet) return;

    if (isSlowHuman) {
      typeSnippetHumanLike(snippet.text, matchIndex, endPos);
    } else {
      isHumanTypingActive = false;
      const fullText = textarea.value;
      const snippetText = snippet.text;

      textarea.value = fullText.substring(0, matchIndex) + snippetText + fullText.substring(endPos);
      
      const newPos = matchIndex + snippetText.length;
      textarea.selectionStart = newPos;
      textarea.selectionEnd = newPos;

      updateEditorDisplay();
      saveHistoryState();
    }
  }

  function findMatchingSnippetPrefixIndex(snippetText, currentEditorText) {
    const limit = Math.min(snippetText.length, currentEditorText.length);
    for (let k = limit; k >= 0; k--) {
      if (snippetText.startsWith(currentEditorText.substring(0, k))) {
        return k;
      }
    }
    return 0;
  }

  async function typeSnippetHumanLike(snippetText, matchIndex, endPos) {
    activeTypingSessionId++;
    const currentSessionId = activeTypingSessionId;
    isHumanTypingActive = true;
    isCapsLockActive = true;

    const fullText = textarea.value;
    const textAfter = fullText.substring(endPos);
    let curText = fullText.substring(0, matchIndex);

    textarea.value = curText + textAfter;
    let currentPos = matchIndex;
    textarea.selectionStart = currentPos;
    textarea.selectionEnd = currentPos;
    updateEditorDisplay();

    const sleep = (ms) => new Promise(res => setTimeout(res, ms));

    const chars = snippetText.split('');
    let isPrevSpace = false;

    for (let i = 0; i < chars.length; i++) {
      if (activeTypingSessionId !== currentSessionId || !isHumanTypingActive) break;

      // CapsLock Control
      if (!isCapsLockActive) {
        while (!isCapsLockActive && isHumanTypingActive && activeTypingSessionId === currentSessionId) {
          await sleep(40);
        }
        if (!isHumanTypingActive || activeTypingSessionId !== currentSessionId) break;

        // Sync index i and currentPos after CapsLock is back ON
        const textFromMatch = textarea.value.substring(matchIndex);
        const matchedLen = findMatchingSnippetPrefixIndex(snippetText, textFromMatch);

        i = matchedLen;
        currentPos = matchIndex + i;
        textarea.selectionStart = currentPos;
        textarea.selectionEnd = currentPos;
        updateEditorDisplay();

        if (i >= chars.length) break;
      }

      // Detection of editor clear / reset during typing
      if (i > 3 && textarea.value.trim() === '') {
        matchIndex = 0;
        currentPos = 0;
        textarea.value = '';
        updateEditorDisplay();
        i = -1;
        await sleep(400);
        continue;
      }

      const ch = chars[i];

      // Hesitation before digits (0-9) or special symbols
      if (/[0-9]/.test(ch)) {
        await sleep(Math.floor(Math.random() * 450) + 350);
      } else if (/[()!?:\$,\[\]{}='"+\-*%\/<>#]/.test(ch)) {
        await sleep(Math.floor(Math.random() * 500) + 400);
      }

      // Simulated Typo Chance (10% chance for alphabetic letters)
      const isAlpha = /[a-zA-Zа-яА-Я]/.test(ch);
      if (isAlpha && Math.random() < 0.10) {
        const wrongChar = String.fromCharCode(ch.charCodeAt(0) + (Math.random() > 0.5 ? 1 : -1));
        textarea.value = textarea.value.substring(0, currentPos) + wrongChar + textarea.value.substring(currentPos);
        currentPos++;
        textarea.selectionStart = currentPos;
        textarea.selectionEnd = currentPos;
        updateEditorDisplay();
        
        await sleep(Math.floor(Math.random() * 300) + 350);

        textarea.value = textarea.value.substring(0, currentPos - 1) + textarea.value.substring(currentPos);
        currentPos--;
        textarea.selectionStart = currentPos;
        textarea.selectionEnd = currentPos;
        updateEditorDisplay();

        await sleep(Math.floor(Math.random() * 250) + 250);
      }

      textarea.value = textarea.value.substring(0, currentPos) + ch + textarea.value.substring(currentPos);
      currentPos++;
      textarea.selectionStart = currentPos;
      textarea.selectionEnd = currentPos;

      updateEditorDisplay();
      textarea.scrollTop = textarea.scrollHeight;

      let delay = Math.floor(Math.random() * 200) + 160;

      if (ch === '\n') {
        delay = Math.floor(Math.random() * 1600) + 1200;
        isPrevSpace = false;
      } else if (ch === ' ') {
        if (isPrevSpace) {
          delay = Math.floor(Math.random() * 80) + 80;
        } else {
          delay = Math.floor(Math.random() * 160) + 180;
          isPrevSpace = true;
        }
      } else {
        isPrevSpace = false;
      }

      await sleep(delay);
    }

    if (activeTypingSessionId === currentSessionId) {
      saveHistoryState();
      isHumanTypingActive = false;
    }
  }

  // Block manual keyboard typing while human script auto-typing is active & CapsLock is ON
  textarea.addEventListener('beforeinput', (e) => {
    if (isHumanTypingActive && isCapsLockActive) {
      e.preventDefault();
    }
  });

  textarea.addEventListener('input', () => {
    if (textarea.value.trim() === '') {
      isHumanTypingActive = false;
    }
    updateEditorDisplay();
    checkSnippetTrigger();
    saveHistoryState();
  });

  textarea.addEventListener('keyup', updateCaretStatus);
  textarea.addEventListener('click', updateCaretStatus);

  textarea.addEventListener('scroll', () => {
    gutter.scrollTop = textarea.scrollTop;
  });

  textarea.addEventListener('keydown', (e) => {
    if (isHumanTypingActive && isCapsLockActive) {
      if (
        e.key.startsWith('F') ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.key === 'CapsLock' ||
        e.key === 'Escape'
      ) {
        return;
      }
      e.preventDefault();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const pos = textarea.selectionStart;
      const text = textarea.value;

      const textBefore = text.substring(0, pos);
      const match = textBefore.match(/(\??)(!!\d+|!\d+)$/);
      if (match && snippets[match[2]]) {
        expandSnippet(match[2], match.index, pos, match[1] === '?');
        return;
      }

      // 2 Spaces Indentation for JS
      textarea.value = text.substring(0, pos) + '  ' + text.substring(textarea.selectionEnd);
      textarea.selectionStart = textarea.selectionEnd = pos + 2;
      updateEditorDisplay();
      saveHistoryState();
    }

    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      runJavaScriptCode();
    }
  });

  // ==========================================================================
  // JavaScript Sandbox Execution Engine & Output Console
  // ==========================================================================
  function clearTerminal() {
    terminalScreen.querySelectorAll('.term-line.stdout, .term-line.stderr, .term-line.info').forEach(el => el.remove());
  }

  function appendToTerminal(text, type = 'stdout') {
    const div = document.createElement('div');
    div.className = `term-line ${type}`;
    div.textContent = text;
    terminalScreen.insertBefore(div, promptRow);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
  }

  function runJavaScriptCode() {
    const code = textarea.value;
    clearTerminal();
    appendToTerminal('$ node main.js', 'info');

    // Intercept console outputs & prompt inputs
    const logs = [];
    const origLog = console.log;
    const origError = console.error;
    const origWarn = console.warn;
    const origInfo = console.info;
    const origPrompt = window.prompt;

    console.log = function(...args) {
      appendToTerminal(args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' '), 'stdout');
      origLog.apply(console, args);
    };

    console.error = function(...args) {
      appendToTerminal(args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' '), 'stderr');
      origError.apply(console, args);
    };

    console.warn = function(...args) {
      appendToTerminal('[Warn] ' + args.map(a => String(a)).join(' '), 'stderr');
      origWarn.apply(console, args);
    };

    console.info = function(...args) {
      appendToTerminal('[Info] ' + args.map(a => String(a)).join(' '), 'info');
      origInfo.apply(console, args);
    };

    window.prompt = function(message, defaultVal) {
      const res = origPrompt.call(window, message, defaultVal);
      appendToTerminal(`${message || 'Input:'} ${res !== null ? res : ''}`, 'info');
      return res;
    };

    const restoreGlobals = () => {
      console.log = origLog;
      console.error = origError;
      console.warn = origWarn;
      console.info = origInfo;
      window.prompt = origPrompt;
    };

    try {
      // Safe sandboxed async function execution
      const asyncRunner = new Function(`return (async () => {
        ${code}
      })();`);

      asyncRunner().then(() => {
        appendToTerminal('\n[Process completed successfully]', 'info');
      }).catch(err => {
        appendToTerminal(`RuntimeError: ${err.message}`, 'stderr');
        if (err.stack) {
          const firstStackLine = err.stack.split('\n')[1] || '';
          appendToTerminal(`  ${firstStackLine.trim()}`, 'stderr');
        }
      }).finally(() => {
        restoreGlobals();
      });
    } catch (syntaxErr) {
      appendToTerminal(`SyntaxError: ${syntaxErr.message}`, 'stderr');
      restoreGlobals();
    }
  }

  // Bind Run Button & Terminal Tools
  runBtn?.addEventListener('click', runJavaScriptCode);

  btnClearOut?.addEventListener('click', clearTerminal);
  btnCopyOut?.addEventListener('click', () => {
    const textLines = Array.from(terminalScreen.querySelectorAll('.term-line')).map(l => l.textContent).join('\n');
    navigator.clipboard.writeText(textLines);
    alert("Console output copied to clipboard!");
  });
  btnDownloadOut?.addEventListener('click', () => {
    const textLines = Array.from(terminalScreen.querySelectorAll('.term-line')).map(l => l.textContent).join('\n');
    const blob = new Blob([textLines], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'console_output.txt';
    a.click();
  });

  document.getElementById('start-term')?.addEventListener('click', () => {
    clearTerminal();
    appendToTerminal('** JavaScript Environment Reset **', 'info');
  });

  document.getElementById('term-expand')?.addEventListener('click', () => {
    document.querySelector('.terminal-pane')?.classList.toggle('expanded');
  });

  document.getElementById('toggle-split')?.addEventListener('click', () => {
    const editorPane = document.querySelector('.editor-pane');
    const terminalPane = document.querySelector('.terminal-pane');
    if (editorPane.style.display === 'none') {
      editorPane.style.display = 'flex';
      terminalPane.style.display = 'flex';
    } else {
      editorPane.style.display = 'flex';
      terminalPane.style.display = 'none';
    }
  });

  document.getElementById('toggle-theme')?.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    alert("Theme preference toggled.");
  });

  // Open File
  document.getElementById('open_file')?.addEventListener('click', () => {
    document.getElementById('file-input')?.click();
  });

  document.getElementById('file-input')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      createNewTab(file.name, evt.target.result);
    };
    reader.readAsText(file);
  });

  // Save File
  document.getElementById('save_file')?.addEventListener('click', () => {
    const tab = getActiveTab();
    if (!tab) return;
    const blob = new Blob([textarea.value], { type: 'text/javascript' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = tab.title;
    a.click();
  });

  // Reset Code
  document.getElementById('reset_code')?.addEventListener('click', () => {
    if (confirm("Reset current editor code?")) {
      textarea.value = INITIAL_JS_CODE;
      updateEditorDisplay();
      clearTerminal();
      saveHistoryState();
    }
  });

  // Share Code
  document.getElementById('share-btn')?.addEventListener('click', () => {
    const encoded = btoa(textarea.value);
    const shareURL = `${window.location.origin}${window.location.pathname}?code=${encoded}`;
    navigator.clipboard.writeText(shareURL);
    alert("Shareable link copied to clipboard!");
  });

  // ==========================================================================
  // Tab Management
  // ==========================================================================
  function renderTabs() {
    if (!editorTabs) return;
    editorTabs.innerHTML = '';
    tabs.forEach(tab => {
      const li = document.createElement('li');
      li.className = `tab ${tab.active ? 'active' : ''}`;
      li.dataset.tabId = tab.id;
      li.innerHTML = `
        <span class="tab-label">${tab.title}</span>
        <span class="tab-close">&times;</span>
      `;
      
      li.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-close')) {
          e.stopPropagation();
          closeTab(tab.id);
        } else {
          switchTab(tab.id);
        }
      });
      editorTabs.appendChild(li);
    });

    const addBtnLi = document.createElement('li');
    addBtnLi.id = 'new_file_btn';
    addBtnLi.style.display = 'flex';
    addBtnLi.style.alignItems = 'center';
    addBtnLi.innerHTML = `<button type="button" class="add-tab-btn" id="create_tab" title="New File"><i class="fas fa-plus"></i></button>`;
    addBtnLi.querySelector('#create_tab')?.addEventListener('click', () => {
      const fileName = prompt("Enter new JavaScript file name:", `file_${tabs.length + 1}.js`);
      if (fileName) {
        let cleanName = fileName.trim();
        if (!cleanName.endsWith('.js') && !cleanName.endsWith('.ts')) cleanName += '.js';
        createNewTab(cleanName, `// Code for ${cleanName}\n`);
      }
    });
    editorTabs.appendChild(addBtnLi);
  }

  function switchTab(id) {
    const curTab = getActiveTab();
    if (curTab) curTab.content = textarea.value;

    tabs.forEach(t => t.active = (t.id === id));
    activeTabId = id;
    
    const nextTab = getActiveTab();
    if (nextTab) {
      textarea.value = nextTab.content;
      updateEditorDisplay();
    }
    renderTabs();
    saveHistoryState();
  }

  function createNewTab(title, content) {
    const id = 'tab-' + Date.now();
    tabs.forEach(t => t.active = false);
    tabs.push({ id, title, content, active: true });
    activeTabId = id;
    textarea.value = content;
    updateEditorDisplay();
    renderTabs();
    saveHistoryState();
  }

  function closeTab(id) {
    if (tabs.length <= 1) return;
    const index = tabs.findIndex(t => t.id === id);
    tabs = tabs.filter(t => t.id !== id);
    if (activeTabId === id) {
      const newActive = tabs[Math.max(0, index - 1)];
      activeTabId = newActive.id;
      newActive.active = true;
      textarea.value = newActive.content;
      updateEditorDisplay();
    }
    renderTabs();
    saveHistoryState();
  }

  // Initialize
  initEditor();
});
