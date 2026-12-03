/**
 * borrowing.js
 * จัดการตรรกะหน้า Screen 2: หน้ายืมอุปกรณ์ส่วนกลาง (Equipment Borrowing Form)
 * *************************************************************************
 * ปฏิบัติตามข้อกำหนดอย่างเคร่งครัด:
 * 1. เพิ่มระบบค้นหาข้อมูลจาก PHP Array (search.php / data.php) โดยไม่ใช้ฐานข้อมูล
 * 2. ค้นหาแบบ Partial Match (ไม่ต้องพิมพ์ครบทั้งคำ)
 * 3. รักษา Mobile-first UI เดิมตาม Mockup
 * 4. "ห้ามสร้างฟังก์ชันที่แสดงว่าบันทึกข้อมูลสำเร็จจริงหากยังไม่มี Backend"
 * *************************************************************************
 */

const BorrowingModule = (() => {
  let selectedEquipmentId = 'eq-1'; // เริ่มต้นเลือกถาดอาหารตามรูป Mockup 3
  let currentQuantity = 1;
  let currentItems = []; // เก็บรายการอุปกรณ์ที่กำลังแสดงผล (ดึงจาก PHP Array)
  let searchDebounceTimer = null;

  function init() {
    bindEvents();
    bindSearchEvents();
    // โหลดรายการอุปกรณ์เริ่มต้นจาก PHP Array ผ่าน search.php
    searchEquipment('');
    updateStepperDisplay();
  }

  function bindEvents() {
    // 1. เลือกอุปกรณ์ในรายการ (Event Delegation)
    const listContainer = document.getElementById('borrowItemList');
    if (listContainer) {
      listContainer.addEventListener('click', (e) => {
        const item = e.target.closest('.borrow-item');
        if (!item) return;

        selectedEquipmentId = item.dataset.id;
        currentQuantity = 1;

        // อัปเดต Class ใน DOM
        listContainer.querySelectorAll('.borrow-item').forEach(el => {
          el.classList.remove('selected');
          const icon = el.querySelector('.borrow-item-icon');
          const checkbox = el.querySelector('.borrow-checkbox');
          if (icon) icon.classList.remove('selected');
          if (checkbox) {
            checkbox.classList.remove('checked');
            checkbox.textContent = '';
          }
        });

        item.classList.add('selected');
        const activeIcon = item.querySelector('.borrow-item-icon');
        const activeCheckbox = item.querySelector('.borrow-checkbox');
        if (activeIcon) activeIcon.classList.add('selected');
        if (activeCheckbox) {
          activeCheckbox.classList.add('checked');
          activeCheckbox.textContent = '✓';
        }

        updateStepperDisplay();
        clearError('cardEquipment');
      });
    }

    // 2. Stepper Controls
    const btnMinus = document.getElementById('stepperMinus');
    const btnPlus = document.getElementById('stepperPlus');

    if (btnMinus) {
      btnMinus.addEventListener('click', () => {
        if (currentQuantity > 1) {
          currentQuantity--;
          updateStepperDisplay();
        }
      });
    }

    if (btnPlus) {
      btnPlus.addEventListener('click', () => {
        const currentItem = getSelectedItem();
        const max = currentItem ? currentItem.available : 10;
        if (currentQuantity < max) {
          currentQuantity++;
          updateStepperDisplay();
        } else {
          showToast(`⚠️ อุปกรณ์นี้คงเหลือเพียง ${max} ชิ้นในระบบ`, 'warning');
        }
      });
    }

    // 3. Borrower Input
    const borrowerInput = document.getElementById('borrowerInput');
    if (borrowerInput) {
      borrowerInput.addEventListener('input', () => {
        if (borrowerInput.value.trim().length > 0) {
          clearError('cardBorrower');
        }
      });
    }

    // 4. Form Submit
    const form = document.getElementById('borrowingForm');
    if (form) {
      form.addEventListener('submit', handleBorrowSubmit);
    }
  }

  // ผูก Event ช่องค้นหาอุปกรณ์จาก PHP Array
  function bindSearchEvents() {
    const searchInput = document.getElementById('equipmentSearchInput');
    const clearBtn = document.getElementById('btnClearEqSearch');

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const keyword = searchInput.value.trim();

        // แสดง/ซ่อนปุ่มล้างการค้นหา
        if (clearBtn) {
          clearBtn.style.display = keyword ? 'inline-block' : 'none';
        }

        // ค้นหาแบบ Real-time พร้อม Debounce 150ms เพื่อประสิทธิภาพ
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => {
          searchEquipment(keyword);
        }, 150);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) {
          searchInput.value = '';
          clearBtn.style.display = 'none';
          searchEquipment('');
          searchInput.focus();
        }
      });
    }
  }

  // ดึงข้อมูลจาก PHP Array ผ่าน search.php (Partial Match)
  function searchEquipment(keyword) {
    const url = `search.php?q=${encodeURIComponent(keyword)}`;

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Network response not ok');
        return res.json();
      })
      .then(json => {
        if (json.status === 'success' && Array.isArray(json.data)) {
          currentItems = json.data;
          renderItemList(currentItems, keyword);
        } else {
          fallbackLocalSearch(keyword);
        }
      })
      .catch(() => {
        // Fallback กรณีเปิดไฟล์ตรงๆ โดยไม่มี Web Server
        fallbackLocalSearch(keyword);
      });
  }

  // Fallback กรณีเปิดแบบ file:// หรือออฟไลน์
  function fallbackLocalSearch(keyword) {
    const all = MOCK_DATA.equipmentList;
    if (!keyword) {
      currentItems = all;
    } else {
      const lower = keyword.toLowerCase();
      currentItems = all.filter(item => 
        (item.name && item.name.toLowerCase().includes(lower)) ||
        (item.description && item.description.toLowerCase().includes(lower)) ||
        (item.unit && item.unit.toLowerCase().includes(lower))
      );
    }
    renderItemList(currentItems, keyword);
  }

  // เรนเดอร์รายการอุปกรณ์ลงใน DOM (รักษา Mobile-First UI เดิม)
  function renderItemList(items, keyword) {
    const container = document.getElementById('borrowItemList');
    if (!container) return;

    if (!items || items.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 20px 10px; color: var(--text-muted); font-size: 13px;">
          <div style="font-size: 26px; margin-bottom: 4px;">🔍</div>
          <div>ไม่พบอุปกรณ์ที่ตรงกับ "<strong>${escapeHtml(keyword)}</strong>"</div>
          <div style="font-size: 11px; color: var(--text-light); margin-top: 2px;">
            ลองค้นหาด้วยคำอื่น เช่น ถาด, ช้อน, เก้าอี้ หรือ สแตนเลส
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = items.map(item => {
      const isSelected = item.id === selectedEquipmentId;
      return `
        <div class="borrow-item ${isSelected ? 'selected' : ''}" data-id="${item.id}">
          <div class="borrow-item-icon ${isSelected ? 'selected' : ''}">${item.icon}</div>
          <div class="borrow-item-info">
            <div class="borrow-item-name">${item.name}</div>
            <div class="borrow-item-stock">เหลือ ${item.available} ${item.unit}</div>
          </div>
          <div class="borrow-checkbox ${isSelected ? 'checked' : ''}">${isSelected ? '✓' : ''}</div>
        </div>
      `;
    }).join('');
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, m => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    })[m]);
  }

  function getSelectedItem() {
    const foundInCurrent = currentItems.find(e => e.id === selectedEquipmentId);
    if (foundInCurrent) return foundInCurrent;
    return MOCK_DATA.equipmentList.find(e => e.id === selectedEquipmentId);
  }

  function updateStepperDisplay() {
    const valEl = document.getElementById('stepperValue');
    const btnMinus = document.getElementById('stepperMinus');
    const btnPlus = document.getElementById('stepperPlus');
    const currentItem = getSelectedItem();
    const max = currentItem ? currentItem.available : 15;

    if (valEl) valEl.textContent = currentQuantity;
    if (btnMinus) btnMinus.disabled = currentQuantity <= 1;
    if (btnPlus) btnPlus.disabled = currentQuantity >= max;

    const unitEl = document.querySelector('.stepper-unit');
    if (unitEl && currentItem) {
      unitEl.textContent = currentItem.unit;
    }
  }

  function validateForm() {
    let isValid = true;

    if (!selectedEquipmentId) {
      showError('cardEquipment', 'equipmentError');
      isValid = false;
    } else {
      clearError('cardEquipment');
    }

    const borrower = document.getElementById('borrowerInput').value.trim();
    if (!borrower) {
      showError('cardBorrower', 'borrowerError');
      isValid = false;
    } else {
      clearError('cardBorrower');
    }

    return isValid;
  }

  function showError(cardId, errorId) {
    const card = document.getElementById(cardId);
    const err = document.getElementById(errorId);
    if (card) card.classList.add('has-error');
    if (err) err.style.display = 'block';
  }

  function clearError(cardId) {
    const card = document.getElementById(cardId);
    if (card) {
      card.classList.remove('has-error');
      const err = card.querySelector('.invalid-feedback');
      if (err) err.style.display = 'none';
    }
  }

  // ส่งแบบฟอร์มการยืม (จำลอง - Mock Only)
  function handleBorrowSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
      showToast('⚠️ กรุณากรอกข้อมูลผู้ยืมให้ครบถ้วน', 'warning');
      return;
    }

    const item = getSelectedItem();
    const borrower = document.getElementById('borrowerInput').value.trim();
    const returnSelect = document.getElementById('returnTimeSelect');
    const returnText = returnSelect.options[returnSelect.selectedIndex].text;
    const mockTicketId = '#EQ-082';

    // สร้างตั๋วยืมจำลองใน MOCK_DATA
    MOCK_DATA.tickets.unshift({
      id: mockTicketId,
      type: 'equipment',
      title: `${item.name} ${currentQuantity} ${item.unit}`,
      borrower: borrower,
      item: item.name,
      quantity: currentQuantity,
      createdAt: 'วันนี้, 12:15 น.',
      expectedReturn: returnText,
      status: 'in_progress',
      statusLabel: `กำลังยืม · ${returnText}`,
      statusColor: 'warning',
      notes: 'นำรหัสนี้แสดงต่อเจ้าหน้าที่จุดบริการเพื่อรับอุปกรณ์'
    });

    // แจ้งเตือนความจริงว่าเป็น Frontend Mock Demo
    App.showModal({
      title: '📦 บัตรยืมอุปกรณ์จำลอง (Frontend Mockup)',
      content: `
        <div style="text-align: center;">
          <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 10px; font-size: 12px; color: #b45309; text-align: left; margin-bottom: 12px; line-height: 1.4;">
            <strong>⚠️ จำลองการทำงาน (Mockup Only):</strong><br>
            ยังไม่มีการบันทึกข้อมูลลงฐานข้อมูลจริง ตั๋วนี้สร้างขึ้นสำหรับทดสอบ User Flow หน้าบ้าน
          </div>
          <div style="border: 1.5px solid #f1ece4; border-radius: 14px; padding: 12px; background: #fff; margin-bottom: 10px;">
            <div style="font-size: 20px; font-weight: 800; color: #ff6e2a;">${mockTicketId}</div>
            <div style="font-size: 13px; font-weight: 700; color: #1e293b; margin-top: 4px;">
              ${item.name} ${currentQuantity} ${item.unit}
            </div>
            <div style="font-size: 11px; color: #64748b; margin-top: 2px;">
              ผู้ยืม: ${borrower}
            </div>
            <div style="margin-top: 6px;">
              <span class="badge-status-pill warning">● กำลังยืม · ${returnText}</span>
            </div>
          </div>
          <p style="font-size: 11px; color: #94a3b8;">
            สามารถตรวจสอบหรือค้นหาตั๋วนี้ได้ที่หน้า <strong>"ติดตามสถานะ & ประกาศ"</strong>
          </p>
        </div>
      `,
      confirmText: 'รับทราบ (ไปหน้าติดตามสถานะ)',
      onConfirm: () => {
        App.switchTab('tracking');
        const searchInput = document.getElementById('ticketSearchInput');
        if (searchInput) {
          searchInput.value = mockTicketId;
          TrackingModule.searchTicket(mockTicketId);
        }
      }
    });
  }

  return {
    init,
    searchEquipment
  };
})();
