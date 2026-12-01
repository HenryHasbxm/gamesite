(() => {
  const discordPattern = /discord/i;
  const removableContainerSelector = 'a, button, .nav-item, .partner-card, .app-card';
  const githubProfileUrl = 'https://github.com/HenryHasbxm';

  function updateHomepageGithubLink(root = document) {
    root.querySelectorAll('.social-icons a').forEach((anchor) => {
      if (anchor.querySelector('.fa-github')) {
        anchor.href = githubProfileUrl;
        anchor.setAttribute('aria-label', 'HenryHasbxm on GitHub');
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

    document.querySelectorAll('.social-icons').forEach((container) => {
      if (!container.querySelector('a, button')) container.remove();
    });
  }

  function cleanPage(root = document) {
    removeDiscordElements(root);
    updateHomepageGithubLink(root);
    if (root !== document) updateHomepageGithubLink(document);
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
