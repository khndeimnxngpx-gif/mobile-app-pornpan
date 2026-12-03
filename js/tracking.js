/**
 * tracking.js
 * จัดการตรรกะหน้า Screen 3: หน้าติดตามสถานะ & ประกาศ (ตรงตามรูปภาพ 1)
 * *************************************************************************
 * ปฏิบัติตามข้อกำหนด: ใช้ข้อมูลจำลอง ไม่เชื่อมต่อฐานข้อมูลจริง
 * *************************************************************************
 */

const TrackingModule = (() => {

  function init() {
    bindEvents();
    // ค้นหารายการเริ่มต้นให้ตรงกับรูปภาพ 1
    searchTicket('#EQ-082');
  }

  function bindEvents() {
    const searchBtn = document.getElementById('btnSearchTicket');
    const searchInput = document.getElementById('ticketSearchInput');

    if (searchBtn && searchInput) {
      searchBtn.addEventListener('click', () => {
        searchTicket(searchInput.value.trim());
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          searchTicket(searchInput.value.trim());
        }
      });
    }
  }

  function searchTicket(rawId) {
    const container = document.getElementById('searchResultContainer');
    if (!container) return;

    if (!rawId) {
      showToast('⚠️ กรุณากรอก Ticket ID เช่น #EQ-082 หรือ #FB-104', 'warning');
      return;
    }

    const query = rawId.startsWith('#') ? rawId.toUpperCase() : `#${rawId.toUpperCase()}`;
    const ticket = MOCK_DATA.tickets.find(t => t.id.toUpperCase() === query);

    if (!ticket) {
      container.innerHTML = `
        <div style="text-align: center; padding: 20px 10px; color: var(--text-muted); font-size: 13px;">
          <div style="font-size: 26px; margin-bottom: 4px;">🔍</div>
          <div>ไม่พบข้อมูลสำหรับรหัส <strong>${query}</strong></div>
          <div style="font-size: 11px; color: var(--text-light); margin-top: 2px;">
            ลองค้นหาด้วยรหัสตัวอย่าง: <strong>#EQ-082</strong> หรือ <strong>#FB-104</strong>
          </div>
        </div>
      `;
      return;
    }

    const isEquipment = ticket.type === 'equipment';
    const isWarning = ticket.status === 'in_progress';
    const isSuccess = ticket.status === 'completed';

    const badgeClass = isSuccess ? 'success' : (isWarning ? 'warning' : 'info');
    const stripeColor = isSuccess ? '#15803d' : (isWarning ? '#b45309' : '#0284c7');

    container.innerHTML = `
      <div class="ticket-result-card">
        <div class="ticket-left-stripe" style="background-color: ${stripeColor};"></div>
        <div class="ticket-row">
          <span class="ticket-label">${isEquipment ? 'รหัสยืม' : 'รหัสเรื่อง'}</span>
          <span class="ticket-val-code">${ticket.id}</span>
        </div>
        <div class="ticket-row">
          <span class="ticket-label">รายการ</span>
          <span class="ticket-val-name">${ticket.title || (ticket.item + ' ' + ticket.quantity + ' ชิ้น')}</span>
        </div>
        <div class="ticket-row">
          <span class="ticket-label">สถานะ</span>
          <span class="badge-status-pill ${badgeClass}">
            ● ${ticket.statusLabel} ${ticket.expectedReturn ? '· คืน' + ticket.expectedReturn : ''}
          </span>
        </div>
      </div>
    `;
  }

  return {
    init,
    searchTicket
  };
})();
