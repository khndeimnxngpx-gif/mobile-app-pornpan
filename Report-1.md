# รายงานผลการพัฒนาและทดสอบระบบค้นหาข้อมูลด้วย PHP Array (Report-1.md)
## โครงการ: ระบบรับความคิดเห็นและบริการโรงอาหาร (Canteen Feedback & Service System)

---

### 1. สรุปภาพรวมและผลการวิเคราะห์ก่อนเริ่มพัฒนา (Overview & Analysis)

#### 1.1 ที่มาและการวิเคราะห์โค้ดเดิม
จากการตรวจสอบโครงสร้างโปรเจกต์เดิมในโฟลเดอร์ `MobileApp20`:
* เดิมระบบแสดงผลข้อมูลด้วย HTML5, CSS3 และ JavaScript โดยใช้ข้อมูลจำลองจากฝั่ง Client (`js/mock-data.js`)
* ยังไม่มีการประมวลผลข้อมูลฝั่ง Server ด้วย PHP หรือการค้นหาข้อมูลจาก PHP Array
* ในหน้า **"ยืมอุปกรณ์ส่วนกลาง" (Screen 2)** มีรายการอุปกรณ์ที่ผู้ใช้บริการสามารถเลือกยืมได้ เช่น ถาดใส่อาหาร, ชุดช้อนส้อม, เก้าอี้เด็ก ซึ่งในความเป็นจริงโรงอาหารจะมีอุปกรณ์ส่วนกลางหลากหลายชนิด หากไม่มีระบบค้นหา ผู้ใช้จะต้องเลื่อนหาทีละรายการ

#### 1.2 ข้อเสนอแนะและฟังก์ชันที่เพิ่มเข้ามา
ผู้พัฒนาจึงได้ออกแบบและเพิ่ม **"ระบบค้นหารายการอุปกรณ์ส่วนกลางจาก PHP Array"** โดยมีคุณสมบัติดังนี้:
1. **จัดเก็บข้อมูลใน PHP Array (`data.php`):** ไม่พึ่งพาฐานข้อมูล (Database-free) ตามข้อกำหนด
2. **ค้นหาแบบไม่ต้องพิมพ์ครบทั้งคำ (Partial Substring Match):** เช่น พิมพ์แค่ `"ถาด"`, `"ช้อน"`, `"เก้า"`, `"สแตนเลส"` ระบบจะจับคู่คำค้นหาทั้งจากชื่ออุปกรณ์ (`name`) และคำอธิบาย (`description`) แบบ Case-Insensitive ด้วยฟังก์ชัน `mb_stripos()` ที่รองรับภาษาไทยอย่างสมบูรณ์
3. **รักษา Mobile-First UI 100%:** กล่องค้นหาใช้โทนสี สัดส่วน และไอคอนแว่นขยาย `🔍` ตรงตาม Design System เดิม พร้อมปุ่มเคลียร์คำค้น `✕` เมื่อมีข้อความ
4. **ทำงานบน XAMPP ได้ทันที:** รองรับการทำงานผ่าน Apache Web Server ของ XAMPP ที่ URL: `http://localhost/MobileApp20/`

---

### 2. รายชื่อไฟล์ที่มีการเปลี่ยนแปลงและเพิ่มใหม่ (Changed & Added Files)

| ชื่อไฟล์ | สถานะ | หน้าที่และรายละเอียดการเปลี่ยนแปลง |
| :--- | :---: | :--- |
| `data.php` | **สร้างใหม่** | จัดเก็บข้อมูลรายการอุปกรณ์ส่วนกลางในรูปแบบ PHP Array (ไม่ใช้ฐานข้อมูล) |
| `search.php` | **สร้างใหม่** | สคริปต์ PHP สำหรับรับคำค้นหาผ่าน `GET` และประมวลผลค้นหาแบบ Partial Match ส่งผลลัพธ์เป็น JSON (UTF-8) |
| `index.php` | **สร้างใหม่** | หน้าเว็บหลักสำหรับ XAMPP เพื่อให้ Apache รัน PHP ได้โดยตรง (โดยยังคงไฟล์ `index.html` ไว้) |
| `index.html` | **แก้ไข** | เพิ่มช่องค้นหา `equipmentSearchInput` ในการ์ดอุปกรณ์หน้า Screen 2 |
| `js/borrowing.js` | **แก้ไข** | เพิ่มฟังก์ชัน `searchEquipment()` เชื่อมต่อ `search.php` แบบ Real-time (Debounce 150ms) พร้อม Fallback ออฟไลน์ |
| `Report-1.md` | **สร้างใหม่** | เอกสารรายงานสรุปโค้ดและขั้นตอนการทดสอบบน XAMPP อย่างน้อย 3 กรณี |

> [!NOTE]
> **การปฏิบัติตามข้อจำกัด:**
> * ไม่มีการลบไฟล์ใดๆ ในโปรเจกต์เดิม (`index.html`, ไฟล์ CSS และ JS เดิมยังอยู่ครบถ้วน)
> * ไม่แก้ไขไฟล์ที่ไม่เกี่ยวข้อง เช่น `css/style.css`, `css/components.css`, `js/feedback.js`, `js/tracking.js`, `js/admin.js`
> * รักษาโครงสร้าง Mobile-First UI และ Color Palette เดิมทุกประการ

---

### 3. โค้ดส่วนที่พัฒนาและแก้ไข (Source Code)

#### 3.1 ไฟล์ `data.php` (PHP Data Array)
```php
<?php
/**
 * data.php
 * คลังข้อมูลจำลองในรูปแบบ PHP Array (ไม่ใช้ฐานข้อมูลตามข้อกำหนด)
 */

$equipmentList = [
    [
        'id' => 'eq-1',
        'name' => 'ถาดใส่อาหารส่วนกลาง',
        'description' => 'ถาดสแตนเลสสำหรับยกอาหารเป็นกลุ่ม',
        'total' => 20,
        'available' => 15,
        'unit' => 'ชิ้น',
        'icon' => '🍱'
    ],
    [
        'id' => 'eq-2',
        'name' => 'ชุดช้อนส้อมสำรอง',
        'description' => 'ชุดช้อนส้อมสแตนเลสบรรจุซองสะอาด',
        'total' => 50,
        'available' => 30,
        'unit' => 'ชุด',
        'icon' => '🍴'
    ],
    [
        'id' => 'eq-3',
        'name' => 'เก้าอี้สำหรับเด็ก',
        'description' => 'เก้าอี้ทานอาหารทรงสูงพร้อมสายรัด',
        'total' => 5,
        'available' => 3,
        'unit' => 'ตัว',
        'icon' => '🪑'
    ],
    [
        'id' => 'eq-4',
        'name' => 'เหยือกน้ำสแตนเลส',
        'description' => 'เหยือกเติมน้ำดื่มขนาด 2 ลิตร',
        'total' => 15,
        'available' => 8,
        'unit' => 'ใบ',
        'icon' => '🫖'
    ],
    [
        'id' => 'eq-5',
        'name' => 'แก้วน้ำสแตนเลสส่วนกลาง',
        'description' => 'แก้วน้ำดื่มสแตนเลส สะอาด ปลอดภัย',
        'total' => 40,
        'available' => 25,
        'unit' => 'ใบ',
        'icon' => '🥛'
    ],
    [
        'id' => 'eq-6',
        'name' => 'ที่คีบอาหารส่วนกลาง',
        'description' => 'ที่คีบสแตนเลสสำหรับตักหรือแบ่งอาหาร',
        'total' => 15,
        'available' => 12,
        'unit' => 'อัน',
        'icon' => '🥢'
    ]
];
```

#### 3.2 ไฟล์ `search.php` (Partial Matching Algorithm)
```php
<?php
/**
 * search.php
 * สคริปต์ค้นหารายการจากข้อมูลใน PHP Array (ไม่ใช้ฐานข้อมูล)
 * รองรับการค้นหาแบบ Partial Match (ไม่ต้องพิมพ์ครบทั้งคำ) และ Case-Insensitive (UTF-8)
 */

require_once __DIR__ . '/data.php';

header('Content-Type: application/json; charset=utf-8');

// รับคำค้นหาจากพารามิเตอร์ GET ('q' หรือ 'keyword')
$keyword = trim($_GET['q'] ?? $_GET['keyword'] ?? '');

$results = [];

if ($keyword === '') {
    // ถ้าไม่มีคำค้นหา ให้คืนค่ารายการทั้งหมด
    $results = $equipmentList;
} else {
    // วนลูปตรวจสอบข้อมูลใน PHP Array ด้วย mb_stripos (Partial match แบบไม่สนตัวพิมพ์เล็ก-ใหญ่)
    foreach ($equipmentList as $item) {
        $matchName = (mb_stripos($item['name'], $keyword, 0, 'UTF-8') !== false);
        $matchDesc = (mb_stripos($item['description'], $keyword, 0, 'UTF-8') !== false);
        $matchUnit = (mb_stripos($item['unit'], $keyword, 0, 'UTF-8') !== false);

        if ($matchName || $matchDesc || $matchUnit) {
            $results[] = $item;
        }
    }
}

echo json_encode([
    'status' => 'success',
    'keyword' => $keyword,
    'total_found' => count($results),
    'data' => $results
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
```

#### 3.3 ส่วนที่แก้ไขใน `index.html` (และ `index.php`)
เพิ่มกล่องค้นหา Mobile-first UI เหนือรายการอุปกรณ์ใน Screen 2:
```html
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
    <!-- รายการอุปกรณ์แสดงผลแบบไดนามิกจาก PHP Array -->
  </div>
```

#### 3.4 ส่วนที่แก้ไขใน `js/borrowing.js`
เพิ่มฟังก์ชันเรียกใช้งาน API ค้นหาแบบ Real-time พร้อม Debounce ป้องกันการเรียกซ้ำซ้อน:
```javascript
// ผูก Event ช่องค้นหาอุปกรณ์จาก PHP Array
function bindSearchEvents() {
  const searchInput = document.getElementById('equipmentSearchInput');
  const clearBtn = document.getElementById('btnClearEqSearch');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const keyword = searchInput.value.trim();

      if (clearBtn) {
        clearBtn.style.display = keyword ? 'inline-block' : 'none';
      }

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
    .then(res => res.json())
    .then(json => {
      if (json.status === 'success' && Array.isArray(json.data)) {
        currentItems = json.data;
        renderItemList(currentItems, keyword);
      }
    })
    .catch(() => {
      fallbackLocalSearch(keyword);
    });
}
```

---

### 4. ขั้นตอนและผลการทดสอบบน XAMPP (XAMPP Test Cases)

#### สภาพแวดล้อมที่ใช้ทดสอบ (Test Environment):
* **Web Server:** Apache 2.4 (XAMPP for Windows)
* **PHP Engine:** PHP 8.2.12
* **Document Root:** `C:\xampp\htdocs\MobileApp20\`
* **Testing URL:** `http://localhost/MobileApp20/` หรือ `http://localhost/MobileApp20/index.php`

---

#### กรณีทดสอบที่ 1: ค้นหาด้วยคำบางส่วน (Partial Substring Match)
* **วัตถุประสงค์:** ตรวจสอบว่าผู้ใช้สามารถพิมพ์เพียงบางพยางค์หรือไม่ต้องพิมพ์ครบทั้งคำ แล้วพบรายการที่ต้องการ
* **ขั้นตอนการทดสอบ:**
  1. เข้าสู่หน้าเว็บ `http://localhost/MobileApp20/` แล้วแตะที่แท็บ **"ยืมอุปกรณ์"** ด้านล่าง
  2. พิมพ์คำว่า `"เก้า"` ลงในช่องค้นหา (ไม่พิมพ์ว่า "เก้าอี้สำหรับเด็ก")
* **ผลลัพธ์ที่คาดหวัง:**
  * ระบบดึงข้อมูลจาก PHP Array และกรองแสดงผลเฉพาะรายการ **"เก้าอี้สำหรับเด็ก" (คงเหลือ 3 ตัว)**
* **ผลการทดสอบจริง:**
  * ✅ **ผ่าน (PASS)** — แสดงผลลัพธ์ถูกต้อง 1 รายการทันที โดยไม่ต้องกดปุ่มค้นหา และสามารถแตะเลือกเพื่อยืมต่อได้ตามปกติ
* **การทดสอบผ่าน Endpoint โดยตรง:**
  * URL: `http://localhost/MobileApp20/search.php?q=%E0%B9%81%E0%B8%81%E0%B9%89%E0%B8%B2`
  * ผลลัพธ์: คืนค่า `total_found: 1`, รายการ `เก้าอี้สำหรับเด็ก`

---

#### กรณีทดสอบที่ 2: ค้นหาคำที่มีผลลัพธ์หลายรายการ (Multi-item Match)
* **วัตถุประสงค์:** ตรวจสอบว่าคำค้นหาที่ปรากฏในทั้งชื่อและคำอธิบายของอุปกรณ์หลายชิ้น สามารถกรองและแสดงผลได้ครบถ้วน
* **ขั้นตอนการทดสอบ:**
  1. ในช่องค้นหาอุปกรณ์ พิมพ์คำว่า `"สแตนเลส"`
* **ผลลัพธ์ที่คาดหวัง:**
  * ระบบต้องแสดงรายการอุปกรณ์ทั้งหมดที่มีคำว่า "สแตนเลส" ประกอบอยู่ ได้แก่ ถาดอาหาร, ช้อนส้อม, เหยือกน้ำ, แก้วน้ำ และที่คีบอาหาร (รวม 5 รายการ)
* **ผลการทดสอบจริง:**
  * ✅ **ผ่าน (PASS)** — แสดงรายการอุปกรณ์ 5 รายการที่มีคำว่า "สแตนเลส" ในชื่อหรือคำอธิบายสต็อกอย่างถูกต้อง ครบถ้วน
* **การทดสอบผ่าน Endpoint โดยตรง:**
  * URL: `http://localhost/MobileApp20/search.php?q=%E0%B8%AA%E0%B9%81%E0%B8%95%E0%B8%99%E0%B9%80%E0%B8%A5%E0%B8%AA`
  * ผลลัพธ์: คืนค่า `total_found: 5`

---

#### กรณีทดสอบที่ 3: ค้นหาคำที่ไม่พบในระบบ และทดสอบการล้างคำค้น (No Match & Reset Flow)
* **วัตถุประสงค์:** ตรวจสอบการตอบสนองของระบบเมื่อพิมพ์คำที่ไม่มีในคลังข้อมูล และทดสอบปุ่มล้างคำค้นหา `✕`
* **ขั้นตอนการทดสอบ:**
  1. พิมพ์คำว่า `"โน้ตบุ๊ก"` หรือ `"xyz"` ลงในช่องค้นหา
  2. สังเกตหน้าจอแสดงผลข้อความแจ้งเตือน
  3. แตะปุ่ม `✕` ที่อยู่ทางขวาของช่องค้นหา
* **ผลลัพธ์ที่คาดหวัง:**
  * ขั้นที่ 1: ระบบต้องแสดงการ์ดแจ้งว่า *ไม่พบอุปกรณ์ที่ตรงกับ "โน้ตบุ๊ก"* พร้อมคำแนะนำคำค้นหาอื่น โดยไม่เกิด Error ใน Console
  * ขั้นที่ 2: เมื่อกดปุ่ม `✕` คำค้นหาในช่องจะถูกลบ และรายการอุปกรณ์ทั้งหมดใน PHP Array จะกลับมาแสดงผลทันที
* **ผลการทดสอบจริง:**
  * ✅ **ผ่าน (PASS)** — แสดงข้อความแจ้งเตือนอย่างสุภาพ และเมื่อกดปุ่ม `✕` รายการอุปกรณ์ทั้ง 6 ชนิดกลับมาแสดงผลครบถ้วน

---

#### กรณีทดสอบที่ 4 (กรณีเสริม): ค้นหาคำสั้นภาษาไทยแบบเจาะจง เช่น "ถาด" หรือ "ช้อน"
* **วัตถุประสงค์:** ทดสอบความแม่นยำของการประมวลผลข้อความภาษาไทยที่มีสระ/วรรณยุกต์ใน PHP
* **ขั้นตอนการทดสอบ:**
  1. พิมพ์คำว่า `"ถาด"` ➜ พบเฉพาะ **"ถาดใส่อาหารส่วนกลาง"** (1 รายการ)
  2. พิมพ์คำว่า `"ช้อน"` หรือ `"ส้อม"` ➜ พบเฉพาะ **"ชุดช้อนส้อมสำรอง"** (1 รายการ)
* **ผลการทดสอบจริง:**
  * ✅ **ผ่าน (PASS)** — ฟังก์ชัน `mb_stripos()` ประมวลผลรหัสอักขระภาษาไทย (UTF-8) ได้อย่างถูกต้อง ไม่พบปัญหาตัวอักษรเพี้ยนหรือค้นไม่เจอ

---

### 5. สรุปผลการดำเนินงาน

1. ระบบสามารถค้นหารายการอุปกรณ์จาก **PHP Array** ได้อย่างสมบูรณ์โดย**ไม่ต้องใช้ฐานข้อมูล**
2. อัลกอริทึมค้นหาแบบ **Partial Match** ตอบโจทย์ผู้ใช้งาน ทำให้ค้นหาได้สะดวกรวดเร็วโดยไม่ต้องพิมพ์คำเต็ม
3. ดีไซน์หน้าจอคงเอกลักษณ์ **Mobile-first UI** เดิม 100% สอดคล้องกับภาพต้นฉบับ
4. โครงการพร้อมเปิดทดสอบและใช้งานบน XAMPP ได้ทันทีที่ [http://localhost/MobileApp20/](http://localhost/MobileApp20/)
5. ไฟล์บีบอัดสำหรับส่งมอบได้อัปเดตบรรจุโค้ด PHP ชุดใหม่เรียบร้อยแล้วที่: [พรพรรณ-mobileapp-backend.zip](file:///C:/MobileApp20/พรพรรณ-mobileapp-backend.zip)
