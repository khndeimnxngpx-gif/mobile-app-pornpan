<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>โรงอาหารประสานมิตร | ระบบรับความคิดเห็นและบริการ</title>
  <meta name="description" content="ระบบรับความคิดเห็น บริการยืมอุปกรณ์ และติดตามสถานะโรงอาหารประสานมิตร">
  
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
</head>
<body>

  <!-- Mobile Frame Container (ตามสัดส่วน iPhone ในรูปภาพ) -->
  <div class="app-container">

    <!-- iPhone Status Bar Mockup -->
    <div class="phone-status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <span>📶</span>
        <span>Wi-Fi</span>
        <span>🔋</span>
      </div>
    </div>

    <!-- Toast Notifications Container -->
    <div id="toastContainer" class="toast-container" aria-live="polite"></div>

    <!-- Main Content Area -->
    <main class="app-main">

      <!-- ===================================================================
           SCREEN 1: หน้าส่งความคิดเห็นและประเมินความพึงพอใจ (ตรงตามรูปภาพ 2)
           =================================================================== -->
      <section id="view-feedback" class="tab-view active">
        
        <!-- Navigation Bar หน้า 1 -->
        <header class="nav-bar">
          <button type="button" class="nav-btn" id="btnMenu" aria-label="เปิดเมนู">
            ☰
          </button>
          <div class="nav-title">โรงอาหารประสานมิตร</div>
          <button type="button" class="nav-btn" id="btnNotif" aria-label="การแจ้งเตือน">
            🔔
            <span class="notif-badge"></span>
          </button>
        </header>

        <form id="feedbackForm" novalidate>

          <!-- 1. Card: ประเมินความพึงพอใจ -->
          <div class="card" id="cardRating">
            <div class="card-header">
              <span class="icon-badge">★</span>
              <span class="card-title">ประเมินความพึงพอใจ</span>
            </div>
            <div class="rating-row">
              <div class="stars-list" role="radiogroup" aria-label="คะแนน 1-5 ดาว">
                <button type="button" class="star-btn active" data-rating="1">★</button>
                <button type="button" class="star-btn active" data-rating="2">★</button>
                <button type="button" class="star-btn active" data-rating="3">★</button>
                <button type="button" class="star-btn active" data-rating="4">★</button>
                <button type="button" class="star-btn" data-rating="5">☆</button>
              </div>
              <span id="ratingScore" class="rating-score">4.0</span>
            </div>
            <div id="ratingSubtext" class="rating-subtext">ขอบคุณสำหรับคะแนน — ดีมาก!</div>
            <div id="ratingError" class="invalid-feedback">กรุณาเลือกคะแนนความพึงพอใจ</div>
          </div>

          <!-- 2. Card: ประเภทปัญหา -->
          <div class="card" id="cardCategory">
            <div class="card-header">
              <span class="icon-badge">P</span>
              <span class="card-title">ประเภทปัญหา</span>
            </div>
            <div class="category-grid" id="categoryChips">
              <!-- Item 1: Active ตามรูป -->
              <button type="button" class="pill-radio-btn active" data-cat="cleanliness">
                <span class="radio-indicator"></span>
                <span>ความสะอาด</span>
              </button>
              <!-- Item 2 -->
              <button type="button" class="pill-radio-btn" data-cat="taste">
                <span class="radio-indicator"></span>
                <span>รสชาติ/คุณภาพ</span>
              </button>
              <!-- Item 3 -->
              <button type="button" class="pill-radio-btn" data-cat="service">
                <span class="radio-indicator"></span>
                <span>การบริการ</span>
              </button>
              <!-- Item 4 -->
              <button type="button" class="pill-radio-btn" data-cat="price">
                <span class="radio-indicator"></span>
                <span>ราคา/ปริมาณ</span>
              </button>
            </div>
            
            <div class="extra-category-wrapper">
              <select id="extraCategorySelect" class="clean-select">
                <option value="">เลือกประเภทปัญหาเพิ่มเติม</option>
                <option value="hygiene">สุขอนามัยของผู้ปรุงอาหาร</option>
                <option value="environment">บรรยากาศ อุณหภูมิ และเสียงรบกวน</option>
                <option value="queue">ระบบคิวและความรวดเร็ว</option>
                <option value="equipment">อุปกรณ์ส่วนกลางชำรุด</option>
                <option value="other">เรื่องอื่นๆ</option>
              </select>
              <span class="select-chevron">⌄</span>
            </div>
            <div id="categoryError" class="invalid-feedback">กรุณาเลือกประเภทปัญหา</div>
          </div>

          <!-- 3. Card: ร้านค้าที่เกี่ยวข้อง (ถ้ามี) -->
          <div class="card">
            <div class="card-header">
              <span class="icon-badge">🏪</span>
              <span class="card-title">ร้านค้าที่เกี่ยวข้อง (ถ้ามี)</span>
            </div>
            <div class="custom-select-box">
              <select id="vendorSelect" class="form-select-styled">
                <option value="v1" selected>ร้านข้าวแกงป้าพร (ร้านที่ 3)</option>
                <option value="v2">ก๋วยเตี๋ยวนายฮวด (ร้านที่ 2)</option>
                <option value="v3">ข้าวมันไก่นายเอก (ร้านที่ 1)</option>
                <option value="v4">เครื่องดื่มและเบเกอรี่ป้าใจ (ร้านที่ 4)</option>
                <option value="v5">อาหารตามสั่งป้าสมร (ร้านที่ 5)</option>
                <option value="all">ภาพรวมโรงอาหาร (ไม่ระบุร้านค้า)</option>
              </select>
              <span class="select-chevron">⌄</span>
            </div>
          </div>

          <!-- 4. Card: รายละเอียดข้อเสนอแนะ -->
          <div class="card" id="cardComment">
            <div class="card-header">
              <span class="icon-badge">✏️</span>
              <span class="card-title">รายละเอียดข้อเสนอแนะ</span>
            </div>
            <textarea id="feedbackComment" class="styled-textarea" placeholder="พิมพ์ข้อความร้องเรียนหรือติชม..."></textarea>
            <div id="commentError" class="invalid-feedback">กรุณากรอกข้อความอย่างน้อย 5 ตัวอักษร</div>
          </div>

          <!-- 5. Card: แนบรูปภาพประกอบ -->
          <div class="card">
            <div class="card-header">
              <span class="icon-badge">📷</span>
              <span class="card-title">แนบรูปภาพประกอบ</span>
            </div>
            <div class="upload-row">
              <label class="dashed-upload-box" for="photoInput" title="แตะเพื่อเพิ่มรูปภาพ">
                <span class="upload-plus">+</span>
                <input type="file" id="photoInput" class="hidden-file-input" accept="image/*" multiple>
              </label>
              <div class="upload-label-group">
                <div class="upload-title">เพิ่มรูปภาพ</div>
                <div class="upload-subtitle">(สูงสุด 2 รูป)</div>
              </div>
              <div id="imagePreviewContainer" class="image-preview-list"></div>
            </div>
          </div>

          <!-- 6. Card: ความเป็นส่วนตัว -->
          <div class="card">
            <div class="card-header">
              <span class="icon-badge">🔒</span>
              <span class="card-title">ความเป็นส่วนตัว</span>
            </div>
            <div class="privacy-row">
              <div>
                <div class="privacy-title">ส่งแบบไม่ระบุตัวตน</div>
                <div class="privacy-sub">Anonymous — ปกปิดข้อมูลผู้แจ้ง</div>
              </div>
              <label class="ios-switch">
                <input type="checkbox" id="anonymousToggle" checked>
                <span class="ios-slider"></span>
              </label>
            </div>
          </div>

          <!-- Submit Button หน้า 1 -->
          <button type="submit" id="btnSubmitFeedback" class="btn-primary-action">
            <span class="btn-icon">✈</span>
            <span>ส่งความคิดเห็น</span>
          </button>

        </form>

      </section>

      <!-- ===================================================================
           SCREEN 2: หน้ายืมอุปกรณ์ส่วนกลาง (ตรงตามรูปภาพ 3)
           =================================================================== -->
      <section id="view-borrowing" class="tab-view">
        
        <!-- Navigation Bar หน้า 2 -->
        <header class="nav-bar">
          <button type="button" class="nav-btn" id="btnBackFromBorrow" aria-label="ย้อนกลับ">
            ←
          </button>
          <div class="nav-title">ยืมอุปกรณ์ส่วนกลาง</div>
          <button type="button" class="nav-btn" id="btnMoreBorrow" aria-label="ตัวเลือก">
            ···
          </button>
        </header>

        <form id="borrowingForm" novalidate>

          <!-- 1. Card: เลือกอุปกรณ์ที่ต้องการยืม -->
          <div class="card" id="cardEquipment">
            <div class="card-header">
              <span class="icon-badge">📦</span>
              <span class="card-title">เลือกอุปกรณ์ที่ต้องการยืม</span>
            </div>

            <!-- ช่องค้นหารายการอุปกรณ์จาก PHP Array (Partial Match Search) -->
            <div class="search-form-row" style="margin-bottom: 12px;">
              <div class="search-input-box">
                <span class="search-icon">🔍</span>
                <input type="text" id="equipmentSearchInput" class="search-inner-input" placeholder="ค้นหาอุปกรณ์ (เช่น ถาด, ช้อน, เก้าอี้)..." autocomplete="off">
                <button type="button" id="btnClearEqSearch" style="display:none; background:none; border:none; color:var(--text-light); font-size:14px; cursor:pointer; padding:0 4px;" title="ล้างการค้นหา">✕</button>
              </div>
            </div>

            <div class="borrow-item-list" id="borrowItemList">
              
              <!-- Item 1: Selected ตามรูป 3 -->
              <div class="borrow-item selected" data-id="eq-1">
                <div class="borrow-item-icon selected">🍱</div>
                <div class="borrow-item-info">
                  <div class="borrow-item-name">ถาดใส่อาหารส่วนกลาง</div>
                  <div class="borrow-item-stock">เหลือ 15 ชิ้น</div>
                </div>
                <div class="borrow-checkbox checked">✓</div>
              </div>

              <!-- Item 2: Unselected -->
              <div class="borrow-item" data-id="eq-2">
                <div class="borrow-item-icon">🍴</div>
                <div class="borrow-item-info">
                  <div class="borrow-item-name">ชุดช้อนส้อมสำรอง</div>
                  <div class="borrow-item-stock">เหลือ 30 ชุด</div>
                </div>
                <div class="borrow-checkbox"></div>
              </div>

              <!-- Item 3: Unselected -->
              <div class="borrow-item" data-id="eq-3">
                <div class="borrow-item-icon">🪑</div>
                <div class="borrow-item-info">
                  <div class="borrow-item-name">เก้าอี้สำหรับเด็ก</div>
                  <div class="borrow-item-stock">เหลือ 3 ตัว</div>
                </div>
                <div class="borrow-checkbox"></div>
              </div>

            </div>
            <div id="equipmentError" class="invalid-feedback">กรุณาเลือกอุปกรณ์ที่ต้องการยืม</div>
          </div>

          <!-- 2. Card: จำนวนที่ต้องการยืม -->
          <div class="card">
            <div class="card-header">
              <span class="icon-badge">#</span>
              <span class="card-title">จำนวนที่ต้องการยืม</span>
            </div>
            <div class="stepper-row">
              <div class="stepper-group">
                <button type="button" id="stepperMinus" class="stepper-circle-btn" disabled>-</button>
                <span id="stepperValue" class="stepper-number">1</span>
                <button type="button" id="stepperPlus" class="stepper-circle-btn">+</button>
              </div>
              <span class="stepper-unit">ชิ้น</span>
            </div>
          </div>

          <!-- 3. Card: ข้อมูลผู้ยืม -->
          <div class="card" id="cardBorrower">
            <div class="card-header">
              <span class="icon-badge">👤</span>
              <span class="card-title">ข้อมูลผู้ยืม</span>
            </div>
            <div class="input-with-icon">
              <span class="input-icon">👤</span>
              <input type="text" id="borrowerInput" class="inner-input" value="65011234 สมชาย ใจดี" placeholder="ชื่อ-นามสกุล หรือรหัสผู้ยืม">
            </div>
            <div id="borrowerError" class="invalid-feedback">กรุณากรอกข้อมูลผู้ยืม</div>
          </div>

          <!-- 4. Card: เวลาที่คาดว่าจะคืน -->
          <div class="card">
            <div class="card-header">
              <span class="icon-badge">🕒</span>
              <span class="card-title">เวลาที่คาดว่าจะคืน</span>
            </div>
            <div class="select-with-icon">
              <span class="input-icon">🕒</span>
              <select id="returnTimeSelect" class="inner-select">
                <option value="30min" selected>ภายใน 30 นาที</option>
                <option value="1hour">ภายใน 1 ชั่วโมง</option>
                <option value="2hour">ภายใน 2 ชั่วโมง</option>
                <option value="endOfDay">ก่อนโรงอาหารปิด (18:00 น.)</option>
              </select>
              <span class="select-chevron">⌄</span>
            </div>
          </div>

          <!-- Submit Button หน้า 2 -->
          <button type="submit" id="btnSubmitBorrow" class="btn-primary-action">
            <span class="btn-icon">✓</span>
            <span>ยืนยันการยืม</span>
          </button>

        </form>

      </section>

      <!-- ===================================================================
           SCREEN 3: หน้าติดตามสถานะ & ประกาศ (ตรงตามรูปภาพ 1)
           =================================================================== -->
      <section id="view-tracking" class="tab-view">
        
        <!-- Navigation Bar หน้า 3 -->
        <header class="nav-bar">
          <button type="button" class="nav-btn" id="btnBackFromTrack" aria-label="ย้อนกลับ">
            ←
          </button>
          <div class="nav-title">ติดตามสถานะ & ประกาศ</div>
          <button type="button" class="nav-btn" id="btnMoreTrack" aria-label="ตัวเลือก">
            ···
          </button>
        </header>

        <!-- 1. Card: ติดตามเรื่อง / การยืมอุปกรณ์ -->
        <div class="card">
          <div class="card-header">
            <span class="icon-badge">🔍</span>
            <span class="card-title">ติดตามเรื่อง / การยืมอุปกรณ์</span>
          </div>
          <div class="search-form-row">
            <div class="search-input-box">
              <span class="search-icon">🔍</span>
              <input type="text" id="ticketSearchInput" class="search-inner-input" placeholder="กรอก Ticket ID (เช่น #104)" value="#EQ-082">
            </div>
            <button type="button" id="btnSearchTicket" class="search-action-btn" aria-label="ค้นหา">
              🔍
            </button>
          </div>
        </div>

        <!-- 2. Card: ผลการค้นหาล่าสุด (ตรงตามรูป 1) -->
        <div class="card">
          <div class="card-header">
            <span class="icon-badge">📋</span>
            <span class="card-title">ผลการค้นหาล่าสุด</span>
          </div>
          
          <div id="searchResultContainer">
            <!-- Ticket Result Card -->
            <div class="ticket-result-card">
              <div class="ticket-left-stripe"></div>
              <div class="ticket-row">
                <span class="ticket-label">รหัสยืม</span>
                <span class="ticket-val-code" id="resTicketCode">#EQ-082</span>
              </div>
              <div class="ticket-row">
                <span class="ticket-label">รายการ</span>
                <span class="ticket-val-name" id="resTicketTitle">ถาดอาหารส่วนกลาง 1 ชิ้น</span>
              </div>
              <div class="ticket-row">
                <span class="ticket-label">สถานะ</span>
                <span class="badge-status-pill warning" id="resTicketStatus">
                  ● กำลังยืม · คืนภายใน 13:00
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Card: ประกาศปรับปรุงโรงอาหาร (ตรงตามรูป 1) -->
        <div class="card">
          <div class="card-header">
            <span class="icon-badge">📢</span>
            <span class="card-title">ประกาศปรับปรุงโรงอาหาร</span>
          </div>
          
          <div class="announcements-stack" id="publicBoardContainer">
            
            <!-- Announcement 1: แก้ไขแล้ว -->
            <div class="announcement-item">
              <div class="ann-top-row">
                <span class="badge-status-pill success">● แก้ไขแล้ว</span>
                <span class="ann-date">04 พ.ย.</span>
              </div>
              <div class="ann-title">ติดตั้งพัดลมระบายอากาศเพิ่ม</div>
              <div class="ann-desc">เพิ่มพัดลมโซน B เรียบร้อย อากาศถ่ายเทดีขึ้นชัดเจน</div>
            </div>

            <!-- Announcement 2: กำลังดำเนินการ -->
            <div class="announcement-item">
              <div class="ann-top-row">
                <span class="badge-status-pill warning">● กำลังดำเนินการ</span>
                <span class="ann-date">02 พ.ย.</span>
              </div>
              <div class="ann-title">ทำความสะอาดจุดล้างจาน</div>
              <div class="ann-desc">ทีมงานเข้าตรวจสอบและปรับปรุงระบบระบายน้ำ โซน A</div>
            </div>

          </div>
        </div>

      </section>

      <!-- ===================================================================
           SCREEN 4: หน้าสำหรับเจ้าหน้าที่ & ร้านค้า (Admin / Staff)
           =================================================================== -->
      <section id="view-admin" class="tab-view">
        
        <header class="nav-bar">
          <button type="button" class="nav-btn" id="btnBackFromAdmin" aria-label="ย้อนกลับ">
            ←
          </button>
          <div class="nav-title">สำหรับเจ้าหน้าที่ & ร้านค้า</div>
          <button type="button" class="nav-btn" id="btnMoreAdmin" aria-label="ตัวเลือก">
            ···
          </button>
        </header>

        <!-- Role Toggle Tabs -->
        <div style="display: flex; gap: 8px; margin-bottom: 12px;">
          <button type="button" class="pill-radio-btn active role-tab-btn" data-role="admin" style="flex: 1; justify-content: center;">
            👑 ผู้บริหาร / Admin
          </button>
          <button type="button" class="pill-radio-btn role-tab-btn" data-role="vendor" style="flex: 1; justify-content: center;">
            🏪 ผู้ประกอบการร้านค้า
          </button>
        </div>

        <!-- Admin View -->
        <div id="adminSection">
          <div class="card">
            <div class="card-header">
              <span class="icon-badge">📈</span>
              <span class="card-title">สถิติภาพรวมโรงอาหาร</span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;" id="adminStatsGrid">
              <!-- Rendered by admin.js -->
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span class="icon-badge">📊</span>
              <span class="card-title">สัดส่วนประเภทปัญหาที่พบ</span>
            </div>
            <div id="categoryBarChart">
              <!-- Rendered by admin.js -->
            </div>
          </div>
        </div>

        <!-- Vendor View -->
        <div id="vendorSection" style="display: none;">
          <div class="card">
            <div class="card-header">
              <span class="icon-badge">🏪</span>
              <span class="card-title">เลือกร้านค้าของคุณ</span>
            </div>
            <div class="custom-select-box">
              <select id="vendorFilterSelect" class="form-select-styled">
                <!-- Rendered by admin.js -->
              </select>
              <span class="select-chevron">⌄</span>
            </div>
          </div>

          <div id="vendorFeedbackContainer"></div>
        </div>

      </section>

    </main>

    <!-- Floating Bottom Navigation Bar (สลับ 3 หน้าจอตาม Mockup สะดวก รวดเร็ว) -->
    <nav class="floating-bottom-nav" aria-label="เมนูหลัก">
      <button type="button" class="floating-nav-item active" data-tab="feedback">
        <span class="floating-nav-icon">💬</span>
        <span>ความเห็น</span>
      </button>
      <button type="button" class="floating-nav-item" data-tab="borrowing">
        <span class="floating-nav-icon">📦</span>
        <span>ยืมอุปกรณ์</span>
      </button>
      <button type="button" class="floating-nav-item" data-tab="tracking">
        <span class="floating-nav-icon">🔍</span>
        <span>ติดตาม</span>
      </button>
      <button type="button" class="floating-nav-item" data-tab="admin">
        <span class="floating-nav-icon">📊</span>
        <span>เจ้าหน้าที่</span>
      </button>
    </nav>

    <!-- Slide Drawer Menu (เปิดผ่านปุ่ม ☰ หรือ ···) -->
    <div id="drawerOverlay" class="drawer-overlay">
      <div class="drawer-content">
        <div class="drawer-header">
          <div class="drawer-title">🍽️ โรงอาหารประสานมิตร</div>
          <button type="button" class="drawer-close" id="btnDrawerClose">✕</button>
        </div>
        <div style="font-size: 11px; color: #b45309; background: #fef3c7; padding: 8px 10px; border-radius: 8px; margin-bottom: 14px;">
          ⚠️ <strong>Frontend Mockup Mode:</strong><br>จำลอง UI ตามรูปภาพ ยังไม่มีการเชื่อมต่อกับ Backend หรือบันทึกจริง
        </div>
        <div class="drawer-menu-list">
          <div class="drawer-item active" data-tab="feedback">
            <span>💬</span>
            <span>หน้า 1: ส่งความคิดเห็น (Screen 1)</span>
          </div>
          <div class="drawer-item" data-tab="borrowing">
            <span>📦</span>
            <span>หน้า 2: ยืมอุปกรณ์ส่วนกลาง (Screen 2)</span>
          </div>
          <div class="drawer-item" data-tab="tracking">
            <span>🔍</span>
            <span>หน้า 3: ติดตามสถานะ & ประกาศ (Screen 3)</span>
          </div>
          <div class="drawer-item" data-tab="admin">
            <span>📊</span>
            <span>หน้า 4: สำหรับเจ้าหน้าที่ & ร้านค้า</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Phone Home Indicator Bar ด้านล่างสุด -->
    <div class="phone-home-indicator"></div>

    <!-- Reusable Modal Dialog -->
    <div id="appModal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal-dialog">
        <div class="modal-header">
          <div id="modalTitle" class="modal-title">แจ้งเตือน</div>
        </div>
        <div id="modalBody" class="modal-body"></div>
        <div class="modal-footer">
          <button type="button" id="modalConfirmBtn" class="btn-primary-action" style="margin-top: 0; height: 42px; font-size: 13px;">
            ตกลง
          </button>
        </div>
      </div>
    </div>

  </div>

  <!-- JavaScript Modules -->
  <script src="js/mock-data.js"></script>
  <script src="js/feedback.js"></script>
  <script src="js/borrowing.js"></script>
  <script src="js/tracking.js"></script>
  <script src="js/admin.js"></script>
  <script src="js/app.js"></script>

</body>
</html>
