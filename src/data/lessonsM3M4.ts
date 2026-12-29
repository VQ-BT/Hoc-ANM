import { LessonItem } from '../types/curriculum';

export const LESSONS_M3_M4: Record<string, LessonItem> = {
  'm3-b1': {
    id: 'm3-b1',
    moduleId: 'm3',
    lessonCode: 'Bài 3.1',
    title: 'Biểu diễn Dữ liệu Máy tính (Bit, Byte, Nhị phân, Hex, ASCII & Unicode)',
    periods: 2,
    schedule: '06/02 – 09/02/2027',
    pdfPages: 'Trang 38–40',
    sources:
      'Lộ Trình Học An Ninh Mạng Cho Người Mới, Deepstrike: What Is a Homoglyph Attack? Unicode Spoofing (2026), Computer Networks (5th Ed.)',
    summary:
      'Hiểu bản chất Bit/Byte, quy đổi nhanh giữa hệ Nhị phân – Thập phân – Hexadecimal, nhận diện tệp giả mạo qua Magic Bytes, phân biệt ASCII/Unicode (UTF-8, Punycode) và rủi ro Homoglyph/IDN Spoofing cùng Base64 Encoding.',
    objectives: [
      'Hiểu rõ bản chất biểu diễn dữ liệu trong máy tính: mọi con số, văn bản, hình ảnh đều được quy về Bit (0/1) và Byte (8 bit).',
      'Quy đổi thành thạo giữa các hệ cơ số dùng hằng ngày trong An ninh mạng: Nhị phân (Binary), Thập phân (Decimal) và Thập lục phân (Hexadecimal).',
      'Phân biệt chuẩn xác bảng mã ASCII và Unicode (UTF-8 / Punycode) trong lưu trữ và truyền tải văn bản.',
      'Nhận diện được các rủi ro bảo mật liên quan đến mã hóa ký tự, đặc biệt là tấn công giả mạo tên miền/tệp tin bằng ký tự đồng hình (Homoglyph / IDN Spoofing).',
    ],
    analogies: [
      {
        title: 'Bóng đèn & Dãy 8 bóng (Bit & Byte)',
        body: 'Mỗi Bit giống 1 bóng đèn (Tắt = 0, Bật = 1). Một bóng đèn chỉ báo được 2 trạng thái, nên người ta gom 8 bóng đèn thành 1 dãy gọi là 1 Byte (8 bit). Với 8 bóng đèn bật/tắt khác nhau, bạn tạo ra được 256 tổ hợp (0 đến 255) — đủ đại diện cho chữ cái và con số.',
      },
      {
        title: 'Mã viết tắt gọn gàng (Hệ Thập lục phân / Hex)',
        body: 'Viết một chuỗi dài 01000001 rất dễ hoa mắt, nên dân IT gộp mỗi 4 bit thành 1 ký tự từ 0–9 và A–F (ví dụ 0100 0001 viết gọn thành 41 trong hệ Hex, thường ký hiệu là 0x41).',
      },
      {
        title: 'Từ điển bỏ túi vs Đại từ điển toàn cầu (ASCII vs Unicode)',
        body: 'ASCII giống cuốn từ điển tiếng Anh bỏ túi (128 ký tự) — nhẹ nhưng không viết được tiếng Việt hay emoji. Unicode (UTF-8) giống bộ đại từ điển toàn cầu (hơn 160.000 ký tự). Rắc rối nảy sinh khi hai ngôn ngữ có chữ cái nhìn giống hệt nhau bằng mắt thường — kẽ hở cho chiêu lừa đảo tinh vi!',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Bit, Byte & Hệ Nhị phân – Thập phân – Thập lục phân (Hex)',
        body: '1 Bit = 0 hoặc 1; 1 Byte = 8 Bits (giá trị nguyên không dấu từ 0 đến 255). Trong thực tế vận hành cần phân biệt rõ bội số dung lượng và đơn vị đo tốc độ mạng.',
        bullets: [
          'Quy đổi dung lượng: 1 KiB = 1024 Bytes, 1 MiB = 1024 KiB, 1 GiB = 1024 MiB.',
          'Lưu ý mạng: Tốc độ mạng đo bằng bit/giây (Mbps), còn dung lượng file đo bằng Byte (MB) → mạng 100 Mbps tải tối đa khoảng 12.5 MB/s (100 / 8).',
          'Nhị phân (Base 2): Dùng trong địa chỉ IP và Subnet Mask (Môn 4). Ví dụ: 11000000 = 128 + 64 = 192.',
          'Thập lục phân (Hex — Base 16): Dùng 0–9 và A(10)–F(15). 1 Byte = đúng 2 ký tự Hex (00 đến FF). Ví dụ: MAC (AA:BB:CC:11:22:33), mã màu (#2F5496) và Magic Bytes (PDF: 25 50 44 46 tức %PDF; EXE Windows: 4D 5A tức MZ).',
        ],
      },
      {
        heading: 'Tiết 2: Bảng mã ASCII, Unicode (UTF-8) & Encoding vs Encryption',
        body: 'ASCII (7-bit) gồm 128 mã từ 0 đến 127 (0x00–0x7F): ký tự điều khiển (0x00 NUL, 0x0A LF, 0x0D CR) và ký tự in được (khoảng trắng 0x20, số 0–9 là 0x30–0x39, chữ hoa A–Z là 0x41–0x5A, chữ thường a–z là 0x61–0x7A).',
        bullets: [
          'Điểm cần nhớ: Chữ số \'1\' (ký tự ASCII 0x31) hoàn toàn khác với giá trị số 1 (0x01)!',
          'Unicode gán mã duy nhất (Code Point, ví dụ U+0041 cho \'A\', U+1F603 cho emoji). UTF-8 tương thích ngược 100% với ASCII (ASCII tốn 1 byte, tiếng Việt/emoji tốn 2–4 bytes).',
          'Base64, Hex, URL Encoding (%20) chỉ là cách chuyển đổi định dạng (Encoding) để truyền dữ liệu an toàn qua mạng — ai cũng giải mã ngược lại được ngay, hoàn toàn KHÔNG phải mật mã bảo mật (Encryption).',
        ],
        code: {
          label: 'Mã hóa & giải mã Base64 nhanh trên Linux',
          code: '$ echo -n "Admin:123456" | base64\nQWRtaW46MTIzNDU2\n$ echo "QWRtaW46MTIzNDU2" | base64 -d',
        },
      },
    ],
    expertInsights: [
      {
        title: 'Tấn công Giả mạo Đồng hình (Homoglyph / IDN Spoofing — Deepstrike, 2026)',
        body: 'Unicode chứa khoảng 160.000 ký tự thuộc hơn 170 hệ chữ. Kẻ tấn công lợi dụng sự giống nhau giữa chữ \'o\' Latin (U+006F) và chữ \'о\' Cyrillic (U+043E), hoặc chữ \'a\' Latin và \'а\' Cyrillic để đăng ký tên miền giống hệt thương hiệu lớn (ví dụ giả mạo apple.com bằng ký tự Cyrillic, DNS chuyển thành Punycode xn--80ak6aa92e.com) dù có cả ổ khóa HTTPS. Phòng thủ bằng cách kiểm tra chuỗi Punycode (xn--), phát hiện mixed-script và chuẩn hóa Unicode (Normalization).',
      },
      {
        title: 'Nhận diện tệp tin giả mạo bằng Magic Bytes (Hex) chứ không tin đuôi file',
        body: 'Nếu kẻ xấu đổi tên file chương trình .exe thành Bao_cao.pdf, Windows có thể giấu đuôi thật; nhưng khi mở bằng trình xem Hex (hoặc lệnh file trên Linux), 2 byte đầu vẫn là 4D 5A (MZ — file thực thi Windows) chứ không phải 25 50 44 46 (%PDF).',
      },
      {
        title: 'Cảnh giác với "Giải mã Base64" trong Log bảo mật',
        body: 'Nhiều quản trị viên thấy chuỗi powershell -EncodedCommand SQBFAFgA... liền tưởng đã bị mã hóa bí mật. Thực chất đó chỉ là Base64 (UTF-16LE) dùng để né bộ lọc từ khóa đơn giản — chuyên viên SOC chỉ cần giải mã Base64 là đọc nguyên văn lệnh bên trong.',
      },
    ],
    summaryTableTitle: 'Bảng so sánh ASCII vs Unicode (UTF-8) & Hex/Base64',
    summaryTable: {
      headers: ['Khái niệm', 'Phạm vi / Độ dài', 'Mục đích chính', 'Lưu ý An ninh mạng'],
      rows: [
        ['Bit / Byte', '1 Byte = 8 Bit (0–255)', 'Đơn vị lưu trữ & xử lý cơ bản', 'Phân biệt tốc độ mạng (Mbps) vs dung lượng (MB)'],
        ['Hệ Hex', '0–9, A–F (1 Byte = 2 ký tự)', 'Viết gọn nhị phân, đọc địa chỉ MAC, Magic Bytes', 'Kiểm tra định dạng tệp thật (%PDF = 25 50 44 46)'],
        ['ASCII', '128 ký tự (0x00–0x7F, 1 Byte)', 'Chuẩn văn bản tiếng Anh & ký tự điều khiển (NUL, LF)', 'Ký tự \'1\' (0x31) khác số 1 (0x01)'],
        ['Unicode (UTF-8)', '>160.000 ký tự (1–4 Bytes)', 'Hiển thị đa ngôn ngữ toàn cầu', 'Nguy cơ Homoglyph Attack (trộn ký tự Cyrillic/Latin)'],
        ['Base64', 'Chuyển nhị phân thành chữ ASCII', 'Truyền dữ liệu nhị phân qua kênh văn bản (Email, HTTP)', 'KHÔNG phải mã hóa bảo mật; thường dùng che giấu lệnh'],
      ],
    },
    inlineQuiz: [
      {
        id: 'm3-b1-q1',
        question: 'Nếu nhà mạng cung cấp đường truyền Internet tốc độ 80 Mbps (Megabit/giây), tốc độ tải tệp thực tế tối đa theo lý thuyết tính bằng Megabyte/giây (MB/s) là bao nhiêu?',
        options: ['80 MB/s', '10 MB/s', '640 MB/s', '8 MB/s'],
        correctIndex: 1,
        explanation: '1 Byte = 8 bit, nên 80 Mbps / 8 = 10 MB/s.',
      },
      {
        id: 'm3-b1-q2',
        question: 'Giá trị thập phân 65 (ký tự chữ \'A\' hoa trong bảng mã ASCII) được viết dưới dạng Thập lục phân (Hex) là bao nhiêu?',
        options: ['0x65', '0x41', '0x31', '0xFF'],
        correctIndex: 1,
        explanation: '65 = 4 × 16 + 1, viết trong hệ Hex là 0x41.',
      },
      {
        id: 'm3-b1-q3',
        question: 'Phát biểu nào sau đây ĐÚNG khi nói về Base64?',
        options: [
          'Base64 là thuật toán mã hóa bảo mật không thể giải mã nếu không có khóa bí mật.',
          'Base64 chỉ là một chuẩn chuyển đổi biểu diễn dữ liệu (Encoding), bất kỳ ai cũng có thể giải mã ngược lại ngay lập tức.',
          'Base64 chỉ chạy được trên hệ điều hành Windows.',
          'Base64 dùng để tăng dung lượng RAM vật lý.',
        ],
        correctIndex: 1,
        explanation: 'Encoding (như Base64, Hex) không sử dụng khóa bí mật và không mang lại tính bảo mật (Confidentiality).',
      },
      {
        id: 'm3-b1-q4',
        question: 'Kẻ tấn công đăng ký một tên miền trông giống hệt apple.com nhưng thay chữ a Latin bằng chữ а Cyrillic (Punycode xn--80ak6aa92e.com) để gửi link lừa đảo. Kỹ thuật này gọi là gì?',
        options: [
          'SQL Injection',
          'Homoglyph / IDN Homograph Attack',
          'Buffer Overflow',
          'ARP Spoofing',
        ],
        correctIndex: 1,
        explanation: 'Homoglyph khai thác các ký tự Unicode khác bảng chữ cái nhưng giống hệt nhau về mặt hiển thị.',
      },
      {
        id: 'm3-b1-q5',
        question: 'Khi nghi ngờ một tệp hoadon.pdf thực chất là chương trình thực thi bị đổi tên, chuyên viên điều tra mở tệp dưới dạng Hex và thấy 2 byte đầu là 4D 5A (MZ). Điều này chứng tỏ gì?',
        options: [
          'Đây đúng là tệp PDF hợp lệ.',
          'Đây là tệp thực thi của Windows (.exe/.dll) bị giả mạo phần mở rộng tên tệp.',
          'Đây là tệp ảnh PNG.',
          'Tệp bị trống hoàn toàn.',
        ],
        correctIndex: 1,
        explanation: 'Magic Bytes của PDF là 25 50 44 46 (%PDF), còn 4D 5A (MZ) là header của tệp thực thi PE trên Windows.',
      },
    ],
    labGuide: {
      title: 'Đọc Hex, Magic Bytes & Giải mã Base64',
      steps: [
        {
          title: 'Bước 1: Dùng Python hoặc Linux CLI chuyển đổi Nhị phân – Hex – Base64',
          description: 'Mở Terminal trên Linux (hoặc chạy python3 trên Windows/macOS) để xem mã Hex, giải mã Base64 và soi Magic Bytes:',
          code: {
            label: 'Xem Hex, Base64 và Magic Bytes',
            code: '# 1. Xem mã Hex thật của một chuỗi văn bản\necho -n "HELLO" | xxd\n\n# 2. Mã hóa và giải mã Base64 (kỹ năng SOC đọc lệnh nghi ngờ)\necho -n "whoami" | base64\necho "d2hvYW1p" | base64 -d\n\n# 3. Kiểm tra Magic Bytes của một file thực thi hệ thống\nxxd -l 16 /bin/ls\nfile /bin/ls',
          },
        },
        {
          title: 'Bước 2: Thử kiểm tra ký tự Homoglyph bằng Python',
          description: 'Chạy lệnh một dòng sau để thấy hai chữ \'a\' nhìn giống nhau nhưng mang mã Unicode hoàn toàn khác nhau:',
          code: {
            label: 'So sánh mã Unicode chữ a Latin vs а Cyrillic',
            code: 'python3 -c \'a_latin="a"; a_cyrillic="а"; print(hex(ord(a_latin)), hex(ord(a_cyrillic)))\'',
          },
        },
      ],
      expectedOutput: [
        'echo -n "HELLO" | xxd trả về 48 45 4c 4c 4f.',
        'echo "d2hvYW1p" | base64 -d giải mã ra chữ whoami.',
        'Python in ra 0x61 (Latin) và 0x430 (Cyrillic) — chứng minh hai ký tự tuy giống nhau trên màn hình nhưng khác hoàn toàn ở tầng dữ liệu.',
      ],
      commonMistakes: [
        {
          mistake: 'Quên tham số -n khi dùng echo "chuoi" | base64, khiến echo tự chèn ký tự xuống dòng (\\n = 0x0A) vào cuối chuỗi.',
          fix: 'Luôn dùng echo -n (no newline) hoặc printf "%s" khi kiểm tra mã hóa chuỗi văn bản.',
        },
      ],
    },
    exercise:
      'Chuyển 192 và 255 sang nhị phân 8-bit và Hex. Giải mã chuỗi Base64: "Q3liZXJTZWN1cml0eTIwMjc=".',
    solution:
      '192 = 11000000 = 0xC0; 255 = 11111111 = 0xFF. Chuỗi Base64 giải mã ra "CyberSecurity2027".',
    recommendedLabId: 'data-crypto',
  },

  'm3-b2': {
    id: 'm3-b2',
    moduleId: 'm3',
    lessonCode: 'Bài 3.2',
    title: 'Lập trình Python Cơ bản & JavaScript Căn bản',
    periods: 6,
    schedule: '10/02 – 17/02/2027',
    pdfPages: 'Trang 40–46',
    sources:
      'Python.org Beginners Guide, Python for Cybersecurity (Server Academy, 2026), Python Networking: Sockets & Requests (VoTechWorks, 2026), Socket Programming in Python (Real Python), Dynamic scripting with JavaScript (MDN)',
    summary:
      'Viết kịch bản Python 3 tự động hóa phân tích log SSH (re, Counter), kiểm tra toàn vẹn tệp (hashlib.sha256), quét cổng Lab an toàn (socket.connect_ex + threading.Lock), và hiểu DOM/fetch/XSS trong JavaScript.',
    objectives: [
      'Nắm vững tư duy lập trình cơ bản (biến, kiểu dữ liệu, cấu trúc rẽ nhánh if/else, vòng lặp for/while, hàm, danh sách và từ điển) bằng Python 3.',
      'Viết được các kịch bản Python ứng dụng An ninh mạng thực tế: Đọc/phân tích tệp log (tìm IP brute-force), tính mã băm giám sát tệp (hashlib), kiểm tra cổng mạng an toàn trong Lab (socket với connect_ex).',
      'Hiểu bản chất ngôn ngữ JavaScript (JS) chạy trên trình duyệt, cách JS thao tác DOM (Document Object Model) và thực hiện giao tiếp bất đồng bộ (AJAX/Fetch).',
      'Nhận diện lý do tại sao JavaScript là trọng tâm của bảo mật Web phía Client (hiểu gốc rễ lỗ hổng XSS — Cross-Site Scripting).',
    ],
    analogies: [
      {
        title: 'Python — "Trợ lý tự động hóa 24/7"',
        body: 'Kiểm tra 10.000 dòng nhật ký xem IP nào đang dò mật khẩu hay kiểm tra 100 cổng trên máy ảo Lab bằng tay mất cả ngày; nhưng viết một script Python 15 dòng thì máy tính làm hộ trong 1 giây.',
      },
      {
        title: 'JavaScript — "Bộ điều khiển nội thất trong nhà khách hàng (Trình duyệt)"',
        body: 'HTML là khung nhà, CSS là sơn tường, còn JavaScript là các công tắc giúp trang web tương tác động. Vì JS chạy trực tiếp trong trình duyệt nạn nhân, nếu kẻ xấu chèn được đoạn mã JS lạ vào trang (lỗ hổng XSS), mã đó có thể tự ý đọc thông tin phiên đăng nhập (Cookie) ngay trên máy bạn!',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Nền tảng Python — Biến, Kiểu dữ liệu, Rẽ nhánh & Vòng lặp',
        body: 'Python thống trị An ninh mạng nhờ cú pháp gọn, đa nền tảng và thư viện chuẩn mạnh mẽ (socket, hashlib, ipaddress, json, re, pathlib) cùng requests để gọi API SIEM/Threat Intelligence.',
        bullets: [
          'Kiểu dữ liệu cốt lõi: str, int, float, bool (True/False), list ([22, 80, 443]), dict ({"ip": "10.0.0.1", "status": "blocked"}).',
          'Rẽ nhánh if / elif / else và vòng lặp for / while (lưu ý thụt đầu dòng 4 dấu cách là bắt buộc trong Python).',
        ],
      },
      {
        heading: 'Tiết 2: Xử lý Tệp, Regex (re) & Kịch bản Phân tích Log SOC (Server Academy, 2026)',
        body: 'Luôn mở file bằng with open(...) và bọc try ... except để script không sập khi thiếu file hoặc mất kết nối.',
        bullets: [
          'Phân tích Log SSH Brute-Force: Dùng re trích xuất IP từ các dòng "Failed password" và collections.Counter đếm số lần thất bại của từng IP.',
          'Giám sát Toàn vẹn Tệp (FIM): Dùng hashlib.sha256() tính dấu vân tay số của tệp cấu hình quan trọng (/etc/passwd) để phát hiện thay đổi trái phép.',
        ],
      },
      {
        heading: 'Tiết 3: Lập trình Mạng Python với socket & requests (VoTechWorks & Real Python)',
        body: 'Socket là điểm cuối phần mềm cho phép hai tiến trình trao đổi dữ liệu qua mạng (AF_INET cho IPv4, SOCK_STREAM cho TCP). Server gọi socket() → bind() → listen() → accept(), Client gọi connect().',
        bullets: [
          'Dùng s.connect_ex((ip, port)) kèm s.settimeout(0.5): trả về 0 nếu bắt tay TCP 3 bước thành công (cổng mở), trả mã lỗi khác 0 nếu đóng mà không văng ngoại lệ.',
          'Kết hợp threading.Thread và threading.Lock giúp kiểm tra dải cổng 1–1024 trong vài giây. Chỉ chạy trên máy ảo Lab thuộc sở hữu của mình!',
        ],
      },
      {
        heading: 'Tiết 4–5: JavaScript trên Trình duyệt, DOM, fetch & Gốc rễ XSS (MDN)',
        body: 'Code Python/PHP chạy trên Server, còn JavaScript tải xuống và chạy trực tiếp trên trình duyệt người dùng để thao tác cây DOM và gọi API ngầm qua fetch()/AJAX.',
        bullets: [
          'Cú pháp cơ bản: let, const, function, addEventListener và document (DOM).',
          'Gốc rễ XSS: Nếu web cho nhập bình luận (<script>alert(1)</script>) và hiển thị nguyên văn ra HTML không mã hóa ký tự đặc biệt (<, >), trình duyệt người xem sẽ hiểu nhầm là JS hợp lệ và tự động thực thi nó!',
          'Dùng textContent thay vì innerHTML để tránh chèn mã HTML/JS ngoài ý muốn.',
        ],
      },
      {
        heading: 'Tiết 6: Kết hợp Python + API & Tổng hợp Tư duy Code',
        body: 'Viết script Python đọc danh sách IP khả nghi, truy vấn API uy tín IP (lưu API key trong biến môi trường chứ tuyệt đối không viết cứng vào code!) và xuất kết quả ra tệp .csv / .json.',
      },
    ],
    expertInsights: [
      {
        title: 'Lỗi chết người: "Hardcode API Key / Mật khẩu vào file Python rồi đẩy lên GitHub"',
        body: 'Hàng nghìn công ty lộ hệ thống vì viết cứng API_KEY = "sk-12345..." trong file .py hoặc .js rồi đẩy lên GitHub công khai. Bot quét tự động của tin tặc quét GitHub từng giây! Luôn lưu bí mật vào biến môi trường (os.environ.get("API_KEY")) hoặc file .env nằm trong .gitignore.',
      },
      {
        title: 'Đừng tin JS Validation, nhưng đừng xem nhẹ JS khi đi Pentest',
        body: 'Với ứng dụng web hiện đại (SPA viết bằng React/Vue/Angular), Web Pentester luôn đọc kỹ các tệp .js trình duyệt tải về — vì lập trình viên rất hay để lộ danh sách API ẩn (/api/admin/export), logic phân quyền, hoặc khóa bí mật ngay trong bundle JavaScript phía Client.',
      },
      {
        title: 'Dùng threading.Lock khi viết công cụ quét đa luồng',
        body: 'Cho nhiều luồng cùng ghi vào danh sách open_ports dễ gây xung đột dữ liệu (race condition). Luôn khóa luồng bằng threading.Lock hoặc dùng concurrent.futures.ThreadPoolExecutor.',
      },
    ],
    summaryTableTitle: 'Bảng so sánh Python vs JavaScript trong An ninh mạng',
    summaryTable: {
      headers: ['Tiêu chí', 'Python 3', 'JavaScript (JS)'],
      rows: [
        ['Môi trường chạy chính', 'Hệ điều hành (Terminal, Server, Tooling)', 'Trình duyệt Web (Client-side) & Node.js'],
        ['Vai trò chính trong ANM', 'Tự động hóa, phân tích log, viết script mạng (socket, requests)', 'Hiểu ứng dụng Web, đọc API ẩn, hiểu bản chất lỗ hổng XSS'],
        ['Thư viện cốt lõi cần nhớ', 'socket, hashlib, re, json, ipaddress, requests', 'document (DOM), fetch(), localStorage'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ Luồng Hoạt động của Python Socket Port Checker',
      content: `[Vòng lặp Port 20..1024] ──► Tạo Socket TCP (AF_INET, SOCK_STREAM)
                                   │  s.settimeout(0.5)
                                   ▼
                         s.connect_ex((IP, Port))
                             ┌─────┴─────┐
                    (Trả về 0)           (Khác 0)
                        ▼                   ▼
                 [Cổng ĐANG MỞ]       [Đóng / Bị lọc]`,
    },
    inlineQuiz: [
      {
        id: 'm3-b2-q1',
        question: 'Trong thư viện socket của Python, tại sao khi viết công cụ kiểm tra cổng mở trong phòng Lab người ta ưu tiên dùng s.connect_ex() thay vì s.connect()?',
        options: [
          'Vì connect_ex() tự động phá tường lửa của máy chủ.',
          'Vì connect_ex() trả về 0 khi thành công và trả về mã lỗi khi cổng đóng mà không làm chương trình bị dừng đột ngột do ngoại lệ (exception).',
          'Vì connect_ex() không cần dùng địa chỉ IP.',
          'Vì connect_ex() chỉ chạy trên giao thức UDP.',
        ],
        correctIndex: 1,
        explanation: 'connect_ex() trả về integer error indicator thay vì ném ngoại lệ OSError, giúp vòng lặp quét cổng chạy mượt mà.',
      },
      {
        id: 'm3-b2-q2',
        question: 'Một chuyên viên SOC muốn kiểm tra xem tệp cấu hình /etc/passwd có bị chỉnh sửa trái phép so với bản chuẩn hôm qua hay không. Module chuẩn nào của Python phù hợp nhất để tạo mã vân tay kiểm tra toàn vẹn tệp?',
        options: ['random', 'hashlib (ví dụ hashlib.sha256())', 'turtle', 'math'],
        correctIndex: 1,
        explanation: 'hashlib cung cấp các hàm băm một chiều như SHA-256; chỉ cần 1 bit của file thay đổi, mã băm sẽ thay đổi hoàn toàn.',
      },
      {
        id: 'm3-b2-q3',
        question: 'Trong phát triển phần mềm an toàn, đâu là cách đúng nhất để lưu trữ API Key cho một script Python thay vì viết thẳng vào trong file .py?',
        options: [
          'Viết vào phần ghi chú (comment) ở đầu file .py.',
          'Lưu trong biến môi trường hệ thống (os.environ.get()) hoặc tệp .env được loại trừ khỏi Git.',
          'Đặt tên biến là secret_key_do_not_read trong file .py.',
          'Lưu trong tệp JavaScript gửi xuống trình duyệt người dùng.',
        ],
        correctIndex: 1,
        explanation: 'Tuyệt đối không hardcode khóa bí mật trong mã nguồn để tránh lộ khi đồng bộ lên Git.',
      },
      {
        id: 'm3-b2-q4',
        question: 'Tại sao kiến thức về JavaScript và DOM lại quan trọng trực tiếp đối với người học Bảo mật Web?',
        options: [
          'Vì JavaScript giúp thay thế hoàn toàn hệ điều hành Linux.',
          'Vì JS chạy trực tiếp trong trình duyệt của người dùng; hiểu DOM giúp nắm bản chất cách lỗ hổng XSS thực thi mã độc trên trình duyệt và cách đọc các API ẩn từ Frontend.',
          'Vì JS chỉ dùng để cấu hình địa chỉ IP cho Router.',
          'Vì JS có thể truy cập trực tiếp vào Ring 0 của CPU.',
        ],
        correctIndex: 1,
        explanation: 'Hiểu JS và DOM là nền tảng để phân tích ứng dụng Web hiện đại và phòng chống/kiểm thử XSS.',
      },
      {
        id: 'm3-b2-q5',
        question: 'Trong kịch bản Python phân tích log đăng nhập SSH thất bại, module chuẩn nào giúp trích xuất chính xác địa chỉ IP từ chuỗi văn bản tự do và đếm số lần xuất hiện?',
        options: [
          're (Regular Expressions) và collections.Counter',
          'socket và threading',
          'tkinter và csv',
          'time và sys',
        ],
        correctIndex: 0,
        explanation: 're dùng để bắt mẫu IPv4 trong dòng log và Counter dùng để thống kê tần suất xuất hiện.',
      },
    ],
    labGuide: {
      title: 'Viết Script Python Kiểm tra Log & Cổng Nội bộ',
      steps: [
        {
          title: 'Bước 1: Viết script Python phân tích Log SSH Brute-Force',
          description: 'Tạo tệp analyze_log.py trong máy ảo Linux và chạy bằng python3 analyze_log.py:',
          code: {
            label: 'analyze_log.py — Phát hiện IP Brute-Force SSH',
            code: 'import re\nfrom collections import Counter\n\nlog_lines = [\n    "Failed password for root from 192.168.56.50 port 4412",\n    "Failed password for root from 192.168.56.50 port 4415",\n    "Accepted password for student from 192.168.56.10 port 5120",\n    "Failed password for admin from 192.168.56.50 port 4420",\n]\n\nip_pattern = re.compile(r"from (\\d+\\.\\d+\\.\\d+\\.\\d+)")\nfailed_ips = []\n\nfor line in log_lines:\n    if "Failed password" in line:\n        match = ip_pattern.search(line)\n        if match:\n            failed_ips.append(match.group(1))\n\nfor ip, count in Counter(failed_ips).items():\n    print(f"Cảnh báo: IP {ip} đăng nhập thất bại {count} lần")',
          },
        },
        {
          title: 'Bước 2: Kiểm tra cổng đang mở trên chính máy localhost (127.0.0.1)',
          description: 'Chạy đoạn script kiểm tra các cổng dịch vụ cơ bản bằng connect_ex():',
          code: {
            label: 'port_check.py — Quét cổng an toàn localhost',
            code: 'import socket\n\ntarget = "127.0.0.1"\nfor port in [22, 80, 443, 8000]:\n    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:\n        s.settimeout(0.5)\n        if s.connect_ex((target, port)) == 0:\n            print(f"[+] Port {port} đang MỞ trên {target}")\n        else:\n            print(f"[-] Port {port} đang ĐÓNG")',
          },
        },
      ],
      expectedOutput: [
        'Script 1 in ra: Cảnh báo: IP 192.168.56.50 đăng nhập thất bại 3 lần.',
        'Script 2 báo [+] Port 8000 đang MỞ (nếu đang bật http.server ở bài trước) hoặc báo ĐÓNG nếu đã tắt.',
      ],
      commonMistakes: [
        {
          mistake: 'Quên gọi s.close() trong vòng lặp quét nhiều cổng hoặc quên s.settimeout(0.5).',
          fix: 'Quên settimeout khiến cổng bị lọc phải chờ hàng chục giây; quên đóng socket làm cạn file descriptor. Luôn dùng with socket.socket(...) as s: và đặt timeout hợp lý.',
        },
      ],
    },
    exercise:
      'Trong Python, hàm connect_ex() khác connect() như thế nào khi cổng đích đóng? Trên DevTools, tab nào giúp soi các API mà ứng dụng SPA gọi ngầm?',
    solution:
      'connect_ex() trả về 0 khi cổng mở và mã lỗi khi đóng (không gây exception). Trên DevTools, mở tab Network → lọc JS và Fetch/XHR.',
  },

  'm3-b3': {
    id: 'm3-b3',
    moduleId: 'm3',
    lessonCode: 'Bài 3.3',
    title: 'Cơ sở Dữ liệu & SQL Căn bản (Chống SQL Injection bằng Prepared Statement)',
    periods: 4,
    schedule: '18/02 – 22/02/2027',
    pdfPages: 'Trang 46–50',
    sources:
      'SQLBolt: Học SQL căn bản, OWASP Top 10:2025 Explained (YUPL), MDN: What is a web server?, Sơ đồ lộ trình học An Ninh Mạng',
    summary:
      'Hiểu cấu trúc RDBMS (Table, Row, Column, PK/FK), truy vấn CRUD/JOIN, gốc rễ lỗ hổng SQL Injection (OWASP A05:2025) và NoSQLi, cùng giải pháp triệt để bằng Parameterized Queries / Prepared Statements và tối thiểu đặc quyền DB.',
    objectives: [
      'Hiểu rõ cấu trúc Cơ sở dữ liệu Quan hệ (Relational Database): Bảng (Table), Hàng (Row/Record), Cột (Column/Field), Khóa chính (Primary Key) và Khóa ngoại (Foreign Key).',
      'Viết thành thạo các câu truy vấn SQL cốt lõi (SELECT, FROM, WHERE, ORDER BY, LIMIT, JOIN, INSERT, UPDATE, DELETE) trên nền tảng SQLBolt.',
      'Giải thích được bản chất lỗ hổng SQL Injection (SQLi) — hiểu vì sao việc nối chuỗi đầu vào người dùng trực tiếp vào câu SQL lại cho phép kẻ tấn công đọc hoặc sửa toàn bộ cơ sở dữ liệu.',
      'Áp dụng đúng phương pháp phòng chống SQL Injection chuẩn công nghiệp bằng Parameterized Queries / Prepared Statements và nguyên tắc tối thiểu đặc quyền cho tài khoản Database.',
    ],
    analogies: [
      {
        title: 'Tủ hồ sơ trường đại học & Cô thủ thư (Database & SQL)',
        body: 'Database giống tủ hồ sơ khổng lồ, còn SQL là ngôn ngữ bạn nói chuyện với cô thủ thư. Ngăn kéo SinhVien là Table, mỗi tờ hồ sơ là 1 Hàng (Row), các ô MaSV/HoTen/DiemTB là Cột (Column). Nói "SELECT HoTen FROM SinhVien WHERE DiemTB > 8" là cô thủ thư trả đúng danh sách.',
      },
      {
        title: 'Cô thủ thư "ngây thơ" (SQL Injection xảy ra thế nào?)',
        body: 'Tờ giấy ghi sẵn: "Tìm sinh viên tên là: [Ô TRỐNG]". Nếu ai đó điền: An\' HOẶC 1=1 --, cô thủ thư ghép thành: "Tìm sinh viên tên An, HOẶC bất kỳ ai miễn là 1=1 (luôn đúng!)" và bê toàn bộ hồ sơ của cả trường đưa ra ngoài!',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Cơ sở Dữ liệu Quan hệ & Câu lệnh Truy vấn SELECT – FROM – WHERE',
        body: 'Khi hệ thống có hàng triệu người dùng truy cập đồng thời, Database (MySQL, PostgreSQL, SQLite, SQL Server) đảm bảo tốc độ truy vấn mili-giây, toàn vẹn dữ liệu, hỗ trợ giao dịch và phân quyền chặt chẽ.',
        bullets: [
          'SELECT * FROM users; (Lấy toàn bộ cột của bảng users).',
          'SELECT username, email FROM users WHERE role = \'student\'; (Lọc đúng cột và đúng điều kiện).',
          'Kết hợp điều kiện: AND, OR, IN, LIKE \'%admin%\', sắp xếp ORDER BY, giới hạn LIMIT 10.',
        ],
      },
      {
        heading: 'Tiết 2: Liên kết nhiều Bảng (JOIN) & Thao tác Dữ liệu (CRUD)',
        body: 'Tách thông tin thành nhiều bảng (ví dụ users và orders) nối qua Khóa chính (Primary Key) và Khóa ngoại (Foreign Key — user_id). Dùng INNER JOIN hoặc LEFT JOIN để ghép dữ liệu khi truy vấn.',
        bullets: [
          'INSERT INTO users (username, role) VALUES (\'nam\', \'student\');',
          'UPDATE users SET role = \'admin\' WHERE id = 5; (Cảnh báo: quên WHERE sẽ sửa toàn bộ bảng!)',
          'DELETE FROM logs WHERE created_at < \'2026-01-01\';',
        ],
      },
      {
        heading: 'Tiết 3: Bản chất Lỗ hổng SQL Injection (OWASP A05:2025) & NoSQLi',
        body: 'Lỗi xảy ra khi lập trình viên nối chuỗi (string concatenation) dữ liệu chưa kiểm chứng của người dùng trực tiếp vào câu lệnh SQL, khiến trình thông dịch trộn lẫn LỆNH và DỮ LIỆU.',
        bullets: [
          'Hậu quả: Vượt qua màn hình đăng nhập không cần mật khẩu, trích xuất toàn bộ bảng mật (nhờ UNION SELECT), sửa/xóa dữ liệu, thậm chí chạy lệnh OS trên cấu hình cũ.',
          'Mở rộng sang NoSQL (như MongoDB): nếu không kiểm tra kiểu dữ liệu đầu vào (ví dụ cho truyền object JSON { "$ne": "" }), ứng dụng cũng bị vượt xác thực tương tự.',
        ],
        code: {
          label: 'So sánh code nối chuỗi (NGUY HIỂM) vs Prepared Statement (AN TOÀN)',
          code: '# CODE NGUY HIỂM (Dễ bị SQL Injection):\nquery = "SELECT * FROM users WHERE username = \'" + user_input + "\' AND password = \'" + pwd + "\'"\n\n# CODE AN TOÀN (Parameterized Query trong Python SQLite/MySQL):\ncursor.execute("SELECT * FROM users WHERE username = ? AND password = ?", (user_input, pwd))',
        },
      },
      {
        heading: 'Tiết 4: Phòng chống SQL Injection Chuẩn Công nghiệp & Luyện tập SQLBolt',
        body: 'Thay vì nối chuỗi, lập trình viên gửi khung câu lệnh SQL có dấu giữ chỗ (? hoặc %s) trước để Database biên dịch cố định cấu trúc lệnh, sau đó mới truyền dữ liệu người dùng vào riêng biệt như tham số thuần túy.',
        bullets: [
          'Tối thiểu đặc quyền: Tài khoản kết nối DB của web app chỉ cấp quyền trên đúng DB đó (tuyệt đối không chạy bằng root / sa).',
          'Không lưu mật khẩu chữ rõ — phải băm bằng thuật toán chuyên dụng (Argon2 hoặc bcrypt).',
          'Hoàn thành bài tập tương tác từ Bài 1 đến Bài 12 trên sqlbolt.com.',
        ],
      },
    ],
    expertInsights: [
      {
        title: 'Tại sao SQL Injection vẫn sống dai dẳng suốt hơn 20 năm qua?',
        body: 'OWASP Top 10:2025 vẫn xếp Injection vào nhóm rủi ro phổ biến vì 2 lý do thực tế: (1) dùng ORM (Hibernate, Django ORM) nhưng ở tính năng báo cáo/tìm kiếm phức tạp lại viết "Raw SQL" nối chuỗi cho nhanh; (2) những vị trí ORM không tự tham số hóa được như tên cột trong ORDER BY hoặc tên bảng động.',
      },
      {
        title: 'Đừng bao giờ tự viết hàm "lọc từ khóa" kiểu danh sách đen (Blacklist)',
        body: 'Code kiểu input.replace("SELECT", "") gần như luôn bị vượt mặt dễ dàng (ví dụ SeLeCt, SELSELECTECT, mã hóa Hex hoặc comment /**/). Chỉ có Parameterized Queries mới giải quyết tận gốc.',
      },
      {
        title: 'Thảm họa chạy ứng dụng Web bằng tài khoản sa / root của Database',
        body: 'Nếu web app dính SQLi mà lại kết nối DB bằng tài khoản quản trị tối cao (sa trên MSSQL hoặc root trên MySQL), kẻ tấn công không chỉ đọc trộm DB của trang web đó mà còn đọc các DB khác trên cùng máy chủ hoặc gọi hàm hệ thống ghi shell ra ổ cứng.',
      },
    ],
    summaryTableTitle: 'Bảng các Câu lệnh SQL Cốt lõi',
    summaryTable: {
      headers: ['Lệnh SQL', 'Chức năng', 'Lưu ý Bảo mật'],
      rows: [
        ['SELECT ... FROM ... WHERE', 'Truy vấn, lọc dữ liệu', 'Luôn dùng Parameterized Query cho giá trị trong WHERE'],
        ['INSERT INTO ... VALUES', 'Thêm bản ghi mới', 'Kiểm tra kiểu dữ liệu & độ dài trước khi lưu'],
        ['UPDATE ... SET ... WHERE', 'Cập nhật dữ liệu', 'Bắt buộc có WHERE, kiểm tra quyền sở hữu (chống IDOR)'],
        ['DELETE FROM ... WHERE', 'Xóa dữ liệu', 'Cần phân quyền chặt, ghi nhật ký kiểm toán (Audit log)'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ So sánh Nối chuỗi (Nguy hiểm) vs Parameterized Query (An toàn)',
      content: `[Cách NGUY HIỂM: Nối chuỗi]
"SELECT ... WHERE user = '" + user_input + "'"
   ──► Trình thông dịch SQL trộn lẫn LỆNH + DỮ LIỆU ──► Thực thi mã độc SQLi!

[Cách AN TOÀN: Parameterized Query]
Bước 1: Gửi khung lệnh trước: "SELECT ... WHERE user = ?"  (Biên dịch cố định cấu trúc)
Bước 2: Truyền giá trị riêng: (user_input,)               (Chỉ coi là dữ liệu thuần túy)
   ──► Vô hiệu hóa 100% SQL Injection tại vị trí tham số!`,
    },
    inlineQuiz: [
      {
        id: 'm3-b3-q1',
        question: 'Trong Cơ sở dữ liệu Quan hệ, vai trò của Khóa chính (Primary Key) là gì?',
        options: [
          'Lưu mật khẩu quản trị viên.',
          'Định danh duy nhất cho mỗi hàng (bản ghi) trong một bảng, không được trùng lặp hoặc để trống.',
          'Dùng để mã hóa toàn bộ bảng.',
          'Tự động xóa dữ liệu cũ mỗi ngày.',
        ],
        correctIndex: 1,
        explanation: 'Khóa chính (ví dụ id) đảm bảo mỗi bản ghi phân biệt rạch ròi với các bản ghi khác.',
      },
      {
        id: 'm3-b3-q2',
        question: 'Nguyên nhân kỹ thuật gốc rễ gây ra lỗ hổng SQL Injection là gì?',
        options: [
          'Do ổ cứng máy chủ bị đầy.',
          'Do ứng dụng nối trực tiếp dữ liệu đầu vào chưa tin cậy của người dùng vào chuỗi câu lệnh SQL, khiến trình thông dịch hiểu nhầm dữ liệu là mã lệnh thực thi.',
          'Do người dùng sử dụng trình duyệt cũ.',
          'Do tốc độ mạng quá chậm.',
        ],
        correctIndex: 1,
        explanation: 'Bản chất mọi lỗ hổng Injection là trộn lẫn giữa mã lệnh điều khiển và dữ liệu người dùng.',
      },
      {
        id: 'm3-b3-q3',
        question: 'Giải pháp nào sau đây là triệt để và chuẩn xác nhất để phòng chống SQL Injection trong mã nguồn ứng dụng?',
        options: [
          'Ẩn thông báo lỗi SQL trên giao diện nhưng vẫn nối chuỗi bình thường.',
          'Tự viết hàm xóa các chữ SELECT, UNION khỏi chuỗi nhập vào.',
          'Sử dụng Parameterized Queries (Prepared Statements) để tách biệt hoàn toàn cấu trúc lệnh SQL và dữ liệu tham số.',
          'Đổi tên bảng users thành nguoidung.',
        ],
        correctIndex: 2,
        explanation: 'Prepared Statements khóa cứng cấu trúc câu lệnh SQL trước khi nhận tham số, loại bỏ khả năng chèn thêm từ khóa SQL.',
      },
      {
        id: 'm3-b3-q4',
        question: 'Thuật toán nào được OWASP Top 10:2025 khuyến nghị dùng để băm mật khẩu người dùng trước khi lưu vào bảng Database?',
        options: [
          'Base64',
          'MD5 hoặc SHA-1',
          'Argon2 hoặc bcrypt',
          'Lưu thẳng mật khẩu dạng chữ rõ để dễ hỗ trợ khi quên mật khẩu',
        ],
        correctIndex: 2,
        explanation: 'Argon2 và bcrypt là hàm băm mật khẩu chuyên dụng có cơ chế salt và làm chậm quá trình dò mật khẩu ngoại tuyến.',
      },
      {
        id: 'm3-b3-q5',
        question: 'Tại sao không nên cấp quyền quản trị tối cao (root / sa) cho tài khoản Database mà ứng dụng Web sử dụng hằng ngày?',
        options: [
          'Vì tài khoản root chạy chậm hơn tài khoản thường.',
          'Vì nếu ứng dụng Web có lỗ hổng SQLi, kẻ tấn công sẽ thừa hưởng toàn quyền đọc/xóa mọi cơ sở dữ liệu khác trên máy chủ.',
          'Vì tài khoản root không chạy được câu lệnh SELECT.',
          'Vì Database không cho phép ứng dụng Web dùng quyền root.',
        ],
        correctIndex: 1,
        explanation: 'Nguyên tắc tối thiểu đặc quyền giúp khoanh vùng thiệt hại ngay cả khi lớp ứng dụng bị khai thác.',
      },
    ],
    labGuide: {
      title: 'Thực hành SQL & Thử nghiệm SQLi vs Prepared Statement bằng Python',
      steps: [
        {
          title: 'Bước 1: Luyện tập trực tuyến trên SQLBolt',
          description: 'Truy cập https://sqlbolt.com/ và hoàn thành từ Lesson 1 đến Lesson 6 (SELECT, WHERE, JOIN) trực tiếp trên trình duyệt.',
        },
        {
          title: 'Bước 2: Tự dựng Database mini bằng Python sqlite3',
          description: 'Tạo tệp lab_sql.py và chạy bằng python3 lab_sql.py để thấy tận mắt Prepared Statement vô hiệu hóa payload:',
          code: {
            label: 'lab_sql.py — Kiểm thử Parameterized Query',
            code: 'import sqlite3\n\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, role TEXT)")\ncur.execute("INSERT INTO users VALUES (1, \'admin\', \'superuser\'), (2, \'hocvien\', \'user\')")\n\n# 1. Thử nghiệm đầu vào bình thường\nuser_input = "hocvien"\ncur.execute("SELECT username, role FROM users WHERE username = ?", (user_input,))\nprint("Truy vấn an toàn với \'hocvien\':", cur.fetchall())\n\n# 2. Thử nghiệm chuỗi đặc biệt vào Parameterized Query\ntricky_input = "\' OR \'1\'=\'1"\ncur.execute("SELECT username, role FROM users WHERE username = ?", (tricky_input,))\nprint("Truy vấn an toàn với chuỗi đặc biệt:", cur.fetchall())',
          },
        },
      ],
      expectedOutput: [
        'Dòng 1 in ra: [(\'hocvien\', \'user\')].',
        'Dòng 2 in ra: [] (danh sách rỗng — chuỗi \' OR \'1\'=\'1 bị coi là tên người dùng bình thường nên không trả về toàn bộ bảng!).',
      ],
      commonMistakes: [
        {
          mistake: 'Viết cur.execute("... WHERE username = ?", (user_input)) mà quên dấu phẩy , ở cuối (user_input,) trong Python.',
          fix: 'Python hiểu (user_input) là chuỗi thay vì Tuple, gây lỗi ProgrammingError: Incorrect number of bindings supplied. Luôn thêm dấu phẩy (user_input,) khi chỉ có 1 tham số!',
        },
      ],
    },
    exercise: 'Thử nhập chuỗi \' OR \'1\'=\'1 vào cả 2 chế độ trong Lab SQL Injection để quan sát sự khác biệt.',
    solution: 'Chế độ nối chuỗi trả về toàn bộ bảng users; chế độ Prepared Statement coi nó là chuỗi văn bản thuần túy và trả về rỗng.',
    recommendedLabId: 'sqli-cookie',
  },

  'm4-b1': {
    id: 'm4-b1',
    moduleId: 'm4',
    lessonCode: 'Bài 4.1',
    title: 'Khái niệm Mạng, LAN, Địa chỉ IP, Subnet & Port Dịch vụ',
    periods: 5,
    schedule: '26/02 – 04/03/2027',
    pdfPages: 'Trang 54–59',
    sources:
      'Computer Networks (5th Ed.) — Tanenbaum, Computer Networks Lecture Notes (MRCET), Week 1 — OSI Model, TCP/IP, Subnetting, DNS (InfoSec Write-ups), Chapter 15. Nmap Reference Guide',
    summary:
      'Phân biệt LAN/WAN, MAC/ARP/ARP Spoofing, IPv4/IPv6/RFC 1918/NAT, tính nhanh chia mạng con CIDR (/24, /26, /30), thuộc lòng bảng cổng dịch vụ 0–65535 và cảnh giác với rủi ro 0.0.0.0 vs 127.0.0.1.',
    objectives: [
      'Phân biệt rõ các loại mạng (LAN, WAN, Internet), địa chỉ vật lý (MAC) và địa chỉ logic (IPv4 / IPv6).',
      'Phân biệt chính xác IP Public và IP Private (RFC 1918) cùng vai trò của cơ chế NAT trong mạng gia đình và doanh nghiệp.',
      'Tính toán được mạng con (Subnetting) và ký hiệu CIDR (/24, /16, /28, /8) để xác định dải IP hợp lệ, địa chỉ mạng (Network ID) và địa chỉ quảng bá (Broadcast).',
      'Hiểu rõ vai trò của Cổng dịch vụ (Port 0–65535) và thuộc lòng các cổng trọng tâm nhất trong An ninh mạng (21, 22, 23, 53, 80, 443, 445, 3306, 3389).',
    ],
    analogies: [
      {
        title: 'Tòa nhà văn phòng & Gửi bưu kiện (LAN, IP, MAC, Subnet, Port)',
        body: 'LAN là hệ thống đường nội bộ trong khu chung cư/tòa nhà công ty. IP giống số nhà và tên đường (đổi khi sang Wi-Fi khác); MAC giống số CCCD khắc cứng trên card mạng lúc xuất xưởng. Subnetting là dựng vách ngăn chia phòng (Kế toán, IT, Khách) để đỡ ồn và cô lập an toàn. Port là số cửa phòng bên trong tòa nhà: 80/443 quầy Web, 22 phòng SSH, 3306 kho MySQL.',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Mạng LAN, WAN, Địa chỉ MAC & Giao thức ARP',
        body: 'LAN kết nối thiết bị phạm vi hẹp tốc độ cao; WAN nối nhiều LAN qua khoảng cách xa nhờ ISP. Trong cùng LAN, máy tính giao tiếp thực chất bằng địa chỉ MAC 48-bit (6 cặp Hex, ví dụ 00:0c:29:4f:8e:35).',
        bullets: [
          'ARP (Address Resolution Protocol): Máy A biết IP máy B nhưng chưa biết MAC → Broadcast hỏi cả LAN "Ai có IP này?" → B trả MAC → A lưu vào ARP Cache.',
          'Vì ARP không có xác thực, kẻ xấu trong cùng Wi-Fi có thể giả mạo phản hồi ARP (ARP Spoofing / Poisoning).',
        ],
      },
      {
        heading: 'Tiết 2: Địa chỉ IPv4, IPv6, IP Public vs IP Private (RFC 1918) & NAT',
        body: 'IPv4 dài 32-bit (4 octet 0–255, ~4.3 tỷ địa chỉ); IPv6 dài 128-bit viết dạng Hex (ví dụ 2001:0db8::1). Loopback 127.0.0.1 luôn trỏ về chính máy đang ngồi.',
        bullets: [
          'Dải IP Private (RFC 1918 — không định tuyến trên Internet): Lớp A (10.0.0.0/8), Lớp B (172.16.0.0/12), Lớp C (192.168.0.0/16).',
          'NAT (Network Address Translation): Router giữ 1 IP Public và dịch cho hàng chục máy IP Private trong nhà cùng ra Internet.',
        ],
      },
      {
        heading: 'Tiết 3: Subnet Mask & Chia mạng con (Subnetting / CIDR)',
        body: 'IPv4 32-bit chia làm phần Mạng (Prefix) và phần Máy (Host). Công thức số IP khả dụng: 2^(32 - /CIDR) - 2 (trừ Network ID đầu và Broadcast cuối).',
        bullets: [
          '/24 (Mask 255.255.255.0): 2^8 - 2 = 254 máy (dải .1 đến .254, Broadcast .255).',
          '/26 (Mask 255.255.255.192): 2^6 - 2 = 62 máy.',
          '/30 (Mask 255.255.255.252): 2^2 - 2 = 2 máy (nối điểm–điểm giữa 2 Router).',
        ],
      },
      {
        heading: 'Tiết 4–5: Cổng Dịch vụ (Ports 0–65535) & Tổng hợp Lab Subnet',
        body: 'Mỗi IP có 65.535 cổng phân biệt dịch vụ: Well-known (0–1023, cần root trên Linux), Registered (1024–49151) và Dynamic/Ephemeral (49152–65535).',
        bullets: [
          'Các cổng trọng yếu: 21 (FTP chữ rõ), 22 (SSH mã hóa), 23 (Telnet cực nguy hiểm), 25 (SMTP), 53 (DNS), 80 (HTTP), 443 (HTTPS), 445 (SMB), 3306 (MySQL), 3389 (RDP).',
          'Thực hành giải nhanh Subnetting (/24, /25, /28) và đối chiếu dải Home Lab 192.168.56.0/24.',
        ],
      },
    ],
    expertInsights: [
      {
        title: 'Rủi ro "Mở nhầm cổng quản trị 22 / 3389 / 445 ra Internet Public"',
        body: 'Mở thẳng RDP (3389) hoặc SMB (445) ra Internet qua NAT/Port Forwarding khiến bot toàn cầu (được lập chỉ mục trên Shodan) phát hiện chỉ trong vài phút để dò mật khẩu hoặc khai thác (như WannaCry trên SMB 445 năm 2017). Chỉ mở 80/443, mọi cổng quản trị phải đi qua VPN.',
      },
      {
        title: 'Tại sao chia Subnet (Network Segmentation) cứu cả công ty khỏi Ransomware?',
        body: 'Nếu cả 500 máy dùng chung mạng phẳng /22, 1 máy dính mã độc có thể quét và lây lan ngang sang toàn bộ máy chủ kế toán. Chia Subnet tách Nhân viên, Wi-Fi Khách và Máy chủ giúp chặn đứng Lateral Movement.',
      },
      {
        title: 'Cảnh giác với địa chỉ 0.0.0.0 vs 127.0.0.1',
        body: 'MySQL lắng nghe 127.0.0.1:3306 chỉ nhận kết nối nội bộ chính máy đó (an toàn). Nếu cấu hình nhầm thành 0.0.0.0:3306, nó mở cửa cho tất cả các card mạng kết nối vào!',
      },
    ],
    summaryTableTitle: 'Bảng Tra cứu Nhanh Cổng Dịch vụ Trọng yếu',
    summaryTable: {
      headers: ['Port', 'Giao thức', 'Dịch vụ', 'Tình trạng Bảo mật'],
      rows: [
        ['21 / 23', 'TCP', 'FTP / Telnet', 'Chữ rõ (Plaintext) → Nên thay bằng SFTP/SSH'],
        ['22', 'TCP', 'SSH', 'Quản trị từ xa mã hóa → Không mở đại trà ra Internet'],
        ['53', 'UDP/TCP', 'DNS', 'Phân giải tên miền ↔ IP'],
        ['80 / 443', 'TCP', 'HTTP / HTTPS', 'Dịch vụ Web (443 có mã hóa TLS)'],
        ['445', 'TCP', 'SMB', 'Chia sẻ tệp Windows/AD → Mục tiêu số 1 của Ransomware & Relay'],
        ['3306', 'TCP', 'MySQL', 'Cơ sở dữ liệu → Chỉ mở nội bộ (127.0.0.1 hoặc Subnet riêng)'],
        ['3389', 'TCP', 'RDP', 'Điều khiển Windows từ xa → Bắt buộc đi qua VPN + MFA'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ Cấu trúc IPv4 & CIDR (/24)',
      content: `Địa chỉ IP:    192  .  168  .   56   .   101
Subnet Mask:   255  .  255  .  255   .    0    (/24 = 24 bit đầu là Mạng)
               ├──────── Network ID ────────┤├──Host──┤
Dải sử dụng:   192.168.56.1  ──►  192.168.56.254  (254 máy)
Đặc biệt:      .0 = Network ID  |  .255 = Broadcast`,
    },
    inlineQuiz: [
      {
        id: 'm4-b1-q1',
        question: 'Địa chỉ nào sau đây thuộc dải IP Private (RFC 1918) dùng trong mạng nội bộ và không thể định tuyến trực tiếp trên Internet?',
        options: ['8.8.8.8', '172.20.10.5', '1.1.1.1', '172.35.10.5'],
        correctIndex: 1,
        explanation: 'Dải Private lớp B là 172.16.0.0 – 172.31.255.255. 172.35.x.x là IP Public!',
      },
      {
        id: 'm4-b1-q2',
        question: 'Một mạng con được khai báo là 10.0.5.0/26. Có tối đa bao nhiêu địa chỉ IP khả dụng để gắn cho các máy tính trong mạng con này?',
        options: ['254 máy', '62 máy (2^6 - 2)', '64 máy', '14 máy'],
        correctIndex: 1,
        explanation: '/26 còn lại 32 - 26 = 6 bit Host → 2^6 - 2 = 62 địa chỉ khả dụng.',
      },
      {
        id: 'm4-b1-q3',
        question: 'Giao thức nào chịu trách nhiệm tìm ra địa chỉ MAC tương ứng khi máy tính đã biết địa chỉ IP của một thiết bị khác nằm trong cùng mạng LAN?',
        options: ['DNS', 'HTTP', 'ARP', 'SSH'],
        correctIndex: 2,
        explanation: 'ARP (Address Resolution Protocol) phân giải IP → MAC trong cùng miền quảng bá LAN.',
      },
      {
        id: 'm4-b1-q4',
        question: 'Khi kiểm tra máy chủ bằng lệnh ss -tuln, bạn thấy dịch vụ MySQL đang lắng nghe trên 0.0.0.0:3306 thay vì 127.0.0.1:3306. Điều này có ý nghĩa gì?',
        options: [
          'MySQL đã bị tắt hoàn toàn.',
          'MySQL đang lắng nghe trên tất cả các giao diện mạng của máy chủ (kể cả mạng ngoài nếu không có tường lửa chặn), tiềm ẩn rủi ro lộ Database.',
          'MySQL chỉ cho phép chính máy chủ đó kết nối vào.',
          'MySQL đang chạy trên giao thức HTTP.',
        ],
        correctIndex: 1,
        explanation: '0.0.0.0 nghĩa là lắng nghe trên mọi card mạng; chỉ nên bind 127.0.0.1 nếu ứng dụng Web chạy cùng máy.',
      },
      {
        id: 'm4-b1-q5',
        question: 'Tại sao các chuyên gia an ninh mạng khuyến cáo ngừng sử dụng Telnet (Port 23) để quản trị thiết bị mạng mà phải chuyển sang SSH (Port 22)?',
        options: [
          'Vì Telnet chạy nhanh quá gây nghẽn mạng.',
          'Vì Telnet truyền toàn bộ lệnh và mật khẩu dưới dạng văn bản rõ (Plaintext), ai nghe lén trên mạng cũng đọc được; còn SSH mã hóa toàn bộ phiên làm việc.',
          'Vì Telnet không chạy được trên mạng LAN.',
          'Vì Port 23 bị trình duyệt Chrome chặn.',
        ],
        correctIndex: 1,
        explanation: 'Telnet và FTP truyền mật khẩu không mã hóa, dễ dàng bị đọc trộm qua Wireshark.',
      },
    ],
    labGuide: {
      title: 'Kiểm tra IP, Bảng ARP & Định tuyến trên Máy Lab',
      steps: [
        {
          title: 'Bước 1: Xem IP, Subnet Mask, MAC và Default Gateway',
          description: 'Chạy bộ lệnh tương ứng trên Linux hoặc Windows để kiểm tra thông tin mạng và bảng ARP:',
          code: {
            label: 'Trên Linux',
            code: 'ip addr show\nip route show\narp -n',
          },
        },
        {
          title: 'Bước 2: Xem bảng Port đang lắng nghe (Windows & Linux)',
          description: 'Trên Windows dùng ipconfig /all, route print, arp -a. Trên Linux kiểm tra Port đang LISTEN bằng:',
          code: {
            label: 'Kiểm tra cổng mở trên Linux',
            code: 'ss -tuln',
          },
        },
      ],
      expectedOutput: [
        'Hiển thị IP Private (ví dụ 192.168.56.x/24), địa chỉ MAC 6 cặp số Hex và dòng default via ... chỉ ra IP Router/Gateway.',
        'arp -n hiển thị ánh xạ IP ↔ MAC của các máy đã từng giao tiếp trong LAN.',
      ],
      commonMistakes: [
        {
          mistake: 'Thấy IP máy ảo là 10.0.2.15 (của card NAT VirtualBox) và cố gắng lấy IP đó ping giữa 2 máy ảo gây Request timed out.',
          fix: '10.0.2.15 là IP NAT riêng của từng máy ảo. Để các máy giao tiếp với nhau, hãy kiểm tra IP của card Host-Only (thường là 192.168.56.x) bằng lệnh ip a.',
        },
      ],
    },
    exercise: 'Tính Subnet Mask, dải địa chỉ dùng được và địa chỉ Broadcast của mạng 10.10.20.0/25.',
    solution: 'Mask: 255.255.255.128 · Dải dùng được: 10.10.20.1 – 10.10.20.126 (126 máy) · Broadcast: 10.10.20.127.',
    recommendedLabId: 'subnet-osi',
  },

  'm4-b2': {
    id: 'm4-b2',
    moduleId: 'm4',
    lessonCode: 'Bài 4.2',
    title: 'Mô hình OSI 7 Tầng, TCP/IP, Đóng gói Packet & Frame',
    periods: 5,
    schedule: '05/03 – 10/03/2027',
    pdfPages: 'Trang 59–64',
    sources:
      'Computer Networks (5th Ed.) — Tanenbaum, Computer Networks Lecture Notes (MRCET), Week 1 — OSI Model & TCP/IP (InfoSec Write-ups), Wireshark User\'s Guide',
    summary:
      'Thuộc lòng 7 tầng OSI ↔ 4 tầng TCP/IP, quá trình Đóng gói/Mở gói (Data → Segment → Packet → Frame → Bit), so sánh TCP vs UDP, cơ chế Bắt tay 3 bước (SYN → SYN-ACK → ACK) và đọc gói tin bằng Wireshark/tcpdump.',
    objectives: [
      'Thuộc lòng và giải thích chức năng 7 tầng mô hình OSI (từ Physical lên Application) và ánh xạ sang 4 tầng mô hình TCP/IP thực tế.',
      'Mô tả chính xác quá trình Đóng gói (Encapsulation) và Mở gói (Decapsulation) dữ liệu qua từng tầng: Data → Segment → Packet → Frame → Bits.',
      'Phân biệt rõ giao thức TCP và UDP, hiểu trọn vẹn cơ chế Bắt tay 3 bước (TCP Three-way Handshake) và các cờ TCP (SYN, ACK, FIN, RST).',
      'Đọc hiểu cấu trúc các lớp gói tin khi mở bằng công cụ Wireshark (Ethernet Frame, IP Packet, TCP Segment, HTTP Data).',
    ],
    analogies: [
      {
        title: 'Gửi lá thư bí mật từ Hà Nội vào TP.HCM (7 tầng OSI)',
        body: 'Tầng 7–6–5: viết thư, bỏ phong bì khóa mã hóa (TLS) và ghi chú giữ phiên. Tầng 4 (Segment): chia thư thành tờ 1/3, 2/3, 3/3 và ghi số phòng nhận (Port); TCP yêu cầu ký nhận từng tờ, UDP gửi nhanh không cần ký. Tầng 3 (Packet): dán địa chỉ IP. Tầng 2 (Frame): dán biển số xe tải từng chặng (MAC) + kiểm lỗi CRC. Tầng 1 (Bits): bốc hàng chạy trên đường (cáp đồng/quang/Wi-Fi).',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Mô hình Tham chiếu OSI 7 Tầng (Mẹo: All People Seem To Need Data Processing)',
        body: 'Chia tầng giúp thiết bị mọi hãng giao tiếp chuẩn hóa với nhau; mỗi tầng chỉ phục vụ tầng ngay phía trên nó.',
        bullets: [
          'Tầng 7 Application: HTTP/HTTPS, DNS, SMTP, SSH. Tầng 6 Presentation: ASCII/UTF-8, nén gzip, SSL/TLS. Tầng 5 Session: quản lý phiên.',
          'Tầng 4 Transport (Segment): truyền đầu cuối theo Port (TCP, UDP). Tầng 3 Network (Packet): định địa chỉ IP, Routing, ICMP (ping).',
          'Tầng 2 Data Link (Frame): hop-to-hop bằng địa chỉ MAC, CRC (Ethernet, Wi-Fi). Tầng 1 Physical (Bit): tín hiệu điện/quang/sóng.',
        ],
      },
      {
        heading: 'Tiết 2: Mô hình Thực tế TCP/IP (4 Tầng) & Đóng gói (Encapsulation)',
        body: 'Internet thực tế chạy TCP/IP (Application = 5–7, Transport = 4, Internet = 3, Link = 1–2). Khi gửi đi, mỗi tầng gắn thêm Header (riêng Tầng 2 gắn thêm Trailer/Checksum ở cuối). Router chỉ mở đến Tầng 3 đọc IP Đích rồi đóng Frame mới gửi tiếp; máy đích mới mở lên Tầng 7.',
      },
      {
        heading: 'Tiết 3: Giao thức TCP, UDP & Bắt tay 3 bước (Three-way Handshake)',
        body: 'TCP hướng kết nối, tin cậy, đúng thứ tự (HTTPS, Email, SSH). UDP không kết nối, độ trễ cực thấp (DNS, VoIP, game, livestream). Nếu cổng đóng, Server trả cờ RST (Reset).',
        bullets: [
          '1. SYN: Client gửi cờ SYN=1 ("Xin chào, tôi muốn kết nối!").',
          '2. SYN-ACK: Server đáp SYN=1, ACK=1 ("Ok, tôi sẵn sàng!").',
          '3. ACK: Client xác nhận ACK=1 ("Đã nhận, bắt đầu truyền dữ liệu!").',
        ],
      },
      {
        heading: 'Tiết 4–5: Rủi ro theo Tầng OSI & Phân tích Gói tin với Wireshark',
        body: 'Bản đồ rủi ro: Tầng 1–2 (nghe lén cáp, ARP Spoofing); Tầng 3 (giả mạo IP, Ping Sweep); Tầng 4 (quét cổng Nmap SYN, SYN Flood); Tầng 7 (SQLi, XSS, giả mạo DNS). Wireshark gồm 3 khung: Packet List, Packet Details (từng tầng đóng gói) và Packet Bytes (Hex/ASCII). Display Filter nhanh: tcp.port == 80, icmp, http, dns.',
      },
    ],
    expertInsights: [
      {
        title: 'Hiểu TCP Handshake là chìa khóa hiểu Nmap & Tường lửa',
        body: 'Nmap -sS (SYN Scan / Half-open Scan) chỉ gửi SYN; nếu nhận SYN-ACK (cổng mở), nó lập tức gửi RST ngắt luôn không hoàn tất bước 3 — nhờ đó nhiều ứng dụng tầng 7 cũ không ghi log kết nối! Ngược lại, Firewall chế độ DROP sẽ im lặng vứt gói (không trả RST), buộc công cụ quét chờ hết timeout.',
      },
      {
        title: 'Sự thật: "Tường lửa Tầng 4 không chặn được lỗi SQL Injection"',
        body: 'Firewall Tầng 3–4 thấy gói tin vào đúng cổng 443 (hợp lệ!) nên cho qua; nó KHÔNG đọc mã lệnh SQL Injection nằm tận Tầng 7 (Application). Muốn chặn phải dùng Tường lửa Ứng dụng Web (WAF).',
      },
      {
        title: 'Kinh nghiệm phân tích sự cố bằng Wireshark Follow Stream',
        body: 'Khi nghi máy nhiễm mã độc gọi về C2, chuyên viên DFIR mở file .pcap → chuột phải gói tin nghi ngờ → Follow → TCP Stream (hoặc HTTP Stream) để ghép toàn bộ cuộc hội thoại rời rạc thành đoạn văn bản liền mạch.',
      },
    ],
    summaryTableTitle: 'Bảng Tổng hợp Mô hình OSI (7 Tầng) & Đóng gói Dữ liệu',
    summaryTable: {
      headers: ['Số tầng', 'Tên tầng OSI', 'TCP/IP', 'PDU', 'Giao thức / Địa chỉ tiêu biểu'],
      rows: [
        ['7', 'Application', 'Application', 'Data (APDU)', 'HTTP, HTTPS, DNS, SSH, SMTP'],
        ['6', 'Presentation', 'Application', 'Data', 'SSL/TLS (Mã hóa), JPEG, UTF-8'],
        ['5', 'Session', 'Application', 'Data', 'Quản lý phiên kết nối'],
        ['4', 'Transport', 'Transport', 'Segment', 'TCP, UDP / Port nguồn & đích'],
        ['3', 'Network', 'Internet', 'Packet', 'IP, ICMP / Địa chỉ IP'],
        ['2', 'Data Link', 'Link', 'Frame', 'Ethernet, Wi-Fi / Địa chỉ MAC'],
        ['1', 'Physical', 'Link', 'Bit (0/1)', 'Cáp đồng, Cáp quang, Sóng vô tuyến'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ Bắt tay 3 bước TCP (Three-way Handshake)',
      content: `[Client]                                   [Server (Đang LISTEN)]
   │ ────────── 1. SYN (Xin kết nối) ───────────► │
   │ ◄───── 2. SYN-ACK (Đồng ý + Xác nhận) ────── │
   │ ────────── 3. ACK (Xác nhận lại) ──────────► │
   │ ═══════ Kết nối thiết lập: Truyền Data ═══════ │`,
    },
    inlineQuiz: [
      {
        id: 'm4-b2-q1',
        question: 'Trong mô hình OSI 7 tầng, quá trình Đóng gói (Encapsulation) biến đổi đơn vị dữ liệu theo thứ tự nào từ Tầng 4 xuống Tầng 1?',
        options: [
          'Frame → Packet → Segment → Bit',
          'Segment → Packet → Frame → Bit',
          'Packet → Segment → Bit → Frame',
          'Bit → Frame → Packet → Segment',
        ],
        correctIndex: 1,
        explanation: 'Tầng 4 tạo Segment, Tầng 3 đóng gói thành Packet, Tầng 2 đóng thành Frame và Tầng 1 truyền đi thành Bit.',
      },
      {
        id: 'm4-b2-q2',
        question: 'Giao thức IP và công cụ kiểm tra kết nối ping (ICMP) hoạt động ở tầng nào của mô hình OSI?',
        options: ['Tầng 2 (Data Link)', 'Tầng 3 (Network)', 'Tầng 4 (Transport)', 'Tầng 7 (Application)'],
        correctIndex: 1,
        explanation: 'IP và ICMP là hai giao thức cốt lõi của Tầng 3 (Network / Internet Layer).',
      },
      {
        id: 'm4-b2-q3',
        question: 'Một Router trung gian trên Internet khi nhận được một khung dữ liệu từ mạng LAN để định tuyến sang mạng khác sẽ bóc tách tối đa đến tầng nào của mô hình OSI để đọc địa chỉ đích?',
        options: [
          'Tầng 7 (Application)',
          'Tầng 4 (Transport)',
          'Tầng 3 (Network — đọc địa chỉ IP đích)',
          'Chỉ đọc đến Tầng 1 (Physical)',
        ],
        correctIndex: 2,
        explanation: 'Router là thiết bị Tầng 3; nó mở Frame để lấy Packet, đọc IP đích trong Packet rồi đóng gói Frame mới gửi đi chặng tiếp theo.',
      },
      {
        id: 'm4-b2-q4',
        question: 'Thứ tự 3 gói tin trao đổi chuẩn xác trong cơ chế Bắt tay 3 bước (Three-way Handshake) của giao thức TCP là gì?',
        options: ['ACK → SYN → SYN-ACK', 'SYN → SYN-ACK → ACK', 'SYN → ACK → FIN', 'GET → 200 OK → ACK'],
        correctIndex: 1,
        explanation: 'Client gửi SYN → Server đáp SYN-ACK → Client chốt ACK.',
      },
      {
        id: 'm4-b2-q5',
        question: 'Tại sao một Tường lửa chỉ kiểm soát ở Tầng 4 (IP và Port) không thể phát hiện và chặn được một cuộc tấn công SQL Injection đi qua cổng 443?',
        options: [
          'Vì Tường lửa Tầng 4 không kiểm tra địa chỉ IP.',
          'Vì ở Tầng 4 kết nối tới cổng 443 là hợp lệ, còn nội dung mã lệnh SQL Injection nằm trong dữ liệu ở Tầng 7 (Application).',
          'Vì SQL Injection chạy ở Tầng 1 (Physical).',
          'Vì giao thức UDP không có cổng 443.',
        ],
        correctIndex: 1,
        explanation: 'Kiểm tra nội dung dữ liệu ứng dụng (HTTP/SQL) đòi hỏi thiết bị hiểu Tầng 7 như WAF (Web Application Firewall).',
      },
    ],
    labGuide: {
      title: 'Bắt & Đọc Gói tin Thực tế với tcpdump / Wireshark',
      steps: [
        {
          title: 'Bước 1: Mở Terminal thứ nhất bắt 10 gói tin ICMP',
          description: 'Dùng interface lo khi test loopback (hoặc card Host-Only khi test giữa 2 máy ảo):',
          code: {
            label: 'Bắt gói tin ICMP trên loopback',
            code: 'sudo tcpdump -i lo -nn -c 10 icmp',
          },
        },
        {
          title: 'Bước 2: Mở Terminal thứ hai gửi 3 gói ping',
          description: 'Nếu dùng Wireshark đồ họa, chọn Loopback: lo và nhập filter icmp || tcp.port == 8000:',
          code: {
            label: 'Gửi gói ping kiểm thử',
            code: 'ping -c 3 localhost',
          },
        },
      ],
      expectedOutput: [
        'Với ping, bạn thấy rõ từng cặp gói tin ICMP echo request và ICMP echo reply (Tầng 3).',
        'Khi bắt lưu lượng HTTP Lab bằng Wireshark, thấy rõ 3 gói tin [SYN], [SYN, ACK], [ACK] trước gói HTTP GET.',
      ],
      commonMistakes: [
        {
          mistake: 'Chọn nhầm card mạng (ví dụ eth0 khi test loopback, hoặc Wi-Fi khi test Host-Only) khiến màn hình trống trơn.',
          fix: 'Kiểm tra trước đường đi bằng lệnh ip route get <IP_đích> rồi chọn đúng tên card đó trong Wireshark/tcpdump.',
        },
      ],
    },
    exercise: 'Tại sao DNS mặc định chạy trên UDP 53 nhưng khi đồng bộ Zone Transfer lại chuyển sang TCP 53?',
    solution: 'UDP 53 gọn nhẹ cho truy vấn nhỏ; TCP 53 dùng khi Zone Transfer dữ liệu lớn hoặc gói >512 byte cần đảm bảo độ tin cậy và thứ tự.',
    recommendedLabId: 'subnet-osi',
  },

  'm4-b3': {
    id: 'm4-b3',
    moduleId: 'm4',
    lessonCode: 'Bài 4.3',
    title: 'Mở rộng Mạng & Thiết bị Mạng (Port Forwarding, Firewall, VPN, Router, Switch)',
    periods: 4,
    schedule: '11/03 – 14/03/2027',
    pdfPages: 'Trang 64–68',
    sources:
      'Computer Networks (5th Ed.) — Tanenbaum, Build network security policies — Layer 4 Firewall (Cloudflare Docs), Lộ Trình Học An Ninh Mạng, CyberSkills: Case Studies (2026)',
    summary:
      'Phân biệt Switch (Tầng 2, VLAN), Router (Tầng 3, NAT/Port Forwarding), Firewall Stateful L4 (5-tuple, Default Deny), kiến trúc DMZ và đường hầm VPN (Site-to-Site/Remote Access, bắt buộc MFA).',
    objectives: [
      'Phân biệt chính xác nguyên lý hoạt động của các thiết bị mạng: Switch (Tầng 2), Router (Tầng 3) và Firewall (Tầng 3–4 & Tầng 7).',
      'Hiểu rõ cơ chế Port Forwarding (NAT chuyển tiếp cổng) — cách đưa một dịch vụ nội bộ ra Internet và các rủi ro đi kèm.',
      'Thiết kế được tập luật Tường lửa Tầng 4 cơ bản (Network Security Policies) theo nguyên tắc từ chối mặc định (Default Deny) trên Linux (ufw).',
      'Giải thích bản chất VPN (Mạng riêng ảo) trong việc tạo đường hầm mã hóa nối nhân viên từ xa hoặc các chi nhánh công ty về mạng nội bộ an toàn.',
    ],
    analogies: [
      {
        title: 'Khu đô thị có cổng bảo vệ và đường hầm riêng',
        body: 'Switch (Tầng 2) là nhân viên chia thư cùng tầng nhìn số ghế (MAC). Router (Tầng 3) là trạm giao thông liên tỉnh tra bản đồ (Routing Table) theo IP Đích. Port Forwarding là dặn bảo vệ: "Ai gọi cửa 80, dẫn thẳng vào 192.168.1.50". Firewall là bảo vệ cầm danh sách nội quy chặn ngay cửa. VPN là đoàn xe bọc thép đi đường hầm mã hóa xuyên thành phố Internet.',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Thiết bị Mạng Cốt lõi — Switch (Tầng 2) vs Router (Tầng 3)',
        body: 'Switch duy trì Bảng địa chỉ MAC (MAC Address Table) để chuyển Frame đúng cổng đích trong LAN (khác Hub phát tán mọi cổng) và hỗ trợ chia VLAN tách phòng ban. Router nối các mạng khác nhau, bóc Frame đọc IP đích trong Packet, tra Routing Table (Store-and-forward) và thực hiện NAT.',
      },
      {
        heading: 'Tiết 2: Port Forwarding (DNAT) & Tường lửa Tầng 4 (Cloudflare Docs)',
        body: 'Port Forwarding ánh xạ IP_Public:Port về IP_Private:Port bên trong LAN (mở bừa bãi sẽ phơi máy nội bộ ra Internet). Layer 4 Firewall kiểm soát theo 5 thông số (5-tuple): IP Nguồn, IP Đích, Port Nguồn, Port Đích, Giao thức (TCP/UDP/ICMP).',
        bullets: [
          'Stateful Firewall nhớ kết nối hợp lệ do máy bên trong mở ra để tự cho gói phản hồi về, chặn kết nối lạ từ ngoài chọc vào.',
          'Nguyên tắc vàng: Default Deny (từ chối mặc định) — chỉ mở đúng cổng thật sự cần (Allowlist).',
        ],
      },
      {
        heading: 'Tiết 3–4: Mạng Riêng Ảo (VPN) & Kiến trúc DMZ',
        body: 'VPN tạo mạng phủ bảo mật (overlay network) qua đường hầm mã hóa (IPsec, WireGuard, OpenVPN): gồm Site-to-Site VPN (nối chi nhánh) và Remote Access VPN (nhân viên từ xa). DMZ (Demilitarized Zone) đặt Web Server công khai giữa Firewall ngoài và Firewall trong để bảo vệ Internal LAN.',
      },
    ],
    expertInsights: [
      {
        title: 'Colonial Pipeline (2021) & UK Legal Aid Agency (05/2025)',
        body: 'Không cần siêu vũ khí zero-day — cả hai sự cố lớn đều bắt nguồn từ tài khoản VPN cũ chưa thu hồi và thiếu MFA, cho phép kẻ tấn công đi thẳng vào mạng nội bộ! VPN là cửa ngõ trực tiếp nên bắt buộc gắn MFA và rà soát thu hồi tài khoản nhân viên nghỉ việc ngay lập tức.',
      },
      {
        title: 'Thảm họa "Rule Drift" & Luật Any-Any-Allow trên Tường lửa',
        body: 'Mở tạm Allow Any → Any để xử lý lỗi gấp rồi quên đóng lại khiến bảng luật phình to chồng chéo theo thời gian (Rule Drift). Chuyên gia luôn kiểm toán định kỳ các luật tường lửa mỗi quý.',
      },
      {
        title: 'Cảnh giác với Zeroday vào thiết bị biên (VPN / Router)',
        body: 'Giai đoạn 2025–2026 ghi nhận hàng loạt lỗ hổng nghiêm trọng nhắm vào thiết bị biên như Ivanti, SonicWall, Juniper. Bắt buộc giám sát log chặt chẽ và cập nhật firmware khẩn cấp ngay khi hãng vá lỗi.',
      },
    ],
    summaryTableTitle: 'Bảng So sánh Các Thiết bị & Công nghệ Mạng',
    summaryTable: {
      headers: ['Thiết bị / Công nghệ', 'Tầng OSI', 'Căn cứ xử lý chính', 'Vai trò An ninh mạng'],
      rows: [
        ['Switch', 'Tầng 2', 'Địa chỉ MAC', 'Chuyển mạch nội bộ LAN, chia VLAN cô lập phòng ban'],
        ['Router', 'Tầng 3', 'Địa chỉ IP', 'Định tuyến liên mạng, thực hiện NAT & Port Forwarding'],
        ['Layer 4 Firewall', 'Tầng 3–4', 'IP, Port, Giao thức', 'Chặn/cho phép kết nối theo nguyên tắc Default Deny'],
        ['VPN', 'Tầng 3–7', 'Đường hầm mã hóa', 'Bảo vệ dữ liệu từ xa, bắt buộc đi kèm MFA'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ Kiến trúc Mạng Doanh nghiệp Chuẩn (DMZ + Internal LAN)',
      content: `[Internet] ◄══(VPN + MFA)══► [Nhân viên làm việc từ xa]
    │
    ▼
[Router / Firewall Ngoài] ──(Port 443)──► [Vùng DMZ: Web Server / Reverse Proxy]
                                                │
                                      [Firewall Lớp Trong] (Chỉ cho phép kết nối cần thiết)
                                                │
                                                ▼
                               [Mạng Nội bộ (Internal LAN): Database, AD, Nhân viên]`,
    },
    inlineQuiz: [
      {
        id: 'm4-b3-q1',
        question: 'Thiết bị mạng nào hoạt động chính ở Tầng 2 (Data Link) và sử dụng Bảng địa chỉ MAC để chuyển khung dữ liệu (Frame) đến đúng cổng của máy nhận trong cùng mạng LAN?',
        options: ['Router', 'Switch', 'Modem quay số', 'Web Application Firewall (WAF)'],
        correctIndex: 1,
        explanation: 'Switch Tầng 2 học địa chỉ MAC theo từng cổng vật lý để chuyển tiếp Frame chính xác.',
      },
      {
        id: 'm4-b3-q2',
        question: 'Tính năng Port Forwarding trên Router dùng để làm gì?',
        options: [
          'Tự động mã hóa toàn bộ ổ cứng máy tính.',
          'Chuyển tiếp lưu lượng từ một cổng trên IP Public của Router đi vào một máy chủ cụ thể (IP Private + Port) nằm trong mạng LAN nội bộ.',
          'Ngăn không cho bất kỳ máy nào trong LAN truy cập Internet.',
          'Thay thế hoàn toàn phần mềm diệt virus.',
        ],
        correctIndex: 1,
        explanation: 'Port Forwarding ánh xạ IP_Public:Port vào IP_Private:Port bên trong LAN.',
      },
      {
        id: 'm4-b3-q3',
        question: 'Nguyên tắc cấu hình Tường lửa Tầng 4 an toàn nhất cho máy chủ là gì?',
        options: [
          'Cho phép mọi cổng mở mặc định (Default Allow), chỉ chặn vài IP xấu.',
          'Từ chối tất cả lưu lượng đi vào theo mặc định (Default Deny), chỉ mở chính xác những Port và IP thực sự cần thiết.',
          'Mở toàn bộ cổng từ 1 đến 1024.',
          'Tắt tường lửa để mạng chạy nhanh hơn.',
        ],
        correctIndex: 1,
        explanation: 'Nguyên tắc Default Deny (Allowlist) thu nhỏ tối đa bề mặt tấn công của máy chủ.',
      },
      {
        id: 'm4-b3-q4',
        question: 'Bài học thực tế lớn nhất rút ra từ các sự cố xâm nhập qua VPN (như Colonial Pipeline) là gì?',
        options: [
          'Không bao giờ nên dùng VPN.',
          'Tài khoản VPN phải được kích hoạt xác thực đa yếu tố (MFA) và thu hồi ngay khi tài khoản cũ không còn sử dụng.',
          'VPN chỉ dùng được trong cùng một phòng.',
          'Chỉ cần đặt mật khẩu VPN dài 6 ký tự là đủ.',
        ],
        correctIndex: 1,
        explanation: 'Cổng VPN nếu thiếu MFA và quên rà soát tài khoản cũ sẽ trở thành lối vào trực tiếp mạng nội bộ.',
      },
      {
        id: 'm4-b3-q5',
        question: 'Mục đích của việc xây dựng vùng mạng đệm DMZ trong doanh nghiệp là gì?',
        options: [
          'Để nhân viên chơi game nhanh hơn.',
          'Để tách biệt các máy chủ phải công khai ra Internet (như Web Server) khỏi mạng nội bộ chứa Database và dữ liệu nhạy cảm, giảm thiểu thiệt hại nếu Web Server bị tấn công.',
          'Để không cần sử dụng địa chỉ IP.',
          'Để thay thế hoàn toàn hệ điều hành Windows.',
        ],
        correctIndex: 1,
        explanation: 'DMZ tạo lớp đệm cách ly; kẻ tấn công chiếm được Web Server ở DMZ vẫn bị tường lửa lớp trong chặn lại trước khi chạm tới Internal LAN.',
      },
    ],
    labGuide: {
      title: 'Cấu hình Tường lửa ufw Theo Nguyên tắc Default Deny trên Linux',
      steps: [
        {
          title: 'Bước 1: Kiểm tra trạng thái & Thiết lập luật chuẩn Default Deny',
          description: 'Mở Terminal trên Ubuntu/Kali và chạy từng lệnh (cẩn thận không tự khóa cổng SSH nếu đang điều khiển từ xa!):',
          code: {
            label: 'Cấu hình UFW chuẩn an toàn',
            code: '# 1. Xem trạng thái hiện tại\nsudo ufw status verbose\n\n# 2. Chính sách mặc định: Chặn tất cả chiều vào, cho phép chiều ra\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\n\n# 3. Chỉ mở SSH (22) cho dải mạng Lab Host-Only và mở cổng Web Lab (8000)\nsudo ufw allow from 192.168.56.0/24 to any port 22 proto tcp\nsudo ufw allow 8000/tcp\n\n# 4. Bật tường lửa và xem bảng luật\nsudo ufw enable\nsudo ufw status numbered',
          },
        },
      ],
      expectedOutput: [
        'sudo ufw status verbose hiển thị Status: active, Default: deny (incoming), allow (outgoing).',
        'Bảng luật chỉ liệt kê đúng 2 luật cho phép cổng 22 (từ 192.168.56.0/24) và cổng 8000. Mọi cổng khác (3306, 445...) đều bị chặn.',
      ],
      commonMistakes: [
        {
          mistake: 'Đang SSH từ xa mà gõ default deny incoming rồi enable ngay khi chưa chạy ufw allow 22/tcp.',
          fix: 'Kết nối SSH sẽ bị cắt đứt ngay lập tức! Luôn mở cổng SSH (allow 22/tcp) TRƯỚC khi bật ufw enable và chụp Snapshot máy ảo trước khi thử.',
        },
      ],
    },
    exercise: 'Viết luật UFW chỉ cho phép máy IP 192.168.56.10 truy cập cổng MySQL 3306 và chặn tất cả chiều vào còn lại.',
    solution: 'sudo ufw default deny incoming && sudo ufw allow from 192.168.56.10 to any port 3306 proto tcp && sudo ufw enable.',
  },
};
