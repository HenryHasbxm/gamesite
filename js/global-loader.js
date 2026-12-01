(() => {
  const githubProfileUrl = 'https://github.com/HenryHasbxm';
  const discordPattern = /discord/i;
  const prollDomainPattern = /(?:https?:\/\/)?(?:[a-z0-9-]+\.)*proll\.dev(?:\/[^\s"'<>]*)?/i;

  function updateHomepageLinks(root = document) {
    root.querySelectorAll('a').forEach((anchor) => {
      const href = anchor.getAttribute('href') || '';
      const hasGithubIcon = Boolean(anchor.querySelector('.fa-github'));
      if (hasGithubIcon || prollDomainPattern.test(href)) {
        anchor.href = githubProfileUrl;
      }
    });
  }

  function removeDiscordLinks(root = document) {
    root.querySelectorAll('a, button').forEach((element) => {
      const href = element.getAttribute('href') || '';
      const hasDiscordIcon = Boolean(element.querySelector('.fa-discord'));
      const hasDiscordLabel = discordPattern.test(
        `${element.getAttribute('title') || ''} ${element.getAttribute('aria-label') || ''} ${element.textContent || ''}`
      );
      if (discordPattern.test(href) || hasDiscordIcon || hasDiscordLabel) {
        element.remove();
      }
    });
  }

  function removeHomepageSidebarAndCopyright() {
    document.querySelectorAll('.sidebar, .sidebar-mobile-toggle, .sidebar-overlay').forEach((element) => element.remove());
    document.querySelectorAll('footer p').forEach((paragraph) => {
      if (/copyright|all rights reserved|proll services/i.test(paragraph.textContent || '')) {
        paragraph.remove();
      }
    });
    document.querySelectorAll('.main-container').forEach((container) => {
      container.style.marginLeft = '0';
      container.style.width = '100%';
    });
  }

  function cleanup(root = document) {
    updateHomepageLinks(root);
    removeDiscordLinks(root);
    removeHomepageSidebarAndCopyright();
    updateHomepageLinks(document);
  }

  function startCleanup() {
    cleanup();
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) cleanup(node);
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
