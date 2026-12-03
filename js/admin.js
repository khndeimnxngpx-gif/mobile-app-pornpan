/**
 * admin.js
 * จัดการตรรกะหน้า Screen 4: สำหรับเจ้าหน้าที่และร้านค้า
 */

const AdminModule = (() => {
  let activeRole = 'admin';

  function init() {
    renderStats();
    renderVendorDropdown();
    renderVendorView();
    bindEvents();
  }

  function renderStats() {
    const stats = MOCK_DATA.adminStats;
    const statsContainer = document.getElementById('adminStatsGrid');
    if (statsContainer) {
      statsContainer.innerHTML = `
        <div style="background: #fbf9f5; border: 1px solid #f1ece4; border-radius: 14px; padding: 12px; text-align: center;">
          <div style="font-size: 20px; font-weight: 800; color: #ff6e2a;">${stats.averageRating} ⭐</div>
          <div style="font-size: 11px; color: #64748b; margin-top: 2px;">คะแนนเฉลี่ย</div>
        </div>
        <div style="background: #fbf9f5; border: 1px solid #f1ece4; border-radius: 14px; padding: 12px; text-align: center;">
          <div style="font-size: 20px; font-weight: 800; color: #1e293b;">${stats.totalFeedbacks}</div>
          <div style="font-size: 11px; color: #64748b; margin-top: 2px;">เรื่องทั้งหมด</div>
        </div>
        <div style="background: #fbf9f5; border: 1px solid #f1ece4; border-radius: 14px; padding: 12px; text-align: center;">
          <div style="font-size: 20px; font-weight: 800; color: #15803d;">${stats.resolvedCount}</div>
          <div style="font-size: 11px; color: #64748b; margin-top: 2px;">แก้ไขแล้ว</div>
        </div>
        <div style="background: #fbf9f5; border: 1px solid #f1ece4; border-radius: 14px; padding: 12px; text-align: center;">
          <div style="font-size: 20px; font-weight: 800; color: #b45309;">${stats.inProgressCount}</div>
          <div style="font-size: 11px; color: #64748b; margin-top: 2px;">กำลังดำเนินการ</div>
        </div>
      `;
    }

    const chartContainer = document.getElementById('categoryBarChart');
    if (chartContainer) {
      chartContainer.innerHTML = stats.categoriesDistribution.map(cat => `
        <div style="margin-bottom: 8px;">
          <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; margin-bottom: 3px;">
            <span>${cat.category}</span>
            <span style="color: #64748b;">${cat.count} เรื่อง (${cat.percent}%)</span>
          </div>
          <div style="width: 100%; height: 7px; background-color: #f1ece4; border-radius: 999px; overflow: hidden;">
            <div style="width: ${cat.percent}%; height: 100%; background: linear-gradient(90deg, #ff7626, #ff5722); border-radius: 999px;"></div>
          </div>
        </div>
      `).join('');
    }
  }

  function renderVendorDropdown() {
    const select = document.getElementById('vendorFilterSelect');
    if (!select) return;

    const actualVendors = MOCK_DATA.vendors.filter(v => v.id !== 'all');
    select.innerHTML = actualVendors.map(v => `
      <option value="${v.id}">${v.name}</option>
    `).join('');
  }

  function renderVendorView() {
    const container = document.getElementById('vendorFeedbackContainer');
    if (!container) return;

    const vendor = MOCK_DATA.vendors[1];

    container.innerHTML = `
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 14px; font-weight: 800; color: var(--text-main);">${vendor.name}</div>
            <div style="font-size: 11px; color: var(--text-muted);">ตำแหน่ง: ${vendor.zone}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 18px; font-weight: 800; color: #ff6e2a;">${vendor.rating} ⭐</div>
            <div style="font-size: 10px; color: #94a3b8;">คะแนนร้าน</div>
          </div>
        </div>
      </div>
    `;
  }

  function bindEvents() {
    const roleBtns = document.querySelectorAll('.role-tab-btn');
    roleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        roleBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        activeRole = btn.dataset.role;
        const adminSection = document.getElementById('adminSection');
        const vendorSection = document.getElementById('vendorSection');

        if (activeRole === 'admin') {
          if (adminSection) adminSection.style.display = 'block';
          if (vendorSection) vendorSection.style.display = 'none';
        } else {
          if (adminSection) adminSection.style.display = 'none';
          if (vendorSection) vendorSection.style.display = 'block';
        }
      });
    });

    const vendorSelect = document.getElementById('vendorFilterSelect');
    if (vendorSelect) {
      vendorSelect.addEventListener('change', (e) => {
        const v = MOCK_DATA.vendors.find(item => item.id === e.target.value);
        const container = document.getElementById('vendorFeedbackContainer');
        if (v && container) {
          container.innerHTML = `
            <div class="card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-size: 14px; font-weight: 800; color: var(--text-main);">${v.name}</div>
                  <div style="font-size: 11px; color: var(--text-muted);">ตำแหน่ง: ${v.zone}</div>
                </div>
                <div style="text-align: right;">
                  <div style="font-size: 18px; font-weight: 800; color: #ff6e2a;">${v.rating} ⭐</div>
                  <div style="font-size: 10px; color: #94a3b8;">คะแนนร้าน</div>
                </div>
              </div>
            </div>
          `;
        }
      });
    }
  }

  return {
    init
  };
})();
