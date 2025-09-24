(function () {
  'use strict';

  const addCustomStyles = () => {
    const css = `.katex { vertical-align: -0.1em; }`;
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
  };

  const preprocessAndSanitize = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const originalText = node.nodeValue;
      let newText = originalText;

      const displayMathRegex = /\$\$(.*?)\$\$/gs;
      let temp = newText, m;
      while ((m = displayMathRegex.exec(temp)) !== null) {
        const content = m[1].trim();
        const isComplex = content.length > 25
          || content.includes('\\begin') || content.includes('\\frac')
          || content.includes('\\sum')   || content.includes('\\int')
          || content.includes('\\lim')   || content.includes('\\\\')
          || content.split(' ').length > 4;
        if (!isComplex) newText = newText.replace(`$$${m[1]}$$`, `$${content}$`);
      }
      if (newText !== originalText) node.nodeValue = newText;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      if (['SCRIPT','STYLE','TEXTAREA','PRE','CODE'].includes(node.tagName)) return;
      for (const child of Array.from(node.childNodes)) preprocessAndSanitize(child);
    }
  };

  const ignoreClass = 'katex-ignore-active-render';
  const katexOptions = {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true }
    ],
    ignoredClasses: [ignoreClass],
    throwOnError: false
  };

  let renderTimeout;
  const renderPageWithIgnore = () => {
    if (typeof renderMathInElement !== 'function') {
      console.error('KaTeX auto-render not loaded');
      return;
    }
    const activeEl = document.activeElement;
    const shouldIgnore = activeEl && (activeEl.isContentEditable ||
      activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'INPUT');
    try {
      if (shouldIgnore) activeEl.classList.add(ignoreClass);
      preprocessAndSanitize(document.body);
      renderMathInElement(document.body, katexOptions);
    } catch (e) {
      console.error('KaTeX render error:', e);
    } finally {
      if (shouldIgnore) activeEl.classList.remove(ignoreClass);
    }
  };

  const observer = new MutationObserver(() => {
    clearTimeout(renderTimeout);
    renderTimeout = setTimeout(renderPageWithIgnore, 300);
  });
  observer.observe(document.body, { childList: true, subtree: true });

  addCustomStyles();

  // Idle state running
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderPageWithIgnore, { once: true });
  } else {
    renderPageWithIgnore();
  }
})();
