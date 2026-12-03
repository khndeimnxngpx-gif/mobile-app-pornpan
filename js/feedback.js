/**
 * feedback.js
 * จัดการตรรกะหน้า Screen 1: หน้าส่งความคิดเห็นและประเมินความพึงพอใจ
 * *************************************************************************
 * ปฏิบัติตามข้อกำหนดอย่างเคร่งครัด:
 * "ห้ามสร้างฟังก์ชันที่แสดงว่าบันทึกข้อมูลสำเร็จจริงหากยังไม่มี Backend"
 * *************************************************************************
 */

const FeedbackModule = (() => {
  let currentRating = 4; // ค่าเริ่มต้น 4 ดาวตามภาพ Mockup
  let selectedCategory = 'cleanliness'; // ค่าเริ่มต้น 'ความสะอาด' ตามภาพ Mockup
  let attachedFiles = [];

  const ratingCaptions = {
    1: { score: '1.0', text: 'ต้องปรับปรุงเร่งด่วน — ขออภัยในความไม่สะดวก' },
    2: { score: '2.0', text: 'พอใช้ — มีจุดที่ต้องปรับปรุง' },
    3: { score: '3.0', text: 'ปานกลาง — ตามมาตรฐานทั่วไป' },
    4: { score: '4.0', text: 'ขอบคุณสำหรับคะแนน — ดีมาก!' },
    5: { score: '5.0', text: 'ขอบคุณสำหรับคะแนน — ยอดเยี่ยม ประทับใจมาก!' }
  };

  function init() {
    bindEvents();
    updateStarDisplay(currentRating);
  }

  function bindEvents() {
    // 1. Star Rating
    const starButtons = document.querySelectorAll('.star-btn');
    starButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.rating, 10);
        setRating(val);
      });
    });

    // 2. Category Chips (2x2 Grid)
    const categoryContainer = document.getElementById('categoryChips');
    if (categoryContainer) {
      categoryContainer.addEventListener('click', (e) => {
        const chip = e.target.closest('.pill-radio-btn');
        if (!chip) return;

        categoryContainer.querySelectorAll('.pill-radio-btn').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        selectedCategory = chip.dataset.cat;

        const extraSelect = document.getElementById('extraCategorySelect');
        if (extraSelect) extraSelect.value = '';

        clearError('cardCategory');
      });
    }

    // 3. Extra Category Dropdown
    const extraSelect = document.getElementById('extraCategorySelect');
    if (extraSelect) {
      extraSelect.addEventListener('change', (e) => {
        if (e.target.value) {
          if (categoryContainer) {
            categoryContainer.querySelectorAll('.pill-radio-btn').forEach(c => c.classList.remove('active'));
          }
          selectedCategory = e.target.value;
          clearError('cardCategory');
        }
      });
    }

    // 4. File Upload (Images - Max 2)
    const photoInput = document.getElementById('photoInput');
    if (photoInput) {
      photoInput.addEventListener('change', handleImageUpload);
    }

    // 5. Textarea input check
    const textarea = document.getElementById('feedbackComment');
    if (textarea) {
      textarea.addEventListener('input', () => {
        if (textarea.value.trim().length >= 5) {
          clearError('cardComment');
        }
      });
    }

    // 6. Form Submission
    const form = document.getElementById('feedbackForm');
    if (form) {
      form.addEventListener('submit', handleFeedbackSubmit);
    }
  }

  function setRating(val) {
    currentRating = val;
    updateStarDisplay(currentRating);
    clearError('cardRating');
  }

  function updateStarDisplay(val) {
    const starButtons = document.querySelectorAll('.star-btn');
    starButtons.forEach(btn => {
      const btnRating = parseInt(btn.dataset.rating, 10);
      if (btnRating <= val) {
        btn.classList.add('active');
        btn.textContent = '★';
      } else {
        btn.classList.remove('active');
        btn.textContent = '☆';
      }
    });

    const scoreEl = document.getElementById('ratingScore');
    const subtextEl = document.getElementById('ratingSubtext');

    if (val > 0 && ratingCaptions[val]) {
      if (scoreEl) scoreEl.textContent = ratingCaptions[val].score;
      if (subtextEl) subtextEl.textContent = ratingCaptions[val].text;
    } else {
      if (scoreEl) scoreEl.textContent = '0.0';
      if (subtextEl) subtextEl.textContent = 'แตะเพื่อเลือกคะแนนความพึงพอใจ';
    }
  }

  function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    if (attachedFiles.length + files.length > 2) {
      showToast('⚠️ สามารถแนบรูปภาพได้สูงสุด 2 รูปเท่านั้น', 'warning');
      return;
    }

    files.forEach(file => {
      if (!file.type.startsWith('image/')) {
        showToast('⚠️ รองรับเฉพาะไฟล์รูปภาพ (JPG, PNG)', 'warning');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        attachedFiles.push({
          name: file.name,
          url: event.target.result
        });
        renderImagePreviews();
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  }

  function renderImagePreviews() {
    const container = document.getElementById('imagePreviewContainer');
    if (!container) return;

    container.innerHTML = attachedFiles.map((file, idx) => `
      <div class="preview-thumb">
        <img src="${file.url}" alt="${file.name}">
        <button type="button" class="preview-del-btn" onclick="FeedbackModule.removeImage(${idx})" title="ลบ">✕</button>
      </div>
    `).join('');
  }

  function removeImage(index) {
    attachedFiles.splice(index, 1);
    renderImagePreviews();
  }

  function validateForm() {
    let isValid = true;

    if (currentRating === 0) {
      showError('cardRating', 'ratingError');
      isValid = false;
    } else {
      clearError('cardRating');
    }

    if (!selectedCategory) {
      showError('cardCategory', 'categoryError');
      isValid = false;
    } else {
      clearError('cardCategory');
    }

    const comment = document.getElementById('feedbackComment').value.trim();
    if (comment.length < 5) {
      showError('cardComment', 'commentError');
      isValid = false;
    } else {
      clearError('cardComment');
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

  // ส่งข้อมูลจำลอง (Mock Demo)
  function handleFeedbackSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
      showToast('⚠️ กรุณากรอกรายละเอียดข้อเสนอแนะอย่างน้อย 5 ตัวอักษร', 'warning');
      return;
    }

    const mockTicketId = `#FB-${Math.floor(100 + Math.random() * 900)}`;
    const comment = document.getElementById('feedbackComment').value.trim();
    const vendorSelect = document.getElementById('vendorSelect');
    const selectedVendorName = vendorSelect.options[vendorSelect.selectedIndex].text;

    // เพิ่มใน MOCK_DATA
    MOCK_DATA.tickets.unshift({
      id: mockTicketId,
      type: 'feedback',
      title: `ข้อติชม: ${comment.substring(0, 30)}...`,
      category: selectedCategory,
      vendorName: selectedVendorName,
      rating: currentRating,
      createdAt: 'เมื่อสักครู่',
      status: 'received',
      statusLabel: 'รับเรื่องแล้ว',
      statusColor: 'info',
      notes: 'ระบบบันทึกจำลองสำหรับการทดสอบหน้าบ้าน'
    });

    // *************************************************************************
    // ปฏิบัติตามข้อกำหนด: "ห้ามสร้างฟังก์ชันที่แสดงว่าบันทึกข้อมูลสำเร็จจริงหากยังไม่มี Backend"
    // *************************************************************************
    App.showModal({
      title: '⚠️ จำลองการส่งข้อมูล (Frontend Demo)',
      content: `
        <div style="text-align: center;">
          <div style="font-size: 38px; margin-bottom: 8px;">📋</div>
          <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 10px; font-size: 12px; color: #b45309; text-align: left; margin-bottom: 12px; line-height: 1.4;">
            <strong>⚠️ จำลองการทำงาน (Mockup Only):</strong><br>
            หน้านี้เป็นระบบส่วนหน้า (Frontend) ยังไม่มีการเชื่อมต่อกับระบบ Backend หรือบันทึกข้อมูลลงเซิร์ฟเวอร์จริง
          </div>
          <p style="font-size: 13px; color: #475569;">
            สร้างรหัสติดตามตัวอย่างสำหรับทดสอบหน้าจอ:
          </p>
          <div style="font-size: 22px; font-weight: 800; color: #ff6e2a; margin: 8px 0;">
            ${mockTicketId}
          </div>
          <p style="font-size: 11px; color: #94a3b8;">
            คุณสามารถนำรหัสนี้ไปทดลองค้นหาในหน้า <strong>"ติดตามสถานะ"</strong> ได้ทันที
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
    removeImage
  };
})();
