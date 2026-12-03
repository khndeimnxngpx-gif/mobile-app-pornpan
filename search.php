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
