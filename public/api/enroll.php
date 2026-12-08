<?php
header('Content-Type: application/json; charset=UTF-8');

function send_status($code) {
    if (function_exists('http_response_code')) {
        http_response_code($code);
        return;
    }
    if ($code === 400) {
        header('HTTP/1.1 400 Bad Request');
    } elseif ($code === 405) {
        header('HTTP/1.1 405 Method Not Allowed');
    } elseif ($code === 500) {
        header('HTTP/1.1 500 Internal Server Error');
    }
}

$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : 'GET';
if ($method !== 'POST') {
    send_status(405);
    echo json_encode(array('ok' => false, 'error' => 'Method not allowed'));
    exit;
}

$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody ? $rawBody : '', true);

if (!is_array($data)) {
    send_status(400);
    echo json_encode(array('ok' => false, 'error' => 'Invalid JSON payload'));
    exit;
}

// Honeypot field for spam protection
if (!empty($data['website'])) {
    send_status(200);
    echo json_encode(array('ok' => true, 'delivery' => 'ignored'));
    exit;
}

function clean_header_value($value) {
    return trim(str_replace(array("\r", "\n", "%0a", "%0d", "%0A", "%0D"), ' ', (string)$value));
}

function clean_body_line($value) {
    return trim(str_replace(array("\r\n", "\r", "\n"), ' ', (string)$value));
}

function utf8_len($value) {
    if (function_exists('mb_strlen')) {
        return mb_strlen($value, 'UTF-8');
    }
    return strlen($value);
}

function encode_mime_subject($subject) {
    $clean = clean_header_value($subject);
    if ($clean === '') {
        return '';
    }
    if (!preg_match('/[^\x20-\x7E]/', $clean)) {
        return $clean;
    }
    $chars = preg_split('//u', $clean, -1, PREG_SPLIT_NO_EMPTY);
    if (!is_array($chars)) {
        return '=?UTF-8?B?' . base64_encode($clean) . '?=';
    }
    $chunks = array();
    $current = '';
    foreach ($chars as $ch) {
        if (strlen($current . $ch) > 42) {
            $chunks[] = '=?UTF-8?B?' . base64_encode($current) . '?=';
            $current = $ch;
        } else {
            $current .= $ch;
        }
    }
    if ($current !== '') {
        $chunks[] = '=?UTF-8?B?' . base64_encode($current) . '?=';
    }
    return implode("\r\n ", $chunks);
}

$name = clean_body_line(isset($data['name']) ? $data['name'] : '');
$email = clean_header_value(isset($data['email']) ? $data['email'] : '');
$phone = clean_body_line(isset($data['phone']) ? $data['phone'] : '');
$courseTitle = clean_body_line(isset($data['courseTitle']) ? $data['courseTitle'] : '');
$comment = clean_body_line(isset($data['comment']) ? $data['comment'] : '');
$lang = (isset($data['lang']) && $data['lang'] === 'ru') ? 'ru' : 'uk';

if (utf8_len($name) < 2 || utf8_len($name) > 120) {
    send_status(400);
    echo json_encode(array('ok' => false, 'error' => 'Invalid name'));
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    send_status(400);
    echo json_encode(array('ok' => false, 'error' => 'Invalid email'));
    exit;
}

$phoneDigits = preg_replace('/\D+/', '', $phone);
if (!is_string($phoneDigits)) {
    $phoneDigits = '';
}
if (strlen($phoneDigits) < 9 || strlen($phoneDigits) > 16 || !preg_match('/^\+?[\d\s().-]+$/', $phone)) {
    send_status(400);
    echo json_encode(array('ok' => false, 'error' => 'Invalid phone'));
    exit;
}

if ($courseTitle === '') {
    $courseTitle = 'AI SOURCE iT';
}

$adminEmail = 'info@sourceit.com.ua';
$adminSenderEmail = 'ai@sourceit.com.ua';
$clientSenderEmail = 'info@sourceit.com.ua';

function build_mail_headers($fromEmail, $replyToEmail) {
    $headers = array(
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        'From: SOURCE iT AI <' . $fromEmail . '>',
    );
    if ($replyToEmail && strtolower($replyToEmail) !== strtolower($fromEmail)) {
        $headers[] = 'Reply-To: ' . $replyToEmail;
    }
    $headers[] = 'X-Mailer: PHP/' . phpversion();
    return implode("\r\n", $headers);
}

function send_mail_safe($to, $subject, $body, $fromEmail, $replyToEmail, $fallbackEnvelopeFrom) {
    $encodedSubj = encode_mime_subject($subject);
    $encodedBody = rtrim(chunk_split(base64_encode($body)));
    $headers = build_mail_headers($fromEmail, $replyToEmail);

    if (@mail($to, $encodedSubj, $encodedBody, $headers)) {
        return true;
    }
    if (@mail($to, $encodedSubj, $encodedBody, $headers, '-f' . $fromEmail)) {
        return true;
    }
    if ($fallbackEnvelopeFrom && $fallbackEnvelopeFrom !== $fromEmail) {
        if (@mail($to, $encodedSubj, $encodedBody, $headers, '-f' . $fallbackEnvelopeFrom)) {
            return true;
        }
    }
    return false;
}

// 1) Admin notification email (exact requested template + Курс line)
$adminSubject = ($lang === 'ru')
    ? 'Заявка на курс "' . $courseTitle . '" — ' . $name
    : 'Заявка на курс «' . $courseTitle . '» — ' . $name;

$adminBody = "Name: {$name}\r\nEmail: {$email}\r\nPhone: {$phone}\r\nКурс: {$courseTitle}\r\n";
if ($comment !== '') {
    $adminBody .= "Коментар: {$comment}\r\n";
}

// 2) Client confirmation email (exact requested template)
$clientSubject = ($lang === 'ru')
    ? 'Вы оставили заявку на курс "' . $courseTitle . '" — SOURCE iT'
    : 'Ви залишили заявку на курс «' . $courseTitle . '» — SOURCE iT';

$clientBody = ($lang === 'ru')
    ? "Добрый день, {$name}!\r\nВы оставили заявку на курс \"{$courseTitle}\"\r\nЕсли вы правильно ввели свой номер телефона, то свяжемся с вами очень скоро!\r\n"
    : "Добрий день, {$name}!\r\nВи залишили заявку на курс «{$courseTitle}»\r\nЯкщо ви правильно ввели свій номер телефону, то зв'яжемося з вами дуже скоро!\r\n";

$adminSent = send_mail_safe($adminEmail, $adminSubject, $adminBody, $adminSenderEmail, $email, $clientSenderEmail);
usleep(200000);
$clientSent = send_mail_safe($email, $clientSubject, $clientBody, $clientSenderEmail, $adminEmail, null);

if (!$adminSent || !$clientSent) {
    send_status(500);
    echo json_encode(array(
        'ok' => false,
        'error' => 'Mail delivery failed on server',
        'adminSent' => $adminSent,
        'clientSent' => $clientSent,
    ));
    exit;
}

echo json_encode(array(
    'ok' => true,
    'delivery' => 'php_mail',
    'adminSent' => $adminSent,
    'clientSent' => $clientSent,
));
