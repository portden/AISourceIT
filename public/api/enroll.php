<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody ?: '', true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

// Honeypot field for spam protection
if (!empty($data['website'])) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'delivery' => 'ignored']);
    exit;
}

function clean_header_value(string $value): string {
    return trim(str_replace(["\r", "\n", "%0a", "%0d", "%0A", "%0D"], ' ', $value));
}

function clean_body_line(string $value): string {
    return trim(str_replace(["\r\n", "\r", "\n"], ' ', $value));
}

$name = clean_body_line((string)($data['name'] ?? ''));
$email = clean_header_value((string)($data['email'] ?? ''));
$phone = clean_body_line((string)($data['phone'] ?? ''));
$courseTitle = clean_body_line((string)($data['courseTitle'] ?? ''));
$lang = ($data['lang'] ?? 'uk') === 'ru' ? 'ru' : 'uk';

if (mb_strlen($name, 'UTF-8') < 2 || mb_strlen($name, 'UTF-8') > 120) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid name']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid email']);
    exit;
}

$phoneDigits = preg_replace('/\D+/', '', $phone) ?? '';
if (strlen($phoneDigits) < 9 || strlen($phoneDigits) > 16 || !preg_match('/^\+?[\d\s().-]+$/', $phone)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid phone']);
    exit;
}

if ($courseTitle === '') {
    $courseTitle = 'AI SOURCE iT';
}

$adminEmail = 'info@sourceit.com.ua';
$adminSenderEmail = 'ai@sourceit.com.ua';
$clientSenderEmail = 'info@sourceit.com.ua';

// 1) Admin notification email (exact requested template)
$adminSubject = $lang === 'ru'
    ? "Заявка на курс \"{$courseTitle}\" — {$name}"
    : "Заявка на курс «{$courseTitle}» — {$name}";

$adminBody = "Name: {$name}\nEmail: {$email}\nPhone: {$phone}\n";

$adminHeaders = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    "From: SOURCE iT AI <{$adminSenderEmail}>",
    "Reply-To: {$email}",
    'X-Mailer: PHP/' . phpversion(),
]);

// 2) Client confirmation email (exact requested template)
$clientSubject = $lang === 'ru'
    ? "Вы оставили заявку на курс \"{$courseTitle}\" — SOURCE iT"
    : "Ви залишили заявку на курс «{$courseTitle}» — SOURCE iT";

$clientBody = $lang === 'ru'
    ? "Добрый день, {$name}!\nВы оставили заявку на курс \"{$courseTitle}\"\nЕсли вы правильно ввели свой номер телефона, то свяжемся с вами очень скоро!\n"
    : "Добрий день, {$name}!\nВи залишили заявку на курс «{$courseTitle}»\nЯкщо ви правильно ввели свій номер телефону, то зв'яжемося з вами дуже скоро!\n";

$clientHeaders = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    "From: SOURCE iT AI <{$clientSenderEmail}>",
    "Reply-To: {$adminEmail}",
    'X-Mailer: PHP/' . phpversion(),
]);

$sendMailSafe = static function (string $to, string $subject, string $body, string $headers, string $envelopeFrom): bool {
    $encodedSubj = '=?UTF-8?B?' . base64_encode(clean_header_value($subject)) . '?=';
    if (@mail($to, $encodedSubj, $body, $headers, "-f{$envelopeFrom}")) {
        return true;
    }
    return @mail($to, $encodedSubj, $body, $headers);
};

$adminSent = $sendMailSafe($adminEmail, $adminSubject, $adminBody, $adminHeaders, $adminSenderEmail);
$clientSent = $sendMailSafe($email, $clientSubject, $clientBody, $clientHeaders, $clientSenderEmail);

if (!$adminSent || !$clientSent) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Mail delivery failed on server',
        'adminSent' => $adminSent,
        'clientSent' => $clientSent,
    ]);
    exit;
}

echo json_encode([
    'ok' => true,
    'delivery' => 'php_mail',
]);
