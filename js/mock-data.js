/**
 * mock-data.js
 * ข้อมูลจำลองสำหรับระบบรับความคิดเห็นและบริการโรงอาหาร (Frontend Prototype)
 * *************************************************************************
 * หมายเหตุสำคัญ: ข้อมูลทั้งหมดในไฟล์นี้เป็นข้อมูลจำลองเพื่อใช้ทดสอบการทำงานของ UI
 * ยังไม่มีการเชื่อมต่อกับระบบ Backend, PHP หรือฐานข้อมูลจริงตามข้อกำหนด
 * *************************************************************************
 */

const MOCK_DATA = {
  // ข้อมูลร้านค้าในโรงอาหาร
  vendors: [
    { id: 'all', name: 'ภาพรวมโรงอาหาร (ไม่ระบุร้านค้า)', zone: 'ส่วนกลาง' },
    { id: 'v1', name: 'ร้านที่ 1: ร้านข้าวแกงป้าพร', zone: 'โซน A', rating: 4.3, issuesCount: 6 },
    { id: 'v2', name: 'ร้านที่ 2: ก๋วยเตี๋ยวนายฮวด', zone: 'โซน A', rating: 4.6, issuesCount: 2 },
    { id: 'v3', name: 'ร้านที่ 3: ข้าวมันไก่นายเอก', zone: 'โซน B', rating: 3.9, issuesCount: 8 },
    { id: 'v4', name: 'ร้านที่ 4: เครื่องดื่มและเบเกอรี่ป้าใจ', zone: 'โซน B', rating: 4.8, issuesCount: 1 },
    { id: 'v5', name: 'ร้านที่ 5: อาหารตามสั่งป้าสมร', zone: 'โซน C', rating: 3.7, issuesCount: 11 },
    { id: 'v6', name: 'ร้านที่ 6: ผลไม้สดและน้ำปั่นน้องกานต์', zone: 'โซน C', rating: 4.5, issuesCount: 3 }
  ],

  // หมวดหมู่ปัญหาหลัก (Radio chips)
  primaryCategories: [
    { id: 'cleanliness', label: 'ความสะอาด', icon: '🧹' },
    { id: 'taste', label: 'รสชาติ/คุณภาพ', icon: '🍲' },
    { id: 'service', label: 'การบริการ', icon: '🤝' },
    { id: 'price', label: 'ราคา/ปริมาณ', icon: '🏷️' }
  ],

  // หมวดหมู่ปัญหาเพิ่มเติม (Dropdown)
  additionalCategories: [
    { id: 'hygiene', label: 'สุขอนามัยของผู้ปรุงอาหาร' },
    { id: 'environment', label: 'บรรยากาศและเสียงรบกวน' },
    { id: 'queue', label: 'ระบบคิวและความรวดเร็ว' },
    { id: 'equipment', label: 'อุปกรณ์ส่วนกลางชำรุด' },
    { id: 'other', label: 'เรื่องอื่นๆ' }
  ],

  // รายการอุปกรณ์ส่วนกลางสำหรับยืม
  equipmentList: [
    {
      id: 'eq-1',
      name: 'ถาดใส่อาหารส่วนกลาง',
      description: 'ถาดสแตนเลสสำหรับยกอาหารเป็นกลุ่ม',
      total: 20,
      available: 15,
      unit: 'ชิ้น',
      icon: '🍱'
    },
    {
      id: 'eq-2',
      name: 'ชุดช้อนส้อมสำรอง',
      description: 'ชุดช้อนส้อมสแตนเลสบรรจุซองสะอาด',
      total: 50,
      available: 30,
      unit: 'ชุด',
      icon: '🍴'
    },
    {
      id: 'eq-3',
      name: 'เก้าอี้สำหรับเด็กเล็ก',
      description: 'เก้าอี้ทานอาหารทรงสูงพร้อมสายรัด',
      total: 5,
      available: 3,
      unit: 'ตัว',
      icon: '🪑'
    },
    {
      id: 'eq-4',
      name: 'เหยือกน้ำสแตนเลส',
      description: 'เหยือกเติมน้ำดื่มขนาด 2 ลิตร',
      total: 15,
      available: 8,
      unit: 'ใบ',
      icon: '🫖'
    }
  ],

  // ตัวเลือกเวลาที่คาดว่าจะคืน
  returnTimeOptions: [
    { value: '30min', label: 'ภายใน 30 นาที' },
    { value: '1hour', label: 'ภายใน 1 ชั่วโมง' },
    { value: '2hour', label: 'ภายใน 2 ชั่วโมง' },
    { value: 'endOfDay', label: 'ก่อนโรงอาหารปิด (18:00 น.)' }
  ],

  // รายการข้อร้องเรียนและตั๋วยืมจำลอง (สำหรับติดตามสถานะ)
  tickets: [
    {
      id: '#EQ-082',
      type: 'equipment',
      title: 'ยืมถาดใส่อาหารส่วนกลาง (1 ชิ้น)',
      borrower: '65011234 สมชาย ใจดี',
      item: 'ถาดใส่อาหารส่วนกลาง',
      quantity: 1,
      createdAt: 'วันนี้, 12:15 น.',
      expectedReturn: 'ภายใน 13:00 น.',
      status: 'in_progress', // 'pending', 'in_progress', 'completed'
      statusLabel: 'กำลังยืม',
      statusColor: 'warning',
      notes: 'แสดง Ticket แก่เจ้าหน้าที่จุดบริการเพื่อคืนอุปกรณ์'
    },
    {
      id: '#FB-104',
      type: 'feedback',
      title: 'ข้อติชม: ช้อนส้อมไม่สะอาดบริเวณตู้ฆ่าเชื้อ',
      category: 'ความสะอาด',
      vendorName: 'ภาพรวมโรงอาหาร (ไม่ระบุร้านค้า)',
      rating: 2,
      createdAt: '11 พ.ย. 2026, 12:45 น.',
      status: 'in_progress',
      statusLabel: 'กำลังดำเนินการ',
      statusColor: 'warning',
      notes: 'เจ้าหน้าที่แม่บ้านกำลังเข้าตรวจสอบและทำความสะอาดตู้ฆ่าเชื้อรอบบ่าย'
    },
    {
      id: '#FB-101',
      type: 'feedback',
      title: 'ข้อเสนอแนะ: ติดตั้งพัดลมระบายอากาศโซน B เพิ่ม',
      category: 'บรรยากาศและเสียงรบกวน',
      vendorName: 'ภาพรวมโรงอาหาร (ไม่ระบุร้านค้า)',
      rating: 3,
      createdAt: '03 พ.ย. 2026, 11:30 น.',
      status: 'completed',
      statusLabel: 'แก้ไขเรียบร้อยแล้ว',
      statusColor: 'success',
      notes: 'ฝ่ายอาคารสถานที่ได้ติดตั้งพัดลมระบายอากาศเพิ่มเติม 4 ตัวเรียบร้อยแล้ว'
    },
    {
      id: '#EQ-079',
      type: 'equipment',
      title: 'ยืมเก้าอี้สำหรับเด็ก (1 ตัว)',
      borrower: 'อาจารย์สุดา รักเรียน',
      item: 'เก้าอี้สำหรับเด็กเล็ก',
      quantity: 1,
      createdAt: '10 พ.ย. 2026, 12:00 น.',
      expectedReturn: '13:00 น.',
      status: 'completed',
      statusLabel: 'คืนเรียบร้อยแล้ว',
      statusColor: 'success',
      notes: 'ส่งคืนสภาพสมบูรณ์เมื่อ 10 พ.ย. 12:48 น.'
    },
    {
      id: '#FB-108',
      type: 'feedback',
      title: 'ชื่นชม: ร้านข้าวมันไก่บริการรวดเร็วและเป็นกันเอง',
      category: 'การบริการ',
      vendorName: 'ร้านที่ 3: ข้าวมันไก่นายเอก',
      rating: 5,
      createdAt: 'วันนี้, 11:50 น.',
      status: 'received',
      statusLabel: 'รับเรื่องแล้ว',
      statusColor: 'info',
      notes: 'ระบบส่งต่อคำชื่นชมไปยังร้านค้าเรียบร้อยแล้ว'
    }
  ],

  // กระดานประกาศสาธารณะ (Public Board)
  publicAnnouncements: [
    {
      id: 'ann-1',
      badge: 'แก้ไขแล้ว',
      badgeColor: 'success',
      date: '04 พ.ย. 2026',
      title: 'ติดตั้งพัดลมระบายอากาศเพิ่มในโซน B เรียบร้อยแล้ว',
      details: 'ตามที่ได้รับข้อร้องเรียนเรื่องอากาศอบอ้าวช่วงพักเที่ยง ฝ่ายอาคารได้ดำเนินการติดตั้งพัดลมติดผนังเพิ่ม 4 ตัว เพื่อการหมุนเวียนอากาศที่ดีขึ้น',
      category: 'สิ่งอำนวยความสะดวก',
      likes: 42
    },
    {
      id: 'ann-2',
      badge: 'แก้ไขแล้ว',
      badgeColor: 'success',
      date: '02 พ.ย. 2026',
      title: 'เปลี่ยนก๊อกน้ำอ่างล้างมือและเติมสบู่เหลวทุกจุด',
      details: 'ดำเนินการซ่อมก๊อกน้ำรั่วบริเวณอ่างล้างมือฝั่งทางเข้า และจัดรอบการตรวจเช็คเติมสบู่เหลววันละ 3 รอบ',
      category: 'สุขอนามัยและความสะอาด',
      likes: 29
    },
    {
      id: 'ann-3',
      badge: 'กำลังดำเนินการ',
      badgeColor: 'warning',
      date: '10 พ.ย. 2026',
      title: 'สุ่มตรวจราคาและปริมาณอาหารตามสั่ง',
      details: 'คณะกรรมการตรวจสุขอนามัยและราคากำลังเข้าตรวจสอบขนาดภาชนะและราคากลาง เพื่อให้สอดคล้องกับมาตรฐานของโรงอาหาร',
      category: 'ราคา/ปริมาณ',
      likes: 67
    }
  ],

  // ข้อมูลสถิติเชิงลึกสำหรับ Admin Dashboard
  adminStats: {
    totalFeedbacks: 48,
    averageRating: 4.2,
    resolvedCount: 41,
    inProgressCount: 7,
    activeBorrowing: 3,
    categoriesDistribution: [
      { category: 'ความสะอาด', count: 18, percent: 38 },
      { category: 'รสชาติ/คุณภาพ', count: 12, percent: 25 },
      { category: 'การบริการ', count: 9, percent: 19 },
      { category: 'ราคา/ปริมาณ', count: 6, percent: 12 },
      { category: 'อื่นๆ', count: 3, percent: 6 }
    ]
  }
};
