(() => {
  const menuOpenBtn = document.getElementById('menuOpenBtn');
  const menuCloseBtn = document.getElementById('menuCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerPanel = document.getElementById('mobileDrawer');
  const allNavLinks = document.querySelectorAll('[data-nav]');
  const drawerCloseTriggers = document.querySelectorAll('[data-drawer-close]');

  function openDrawer() {
    drawerBackdrop.classList.add('is-open');
    drawerBackdrop.setAttribute('aria-hidden', 'false');
    menuOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
    menuCloseBtn.focus();
  }

  function closeDrawer() {
    drawerBackdrop.classList.remove('is-open');
    drawerBackdrop.setAttribute('aria-hidden', 'true');
    menuOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
    menuOpenBtn.focus();
  }

  function setActiveNav(navKey) {
    allNavLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.nav === navKey);
    });
  }

  if (menuOpenBtn) {
    menuOpenBtn.addEventListener('click', openDrawer);
  }

  if (menuCloseBtn) {
    menuCloseBtn.addEventListener('click', closeDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', (event) => {
      if (event.target === drawerBackdrop) {
        closeDrawer();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawerBackdrop.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  allNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const key = link.dataset.nav;
      if (key) {
        setActiveNav(key);
      }
      if (drawerBackdrop.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  });

  drawerCloseTriggers.forEach((el) => {
    el.addEventListener('click', () => {
      if (drawerBackdrop.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  });

  // Automatically close drawer if viewport grows to desktop size
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && drawerBackdrop.classList.contains('is-open')) {
      closeDrawer();
    }
  });
})();
