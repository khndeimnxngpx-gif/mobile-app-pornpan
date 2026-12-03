/**
 * app.js
 * Main Controller: จัดการ Navigation, Drawer Menu, Modal และ Toast
 * ออกแบบระบบการนำทางที่เชื่อมโยงทั้ง 3 หน้าจอตาม Mockup อย่างลื่นไหล
 */

const App = (() => {
  let activeTab = 'feedback';
  let modalConfirmCallback = null;

  function init() {
    setupNavigation();
    setupDrawer();
    setupModalEvents();

    FeedbackModule.init();
    BorrowingModule.init();
    TrackingModule.init();
    AdminModule.init();

    console.log('🚀 UI Redesign matching mockups initialized.');
  }

  function setupNavigation() {
    // 1. Floating Bottom Nav
    const navItems = document.querySelectorAll('.floating-nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetTab = item.dataset.tab;
        switchTab(targetTab);
      });
    });

    // 2. Back Buttons (นำทางกลับหน้า 1 - Feedback)
    const backBorrow = document.getElementById('btnBackFromBorrow');
    const backTrack = document.getElementById('btnBackFromTrack');
    const backAdmin = document.getElementById('btnBackFromAdmin');

    [backBorrow, backTrack, backAdmin].forEach(btn => {
      if (btn) {
        btn.addEventListener('click', () => {
          switchTab('feedback');
        });
      }
    });

    // 3. More Options Buttons (เปิด Drawer Menu)
    const moreBorrow = document.getElementById('btnMoreBorrow');
    const moreTrack = document.getElementById('btnMoreTrack');
    const moreAdmin = document.getElementById('btnMoreAdmin');
    const notifBtn = document.getElementById('btnNotif');

    [moreBorrow, moreTrack, moreAdmin, notifBtn].forEach(btn => {
      if (btn) {
        btn.addEventListener('click', () => {
          openDrawer();
        });
      }
    });
  }

  function setupDrawer() {
    const btnMenu = document.getElementById('btnMenu');
    const btnClose = document.getElementById('btnDrawerClose');
    const overlay = document.getElementById('drawerOverlay');

    if (btnMenu) {
      btnMenu.addEventListener('click', openDrawer);
    }

    if (btnClose) {
      btnClose.addEventListener('click', closeDrawer);
    }

    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closeDrawer();
        }
      });
    }

    // คลิกเลือกเมนูใน Drawer
    const drawerItems = document.querySelectorAll('.drawer-item');
    drawerItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetTab = item.dataset.tab;
        switchTab(targetTab);
        closeDrawer();
      });
    });
  }

  function openDrawer() {
    const overlay = document.getElementById('drawerOverlay');
    if (overlay) {
      overlay.classList.add('open');
    }
  }

  function closeDrawer() {
    const overlay = document.getElementById('drawerOverlay');
    if (overlay) {
      overlay.classList.remove('open');
    }
  }

  function switchTab(tabId) {
    if (!tabId) return;

    // อัปเดต Floating Bottom Nav
    document.querySelectorAll('.floating-nav-item').forEach(btn => {
      if (btn.dataset.tab === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // อัปเดต Drawer Active
    document.querySelectorAll('.drawer-item').forEach(item => {
      if (item.dataset.tab === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // สลับ View
    document.querySelectorAll('.tab-view').forEach(view => {
      if (view.id === `view-${tabId}`) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });

    activeTab = tabId;

    // Scroll to top
    const mainEl = document.querySelector('.app-main');
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function setupModalEvents() {
    const confirmBtn = document.getElementById('modalConfirmBtn');
    const overlay = document.getElementById('appModal');

    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        if (typeof modalConfirmCallback === 'function') {
          modalConfirmCallback();
        }
        closeModal();
      });
    }

    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closeModal();
        }
      });
    }
  }

  function showModal({ title, content, confirmText = 'ตกลง', onConfirm = null }) {
    const modalEl = document.getElementById('appModal');
    const titleEl = document.getElementById('modalTitle');
    const bodyEl = document.getElementById('modalBody');
    const confirmBtn = document.getElementById('modalConfirmBtn');

    if (!modalEl || !titleEl || !bodyEl) return;

    titleEl.innerHTML = title;
    bodyEl.innerHTML = content;
    if (confirmBtn) confirmBtn.textContent = confirmText;
    modalConfirmCallback = onConfirm;

    modalEl.classList.add('open');
  }

  function closeModal() {
    const modalEl = document.getElementById('appModal');
    if (modalEl) {
      modalEl.classList.remove('open');
      modalConfirmCallback = null;
    }
  }

  return {
    init,
    switchTab,
    openDrawer,
    closeDrawer,
    showModal,
    closeModal
  };
})();

// Helper แสดง Toast
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span style="font-size: 15px;">${type === 'warning' ? '⚠️' : (type === 'success' ? '✅' : 'ℹ️')}</span>
    <div style="flex: 1; line-height: 1.35;">${message}</div>
  `;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 250);
  }, 3200);
}

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
