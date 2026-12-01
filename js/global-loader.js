(() => {
  const githubProfileUrl = 'https://github.com/HenryHasbxm';
  const discordPattern = /discord/i;
  const removableContainerSelector = 'a, button, .nav-item, .partner-card, .app-card';

  function replaceProllDomain(root = document) {
    root.querySelectorAll('[href], [src], [data], [action]').forEach((element) => {
      ['href', 'src', 'data', 'action'].forEach((attribute) => {
        const value = element.getAttribute(attribute);
        if (value && /(?:https?:\/\/)?(?:[a-z0-9.-]*\.)*proll\.dev/i.test(value)) {
          element.setAttribute(attribute, githubProfileUrl);
        }
      });
    });

    const walker = root.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach((node) => {
      if (/proll\.dev/i.test(node.textContent || '')) {
        node.textContent = (node.textContent || '').replace(/https?:\/\/[^\s"'<>]+(?:proll\.dev)[^\s"'<>]*|(?:[a-z0-9.-]*\.)*proll\.dev/gi, githubProfileUrl);
      }
    });
  }

  function removeDiscordElements(root = document) {
    root.querySelectorAll('[href], [src], [title], [aria-label], [alt], [class]').forEach((element) => {
      const attributes = ['href', 'src', 'title', 'aria-label', 'alt', 'class'];
      const mentionsDiscord = attributes.some((attribute) =>
        discordPattern.test(element.getAttribute(attribute) || '')
      );
      if (!mentionsDiscord) return;

      const container = element.closest(removableContainerSelector);
      (container || element).remove();
    });

    root.querySelectorAll('p, li, span, div').forEach((element) => {
      if (element.children.length === 0 && discordPattern.test(element.textContent || '')) {
        element.remove();
      }
    });

    root.querySelectorAll('.social-icons').forEach((container) => {
      if (!container.querySelector('a, button')) container.remove();
    });
  }

  function removeSidebarAndCopyright(root = document) {
    root.querySelectorAll('.sidebar, .sidebar-mobile-toggle, .sidebar-overlay').forEach((element) => element.remove());

    root.querySelectorAll('footer p').forEach((paragraph) => {
      if (/copyright|all rights reserved|proll services/i.test(paragraph.textContent || '')) {
        paragraph.remove();
      }
    });

    root.querySelectorAll('.main-container').forEach((container) => {
      container.style.marginLeft = '0';
      container.style.width = '100%';
    });
  }

  function updateGithubLink(root = document) {
    root.querySelectorAll('.social-icons a').forEach((anchor) => {
      if (anchor.querySelector('.fa-github')) anchor.href = githubProfileUrl;
    });
  }

  function cleanPage(root = document) {
    replaceProllDomain(root);
    removeDiscordElements(root);
    removeSidebarAndCopyright(root);
    updateGithubLink(root);
    if (root !== document) updateGithubLink(document);
  }

  function startCleanup() {
    cleanPage();
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) cleanPage(node);
        });
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startCleanup, { once: true });
  } else {
    startCleanup();
  }
})();
