import { LessonItem } from '../types/curriculum';

export const LESSONS_M5: Record<string, LessonItem> = {
  'm5-b1': {
    id: 'm5-b1',
    moduleId: 'm5',
    lessonCode: 'Bài 5.1',
    title: 'Cách Web Hoạt động (DNS, HTTP/HTTPS, GET/POST, Mã 200/404, API & Backend)',
    periods: 5,
    schedule: '18/03 – 22/03/2027',
    pdfPages: 'Trang 72–77',
    sources:
      'MDN: How the web works, MDN: Overview of HTTP, MDN: What is a web server?, Computer Networks (5th Ed.) — Tanenbaum, What is TLS? (Cloudflare)',
    summary:
      'Giải thích trọn vẹn hành trình một trang web từ DNS → TCP/TLS → HTTP Request → Backend/API → HTTP Response → Render, giải phẫu URL, phân biệt GET/POST/PUT/DELETE, mã trạng thái 2xx–5xx và bảo mật Cookies (HttpOnly/Secure/SameSite).',
    objectives: [
      'Giải thích trọn vẹn hành trình một trang Web từ lúc người dùng gõ URL vào trình duyệt đến khi trang web hiển thị hoàn chỉnh (DNS → TCP/TLS → HTTP Request → Backend/API → HTTP Response → Render).',
      'Phân biệt cấu trúc một địa chỉ URL (Protocol, Subdomain, Domain, Port, Path, Query String) và hiểu cơ chế phân giải tên miền DNS.',
      'Đọc hiểu cấu trúc thông điệp HTTP (Request Line, Headers, Body), phân biệt các phương thức GET, POST, PUT, DELETE và các nhóm mã trạng thái (2xx, 3xx, 4xx, 5xx).',
      'Phân biệt giao diện Frontend (HTML/CSS/JS), API (JSON) và Backend/Database, đồng thời hiểu lý do HTTP là giao thức Stateless cần đến Cookies / Session / Token.',
    ],
    analogies: [
      {
        title: 'Gọi điện đặt hàng (DNS, HTTP/HTTPS, GET/POST & Cookies)',
        body: 'DNS giống danh bạ điện thoại giúp dịch tên quán shop.example.com ra số IP. HTTP là nói to giữa chốn đông người (dễ bị nghe lén), còn HTTPS là nói qua đường dây mã hóa bí mật (TLS). GET là hỏi xem thực đơn (lộ ngay trên thanh URL), POST là điền phiếu kín gửi mật khẩu trong phần Body. Cookies/Session là thẻ khách hàng thân thiết vì HTTP vốn "hay quên" (Stateless).',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Giải phẫu URL & Hệ thống Phân giải Tên miền (DNS)',
        body: 'Ví dụ URL: https://api.example.com:443/v1/users?id=42#profile gồm Scheme (https://), Subdomain/Domain (api.example.com), Port (:443), Path (/v1/users) và Query String (?id=42 — nơi hay phát sinh SQLi/XSS).',
        bullets: [
          'Chuỗi truy vấn DNS: Cache cục bộ → Recursive Resolver (ISP hoặc 8.8.8.8 / 1.1.1.1) → Root DNS (.) → TLD DNS (.com) → Authoritative DNS lấy bản ghi A (IPv4) hoặc AAAA (IPv6).',
          'Rủi ro DNS Spoofing / Cache Poisoning: đầu độc bộ nhớ đệm DNS trả IP giả mạo. Phòng thủ bằng DNSSEC và DNS over HTTPS (DoH).',
        ],
      },
      {
        heading: 'Tiết 2: Giao thức HTTP (Stateless) & HTTPS (TLS)',
        body: 'HTTP hoạt động theo cặp Request–Response trên nền TCP và không tự nhớ lịch sử (Stateless), nên phải dùng Cookies (Set-Cookie / Cookie) hoặc JWT Token (Authorization: Bearer ...) để duy trì phiên.',
        bullets: [
          '3 trụ cột của TLS (HTTPS): (1) Mã hóa (Encryption) chống nghe lén; (2) Xác thực (Authentication) qua chứng chỉ số của CA; (3) Toàn vẹn (Integrity) đảm bảo gói tin không bị sửa giữa đường.',
        ],
        code: {
          label: 'Mẫu HTTP Request & Response thực tế',
          code: 'GET /api/profile?id=105 HTTP/1.1\nHost: bank.local\nCookie: session_id=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...\n\nHTTP/1.1 200 OK\nContent-Type: application/json\nSet-Cookie: session_id=...; HttpOnly; Secure; SameSite=Strict',
        },
      },
      {
        heading: 'Tiết 3: Phương thức HTTP, Headers & 5 Nhóm Mã Trạng thái',
        body: 'Phương thức phổ biến: GET (lấy dữ liệu qua URL), POST (gửi dữ liệu trong Body — dùng cho đăng nhập/tạo mới), PUT/PATCH (cập nhật), DELETE (xóa), OPTIONS (hỏi phương thức hỗ trợ). Headers quan trọng: Host, User-Agent, Cookie, Authorization, Content-Type.',
        bullets: [
          '1xx (Thông tin) · 2xx (Thành công: 200 OK, 201 Created, 204 No Content).',
          '3xx (Chuyển hướng: 301, 302).',
          '4xx (Lỗi Client: 400 Bad Request, 401 Unauthorized — chưa đăng nhập, 403 Forbidden — thiếu quyền, 404 Not Found).',
          '5xx (Lỗi Server: 500 Internal Server Error — dấu hiệu vàng khi kiểm thử lỗ hổng, 503 Service Unavailable).',
        ],
      },
      {
        heading: 'Tiết 4–5: Frontend, API, Backend & Quan sát DevTools / curl',
        body: 'Frontend (HTML/CSS/JS chạy trên trình duyệt) giao tiếp với Backend (xử lý nghiệp vụ, AuthN/AuthZ, đọc/ghi Database) thông qua RESTful API (JSON). Luồng trọn vẹn: gõ URL → DNS → TCP/TLS → HTTP Request → Reverse Proxy → API/Backend → Database → HTTP Response → Trình duyệt vẽ DOM.',
      },
    ],
    expertInsights: [
      {
        title: 'Nhìn Status Code 403 vs 404 vs 500 đoán ngay "bệnh" của Server',
        body: 'Thấy 403 Forbidden tại /admin nghĩa là trang quản trị CÓ tồn tại và đang bị chặn quyền (đáng kiểm tra vượt quyền). Thấy 500 Internal Server Error khi chèn dấu nháy đơn \' vào ?id=1\' là dấu hiệu mạnh cho thấy đầu vào làm sập câu lệnh Backend (nghi ngờ SQL Injection!).',
      },
      {
        title: 'Đừng nhầm lẫn: "Có ổ khóa HTTPS nghĩa là trang web an toàn tuyệt đối"',
        body: 'Kẻ lừa đảo hoàn toàn xin được chứng chỉ TLS miễn phí (Let\'s Encrypt) cho tên miền giả mạo chỉ trong 2 phút. HTTPS chỉ đảm bảo đường truyền được mã hóa, KHÔNG đảm bảo chủ nhân máy chủ đó là người tốt.',
      },
      {
        title: 'Lỗ hổng bảo mật ở Cookie Phiên đăng nhập',
        body: 'Nếu Server cấp Cookie phiên mà quên gắn 2 cờ HttpOnly (cấm JavaScript đọc Cookie → giảm thiệt hại XSS) và Secure (chỉ gửi Cookie qua HTTPS), phiên đăng nhập của người dùng rất dễ bị đánh cắp.',
      },
    ],
    summaryTableTitle: 'Bảng Mã Trạng thái HTTP Cốt lõi',
    summaryTable: {
      headers: ['Mã', 'Nhóm', 'Ý nghĩa', 'Ý nghĩa với Người học ANM'],
      rows: [
        ['200', '2xx (Success)', 'Yêu cầu thành công', 'Trang/API trả dữ liệu bình thường'],
        ['301 / 302', '3xx (Redirect)', 'Chuyển hướng sang URL mới', 'Kiểm tra chuyển hướng tới login hay lỗi Open Redirect'],
        ['401', '4xx (Client Error)', 'Chưa xác thực (Chưa đăng nhập)', 'Cần gửi kèm Token/Cookie hợp lệ'],
        ['403', '4xx (Client Error)', 'Bị cấm truy cập (Không đủ quyền)', 'Tài nguyên có tồn tại nhưng bị khóa quyền'],
        ['404', '4xx (Client Error)', 'Không tìm thấy tài nguyên', 'Đường dẫn sai hoặc không tồn tại'],
        ['500', '5xx (Server Error)', 'Lỗi nội bộ phía Server', 'Cảnh báo dữ liệu gửi lên đã gây lỗi xử lý ở Backend'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ Toàn cảnh 6 Bước Tải một Trang Web',
      content: `1. [Người dùng] gõ https://example.com/login
       │
2. [Trình duyệt] ──(UDP Port 53)──► [DNS Server] ──► Trả về IP thật của Server
       │
3. [Trình duyệt] ◄═(TCP 3-way Handshake + TLS Encryption trên Port 443)═► [Web Server]
       │
4. [Trình duyệt] gửi HTTP Request (GET /login + Headers + Cookies)
       │
5. [Backend / API] kiểm tra quyền & truy vấn [Database] ──► Tạo HTML / JSON
       │
6. [Web Server] trả HTTP Response (200 OK + Nội dung) ──► Trình duyệt hiển thị`,
    },
    inlineQuiz: [
      {
        id: 'm5-b1-q1',
        question: 'Trong quá trình tải một trang web, vai trò chính xác của hệ thống DNS là gì?',
        options: [
          'Mã hóa toàn bộ nội dung trang web.',
          'Phân giải tên miền dễ nhớ (ví dụ example.com) thành địa chỉ IP để máy tính tìm thấy nhau trên mạng.',
          'Lưu trữ mật khẩu người dùng.',
          'Chặn quảng cáo trên trình duyệt.',
        ],
        correctIndex: 1,
        explanation: 'DNS hoạt động như danh bạ của Internet, ánh xạ Tên miền ↔ Địa chỉ IP.',
      },
      {
        id: 'm5-b1-q2',
        question: 'Tại sao ứng dụng Web phải sử dụng Cookies hoặc Token để duy trì trạng thái đăng nhập của người dùng qua nhiều trang?',
        options: [
          'Vì giao thức HTTP là giao thức Stateless (không tự lưu trạng thái giữa các lần Request/Response).',
          'Vì trình duyệt không hỗ trợ phương thức GET.',
          'Vì địa chỉ IP luôn thay đổi mỗi giây.',
          'Vì HTML không hiển thị được chữ tiếng Việt.',
        ],
        correctIndex: 0,
        explanation: 'Bản chất HTTP không nhớ kết nối trước đó, nên cần Cookie/Token gửi kèm trong mỗi Request.',
      },
      {
        id: 'm5-b1-q3',
        question: 'Ba trụ cột bảo mật mà giao thức TLS (trong HTTPS) mang lại cho kết nối Web là gì?',
        options: [
          'Nén ảnh, tăng tốc CPU và chặn spam.',
          'Mã hóa (Encryption), Xác thực máy chủ (Authentication) và Toàn vẹn dữ liệu (Integrity).',
          'Tự động sửa lỗi code JavaScript.',
          'Ẩn hoàn toàn địa chỉ IP của người dùng.',
        ],
        correctIndex: 1,
        explanation: 'TLS đảm bảo dữ liệu không bị nghe lén (Encryption), đúng máy chủ (Certificate Authentication) và không bị sửa đổi giữa đường (Integrity).',
      },
      {
        id: 'm5-b1-q4',
        question: 'Khi gửi yêu cầu tới một API và nhận lại mã trạng thái 403 Forbidden, điều đó cho biết gì?',
        options: [
          'Đường dẫn API không tồn tại trên máy chủ.',
          'Máy chủ hiểu yêu cầu nhưng từ chối cấp quyền truy cập vào tài nguyên đó.',
          'Máy chủ bị sập do lỗi code Backend.',
          'Yêu cầu đã thành công mỹ mãn.',
        ],
        correctIndex: 1,
        explanation: '403 Forbidden nghĩa là bị từ chối phân quyền (khác với 404 là không tìm thấy và 500 là lỗi Server).',
      },
      {
        id: 'm5-b1-q5',
        question: 'Khi truyền dữ liệu nhạy cảm như mật khẩu đăng nhập lên Web Server, phương thức HTTP nào phải được sử dụng (kết hợp HTTPS) để không phơi bày dữ liệu trên thanh địa chỉ URL?',
        options: ['GET', 'POST (dữ liệu nằm trong Request Body)', 'HEAD', 'TRACE'],
        correctIndex: 1,
        explanation: 'POST đưa dữ liệu vào Body thay vì gắn lên URL như GET (vốn bị lưu vào lịch sử trình duyệt và log proxy).',
      },
    ],
    labGuide: {
      title: 'Soi Luồng HTTP với DevTools & curl',
      steps: [
        {
          title: 'Bước 1: Dùng curl kiểm tra DNS và HTTP Headers thực tế',
          description: 'Mở Terminal trên máy ảo có Internet hoặc máy thật để tra cứu DNS và xem Header phản hồi:',
          code: {
            label: 'Tra cứu DNS & kiểm tra Header HTTPS',
            code: '# 1. Tra cứu địa chỉ IP của một tên miền bằng DNS\nnslookup example.com\n\n# 2. Gửi HTTP HEAD Request xem Status Code và Headers trả về\ncurl -I https://example.com',
          },
        },
        {
          title: 'Bước 2: Quan sát Request/Response trên Trình duyệt',
          description: 'Mở Chrome/Firefox → nhấn F12 mở Developer Tools → chọn tab Network → truy cập https://example.com → bấm dòng đầu tiên xem mục Headers (Request Method: GET, Status Code: 200 OK, Remote Address: ...:443) và Response.',
        },
      ],
      expectedOutput: [
        'nslookup example.com trả về địa chỉ IPv4/IPv6 tương ứng.',
        'curl -I https://example.com in ra HTTP/2 200 kèm các header phản hồi từ Server.',
        'Trong Chrome DevTools, cột Status hiển thị 200, cột Protocol hiển thị h2 hoặc http/1.1.',
      ],
      commonMistakes: [
        {
          mistake: 'Mở tab Network trong DevTools sau khi trang web đã tải xong nên thấy danh sách trống trơn.',
          fix: 'Luôn mở tab Network trước rồi nhấn F5 (Tải lại trang) để trình duyệt ghi lại toàn bộ các gói tin từ đầu.',
        },
      ],
    },
    exercise: 'Giải thích ý nghĩa 3 cờ Cookie: HttpOnly, Secure và SameSite. Vì sao HTTPS không dùng trực tiếp RSA để mã hóa toàn bộ trang web?',
    solution: 'HttpOnly chặn JS đọc cookie; Secure chỉ gửi qua HTTPS; SameSite chặn gửi chéo trang (CSRF). RSA quá chậm nên HTTPS chỉ dùng ECDHE/RSA khi bắt tay để trao đổi khóa phiên AES nhanh gấp nghìn lần.',
    recommendedLabId: 'sqli-cookie',
  },

  'm5-b2': {
    id: 'm5-b2',
    moduleId: 'm5',
    lessonCode: 'Bài 5.2',
    title: 'Tam giác CIA & Khái niệm Mật mã Cơ bản',
    periods: 3,
    schedule: '23/03 – 26/03/2027',
    pdfPages: 'Trang 77–80',
    sources:
      'The CIA Triad Explained (freeCodeCamp), Cybersecurity, CIA Triad & Cryptography Basics (Scope In Science), Computer Networks (5th Ed.) — Tanenbaum, What is SSH? (Cloudflare)',
    summary:
      'Phân tích sự cố theo Tam giác CIA (Confidentiality, Integrity, Availability), phân biệt rạch ròi Mã hóa Đối xứng (AES-256), Bất đối xứng (RSA/ECC) và Hàm băm một chiều (SHA-256), cách lưu mật khẩu chuẩn (Salt + Argon2/bcrypt) và xu hướng Double Extortion Ransomware.',
    objectives: [
      'Phân tích mọi tình huống an ninh mạng dựa trên 3 trụ cột cốt lõi của Tam giác CIA: Tính Bí mật (Confidentiality), Tính Toàn vẹn (Integrity) và Tính Sẵn sàng (Availability).',
      'Phân biệt rạch ròi 3 khái niệm nền tảng của Mật mã học: Mã hóa Đối xứng (Symmetric — AES), Mã hóa Bất đối xứng (Asymmetric — RSA) và Hàm băm một chiều (Hashing — SHA-256).',
      'Hiểu cách kết hợp cả 3 công nghệ mật mã trong thực tế: Chữ ký số (Digital Signature), PKI/Chứng chỉ số, giao thức HTTPS (TLS) và SSH.',
      'Áp dụng đúng thuật toán cho từng bài toán bảo mật (lưu mật khẩu, mã hóa ổ đĩa, trao đổi khóa qua mạng công cộng, kiểm tra toàn vẹn tệp).',
    ],
    analogies: [
      {
        title: 'Gửi hòm vàng và bản hợp đồng (Tam giác CIA)',
        body: 'Confidentiality (Bí mật): không để kẻ trộm nhìn thấy bên trong hòm. Integrity (Toàn vẹn): đảm bảo số tiền 100 triệu trên hợp đồng không bị sửa thành 1 tỷ. Availability (Sẵn sàng): đường giao hàng thông suốt, đúng giờ đối tác cần là nhận được hàng.',
      },
      {
        title: 'Két sắt 1 chìa (AES) vs Hòm thư 2 chìa (RSA) vs Máy xay sinh tố (SHA-256)',
        body: 'AES giống két sắt dùng 1 chìa giống hệt nhau — khóa/mở cực nhanh nhưng khó gửi chìa qua mạng an toàn. RSA có 2 chìa: Public Key là ổ khóa mở phát miễn phí cho cả thế giới, Private Key là chìa duy nhất trong túi bạn. Hashing (SHA-256) giống máy xay sinh tố: sửa 1 hạt bụi (dấu phẩy) thì ly sinh tố đổi màu hoàn toàn, và KHÔNG ép ngược lại thành quả táo gốc được!',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Tam giác CIA — Kim chỉ nam của Mọi Quyết định Bảo mật',
        body: 'Mọi giải pháp bảo mật đều phải cân bằng 3 đỉnh CIA với tính tiện dụng và chi phí thực tế:',
        bullets: [
          'Confidentiality (Tính Bí mật): Chống nghe lén, lộ DB, mất mật khẩu → bảo vệ bằng AES/TLS, kiểm soát truy cập, MFA.',
          'Integrity (Tính Toàn vẹn): Chống sửa gói tin MITM, sửa giao dịch/log → bảo vệ bằng SHA-256, chữ ký số, HMAC, phân quyền ghi chặt.',
          'Availability (Tính Sẵn sàng): Chống DoS/DDoS, Ransomware, hỏng phần cứng → bảo vệ bằng Backup 3-2-1, dự phòng, cân bằng tải.',
        ],
      },
      {
        heading: 'Tiết 2: Mã hóa Đối xứng (AES) vs Bất đối xứng (RSA/ECC)',
        body: 'Đối xứng (AES-128/256, ChaCha20; tuyệt đối bỏ DES cũ) dùng 1 khóa bí mật, rất nhanh cho ổ đĩa BitLocker, backup, luồng HTTPS nhưng gặp bài toán chia sẻ khóa ban đầu.',
        bullets: [
          'Bất đối xứng (RSA, ECC) dùng cặp khóa Public Key (công khai) và Private Key (bí mật tuyệt đối).',
          'Bảo mật: mã hóa bằng Public Key người nhận (chỉ chủ Private Key mở được). Chữ ký số: ký bằng Private Key người gửi (ai cũng xác minh bằng Public Key).',
          'Hybrid Encryption (TLS/SSH): Dùng Bất đối xứng trao đổi khóa phiên nhỏ gọn lúc đầu, sau đó dùng AES đối xứng mã hóa toàn bộ dữ liệu tốc độ cao.',
        ],
      },
      {
        heading: 'Tiết 3: Hàm băm Một chiều (SHA-256) & Lưu trữ Mật khẩu An toàn',
        body: 'Hàm băm biến đầu vào bất kỳ thành chuỗi cố định (SHA-256 = 256 bit = 64 ký tự Hex) với 3 tính chất: Một chiều, Hiệu ứng tuyết lở (đổi 1 bit đổi hết đầu ra) và Kháng va chạm. MD5 và SHA-1 đã bị phá vỡ tính kháng va chạm — không dùng bảo mật nữa.',
        bullets: [
          'Lưu mật khẩu đúng chuẩn: thêm chuỗi ngẫu nhiên Salt riêng từng user để chống Rainbow Table, rồi băm bằng thuật toán cố tình làm chậm (Argon2 hoặc bcrypt) chống GPU brute-force.',
        ],
      },
    ],
    expertInsights: [
      {
        title: 'Ransomware đánh thẳng vào cả Availability lẫn Confidentiality (Double Extortion)',
        body: 'Từ giai đoạn 2024–2026, xu hướng Tống tiền kép lên ngôi: tin tặc đánh cắp toàn bộ dữ liệu nhạy cảm ra ngoài trước khi mã hóa máy chủ (đánh cả vào Bí mật lẫn Sẵn sàng), đe dọa tung lên mạng nếu nạn nhân không trả tiền dù có bản Backup.',
      },
      {
        title: 'Đừng bao giờ "Tự chế thuật toán mã hóa" (Don\'t roll your own crypto)',
        body: 'Theo giáo trình Computer Networks (Tanenbaum), nếu bạn dùng chuẩn AES-256 cả thế giới cùng kiểm chứng và vá lỗi; nhưng nếu tự chế thuật toán riêng, chuyên gia mật mã sẽ phá vỡ nó chỉ trong vài giờ!',
      },
      {
        title: 'Thảm họa lưu mật khẩu bằng MD5 không Salt',
        body: 'Chỉ cần có chuỗi hash MD5 không Salt từ DB, công cụ hashcat chạy trên GPU hiện đại có thể dò ra mật khẩu 8 ký tự thông thường chỉ trong vài giây.',
      },
    ],
    summaryTableTitle: 'Bảng Phân biệt 3 Công nghệ Mật mã Cốt lõi',
    summaryTable: {
      headers: ['Tiêu chí', 'Mã hóa Đối xứng', 'Mã hóa Bất đối xứng', 'Hàm băm (Hashing)'],
      rows: [
        ['Số lượng khóa', '1 khóa bí mật dùng chung', '2 khóa: Public & Private Key', 'Không dùng khóa'],
        ['Khả năng đảo ngược', 'Có (2 chiều)', 'Có (2 chiều)', 'Không (1 chiều duy nhất)'],
        ['Tốc độ', 'Rất nhanh', 'Chậm hơn nhiều', 'Nhanh (Argon2/bcrypt cố tình chậm)'],
        ['Thuật toán chuẩn', 'AES-256, ChaCha20', 'RSA, ECC', 'SHA-256, SHA-3; Argon2/bcrypt'],
        ['Ứng dụng chính', 'Mã hóa ổ đĩa, file lớn, luồng TLS', 'Trao đổi khóa TLS, SSH, Chữ ký số', 'Kiểm tra toàn vẹn file, lưu mật khẩu'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ Tam giác CIA',
      content: `             [Confidentiality (Bí mật)]
             (Mã hóa AES/TLS, Phân quyền)
                     /        \\
                    /          \\
                   /  TAM GIÁC  \\
                  /     CIA      \\
                 /________________\\
[Integrity (Toàn vẹn)]        [Availability (Sẵn sàng)]
(SHA-256, Chữ ký số)          (Backup 3-2-1, Chống DDoS)`,
    },
    inlineQuiz: [
      {
        id: 'm5-b2-q1',
        question: 'Một nhóm tin tặc thực hiện cuộc tấn công DDoS làm trang web bán vé của hãng hàng không bị tê liệt không thể truy cập được trong 6 giờ. Trụ cột nào của Tam giác CIA bị xâm phạm trực tiếp nhất?',
        options: [
          'Confidentiality (Tính Bí mật)',
          'Integrity (Tính Toàn vẹn)',
          'Availability (Tính Sẵn sàng)',
          'Authentication (Xác thực)',
        ],
        correctIndex: 2,
        explanation: 'DDoS làm gián đoạn khả năng truy cập hệ thống của người dùng hợp lệ, đánh trực tiếp vào Availability.',
      },
      {
        id: 'm5-b2-q2',
        question: 'Đâu là điểm khác biệt cơ bản nhất giữa Mã hóa (Encryption) và Hàm băm (Hashing)?',
        options: [
          'Mã hóa là quá trình hai chiều (có thể giải mã ngược lại bằng khóa đúng), còn Hàm băm là quá trình một chiều (không thể giải mã ngược về dữ liệu gốc).',
          'Hàm băm dùng 2 khóa, còn Mã hóa không dùng khóa.',
          'Mã hóa chỉ chạy trên Linux, còn Hàm băm chỉ chạy trên Windows.',
          'Không có sự khác biệt nào.',
        ],
        correctIndex: 0,
        explanation: 'Encryption giải mã ngược được khi có khóa; Hashing tạo chuỗi đại diện cố định một chiều.',
      },
      {
        id: 'm5-b2-q3',
        question: 'Trong cơ chế Mã hóa Bất đối xứng (RSA), nếu Alice muốn gửi một bức thư mật cho Bob sao cho chỉ duy nhất Bob đọc được, Alice phải mã hóa bức thư bằng khóa nào?',
        options: [
          'Private Key của Alice',
          'Public Key của Bob',
          'Private Key của Bob',
          'Public Key của Alice',
        ],
        correctIndex: 1,
        explanation: 'Dữ liệu mã hóa bằng Public Key của Bob chỉ có thể giải mã bằng Private Key do duy nhất Bob nắm giữ.',
      },
      {
        id: 'm5-b2-q4',
        question: 'Tại sao trong giao thức HTTPS (TLS) người ta lại kết hợp cả Mã hóa Bất đối xứng và Mã hóa Đối xứng (AES) thay vì chỉ dùng mình Bất đối xứng?',
        options: [
          'Vì mã hóa Bất đối xứng quá chậm cho lượng dữ liệu lớn; nên người ta dùng Bất đối xứng để trao đổi an toàn khóa phiên ban đầu, rồi dùng AES đối xứng truyền dữ liệu tốc độ cao.',
          'Vì AES không thể mã hóa được văn bản tiếng Anh.',
          'Vì trình duyệt không hỗ trợ RSA.',
          'Để tăng dung lượng file tải về.',
        ],
        correctIndex: 0,
        explanation: 'Hybrid Encryption kết hợp ưu điểm giải quyết bài toán trao đổi khóa của Bất đối xứng và tốc độ xử lý cao của Đối xứng.',
      },
      {
        id: 'm5-b2-q5',
        question: 'Để kiểm tra xem một tệp cài đặt phần mềm vừa tải từ Internet về có bị tin tặc chỉnh sửa chèn mã độc hay không (bảo đảm Tính Toàn vẹn), người dùng nên làm gì?',
        options: [
          'Đổi tên tệp sang .txt để đọc.',
          'Tính mã băm SHA-256 của tệp vừa tải và so sánh trùng khớp từng ký tự với mã SHA-256 chính thức do nhà phát hành công bố.',
          'Nén tệp lại thành file .zip.',
          'Mã hóa tệp bằng Base64.',
        ],
        correctIndex: 1,
        explanation: 'Chỉ cần 1 bit trong tệp bị chèn mã độc, giá trị SHA-256 sẽ thay đổi hoàn toàn nhờ hiệu ứng tuyết lở.',
      },
    ],
    labGuide: {
      title: 'Tính Mã băm Toàn vẹn & Tạo Cặp Khóa Bất đối xứng',
      steps: [
        {
          title: 'Bước 1: Kiểm tra Tính Toàn vẹn (SHA-256) trên Linux / Windows',
          description: 'Trên Windows PowerShell dùng Get-FileHash hopdong.txt -Algorithm SHA256. Trên Linux chạy:',
          code: {
            label: 'Thử nghiệm hiệu ứng tuyết lở với sha256sum',
            code: '# 1. Tạo file hợp đồng mẫu và tính mã băm SHA-256 gốc\necho "Hop dong thanh toan: 100.000.000 VND" > hopdong.txt\nsha256sum hopdong.txt\n\n# 2. Thử sửa chỉ 1 dấu cách ở cuối và tính lại\necho "Hop dong thanh toan: 100.000.000 VND " > hopdong_sua.txt\nsha256sum hopdong_sua.txt',
          },
        },
        {
          title: 'Bước 2: Tạo cặp khóa Bất đối xứng SSH (Ed25519)',
          description: 'Quan sát 2 tệp sinh ra: lab_key (Private Key — quyền 600) và lab_key.pub (Public Key — quyền 644):',
          code: {
            label: 'Sinh cặp khóa Ed25519',
            code: 'ssh-keygen -t ed25519 -f ~/lab_key -N ""\nls -l ~/lab_key*',
          },
        },
      ],
      expectedOutput: [
        'Chỉ thêm đúng 1 dấu cách ở cuối file hopdong_sua.txt nhưng toàn bộ 64 ký tự Hex của sha256sum đổi khác hoàn toàn.',
        'ssh-keygen sinh lab_key (Private Key, quyền 600, giữ bí mật) và lab_key.pub (Public Key, quyền 644, có thể chép lên Server).',
      ],
      commonMistakes: [
        {
          mistake: 'Đem tệp Private Key (id_rsa / lab_key) gửi cho người khác hoặc đẩy lên Server thay vì tệp .pub, hoặc dùng md5sum thay vì sha256sum.',
          fix: 'Luôn nhớ quy tắc: .pub (Public) mới mang đi phát/đưa lên Server; file không có đuôi .pub (Private) luôn giữ kín ở máy cá nhân với chmod 600.',
        },
      ],
    },
    exercise: 'Phân loại 3 sự cố: (a) Web bị DDoS sập 4 tiếng; (b) Lộ danh sách CCCD; (c) Sửa điểm thi trong CSDL.',
    solution: '(a) Availability; (b) Confidentiality; (c) Integrity. Thử đổi 1 chữ hoa/thường trong Lab SHA-256 để thấy hiệu ứng tuyết lở.',
    recommendedLabId: 'data-crypto',
  },

  'm5-b3': {
    id: 'm5-b3',
    moduleId: 'm5',
    lessonCode: 'Bài 5.3',
    title: 'Authentication vs Authorization & Hai Góc nhìn Tấn công – Phòng thủ',
    periods: 3,
    schedule: '27/03 – 29/03/2027',
    pdfPages: 'Trang 80–83',
    sources:
      'Authentication và Authorization trong bảo mật Web, OWASP Top 10:2025 Explained (YUPL), Lộ Trình Học An Ninh Mạng, CyberSkills: Case Studies (2026)',
    summary:
      'Phân biệt dứt điểm Authentication (AuthN — "Bạn là ai?") và Authorization (AuthZ — "Bạn được làm gì?"), nhận diện lỗi A01:2025 Broken Access Control/IDOR và A07:2025 Authentication Failures, chống MFA Fatigue bằng FIDO2/Number Matching, cùng tư duy song hành Red/Blue Team & Defense in Depth.',
    objectives: [
      'Phân biệt chính xác hai khái niệm hay bị nhầm lẫn nhất trong bảo mật: Authentication (Xác thực — AuthN) và Authorization (Phân quyền — AuthZ).',
      'Hiểu các phương pháp Xác thực hiện đại (Mật khẩu, MFA, Session Cookie, JWT) và cách thiết kế Phân quyền theo Vai trò (RBAC) kết hợp nguyên tắc Tối thiểu Đặc quyền.',
      'Nhận diện được hai nhóm lỗ hổng kinh điển liên quan trực tiếp đến AuthN/AuthZ (đặc biệt là Broken Access Control — A01:2025 và IDOR).',
      'Hình thành tư duy song hành Hai góc nhìn: Tấn công (Red Team / Pentester) và Phòng thủ (Blue Team / SOC) để sẵn sàng bước vào Phần 2 Thực chiến.',
    ],
    analogies: [
      {
        title: 'Đi lên máy bay tại sân bay (AuthN vs AuthZ & Red vs Blue)',
        body: 'Tại quầy an ninh, xuất trình CCCD/Hộ chiếu là Authentication ("Bạn là ai?", sai → 401 Unauthorized). Cầm vé Boarding Pass ghế 24B chỉ được vào khoang Phổ thông, cấm vào khoang Thương gia/buồng lái — đó là Authorization ("Bạn được phép làm gì?", sai → 403 Forbidden). Red Team tự hỏi: "Nếu tôi sửa số ghế trên Request từ 24B thành 1A có lọt không?" (IDOR). Blue Team đặt kiểm tra chủ sở hữu tại Server và reo chuông SOC nếu ai thử trái phép 3 lần!',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Phân biệt Xác thực (AuthN) & Phân quyền (AuthZ)',
        body: 'Authentication luôn diễn ra trước để xác minh danh tính dựa trên 3 yếu tố: Thứ bạn biết (mật khẩu/PIN), Thứ bạn có (điện thoại OTP/Authenticator, khóa FIDO2/YubiKey) và Thứ thuộc về bạn (vân tay/khuôn mặt). Kết hợp từ 2 nhóm trở lên gọi là MFA.',
        bullets: [
          'Authorization luôn diễn ra SAU AuthN: đối chiếu danh tính đã xác thực với chính sách quyền (RBAC) và quyền sở hữu dữ liệu (Ownership Check).',
          'Thất bại AuthN → HTTP 401 Unauthorized · Thất bại AuthZ → HTTP 403 Forbidden.',
        ],
      },
      {
        heading: 'Tiết 2: Các Lỗi Phổ biến về AuthN & AuthZ (OWASP Top 10:2025)',
        body: 'A01:2025 Broken Access Control giữ ngôi Top 1 nguy hiểm nhất, song hành cùng A07:2025 Authentication Failures.',
        bullets: [
          'Leo thang đặc quyền Dọc (Vertical): User thường gọi API /api/admin/deleteUser chỉ vì Frontend ẩn nút bấm nhưng Backend không kiểm tra quyền.',
          'Leo thang đặc quyền Ngang (Horizontal / IDOR): Đổi ?order_id=1001 thành ?order_id=1002 xem hóa đơn của người khác vì Backend quên kiểm tra chủ sở hữu.',
          'A07:2025 Authentication Failures: Không giới hạn lần thử mật khẩu (thiếu Rate Limiting), mật khẩu yếu, thiếu MFA quản trị, không hủy Session khi Đăng xuất.',
        ],
      },
      {
        heading: 'Tiết 3: Tư duy Song hành Red Team vs Blue Team & Tổng kết Phần 1',
        body: 'Kỹ sư An ninh mạng giỏi phải nhìn rõ cả hai mặt: Red Team tìm đường đi ít được bảo vệ nhất (bỏ sót kiểm tra đầu vào, cổng thừa, giả định sai), Blue Team dựng Phòng thủ theo chiều sâu (Defense in Depth: Mạng/Firewall → OS/Hardening → Ứng dụng/AuthZ → Mã hóa/CIA → Giám sát Log/SOC).',
        bullets: [
          'Chuỗi kết nối 5 Môn Phần 1: Phần cứng & VM (M1) → HĐH Windows/Linux (M2) → Code Python/JS & SQL (M3) → Mạng IP/OSI/Firewall (M4) → Web HTTP/CIA/AuthN–AuthZ (M5).',
          'Sẵn sàng bước sang Phần 2 Thực chiến: Active Directory, Nmap, Burp Suite, OWASP Top 10:2025, Wazuh SOC & DFIR!',
        ],
      },
    ],
    expertInsights: [
      {
        title: '"Danh tính là Chu vi Bảo mật Mới (Identity is the New Perimeter)" (CyberSkills, 2026)',
        body: 'Khi nhân viên dùng Cloud và làm việc từ xa khắp nơi, tài khoản và hệ thống AuthN/AuthZ mới là chiến tuyến số 1. Hàng loạt vụ lớn (Colonial Pipeline, Target, chiến dịch đánh cắp phiên 2025) đều bắt đầu từ thông tin đăng nhập hợp lệ thiếu MFA.',
      },
      {
        title: 'Tại sao lỗi IDOR là "mỏ vàng" của Bug Bounty Hunter?',
        body: 'Máy quét tự động rất kém tìm lỗi phân quyền logic như IDOR vì Request GET /api/invoice?id=1002 hoàn toàn hợp lệ về kỹ thuật và trả về 200 OK — máy quét không biết 1002 là hóa đơn của người khác!',
      },
      {
        title: 'Lưu ý về MFA Fatigue (Tấn công làm phiền MFA)',
        body: 'Các nhóm như Scattered Spider gửi liên tục hàng chục thông báo Push "Approve/Deny" lúc nửa đêm khiến nạn nhân bực mình bấm nhầm Approve. Chuyên gia khuyến cáo dùng Number Matching hoặc Passkey / FIDO2.',
      },
    ],
    summaryTableTitle: 'Bảng So sánh Authentication vs Authorization',
    summaryTable: {
      headers: ['Tiêu chí', 'Authentication (AuthN — Xác thực)', 'Authorization (AuthZ — Phân quyền)'],
      rows: [
        ['Câu hỏi cốt lõi', 'Bạn là ai?', 'Bạn được phép làm gì?'],
        ['Thứ tự thực hiện', 'Bước 1 (Trước)', 'Bước 2 (Sau khi đã xác thực)'],
        ['Cơ chế điển hình', 'Mật khẩu, MFA/OTP, Passkey, Biometrics', 'RBAC, ACL, Kiểm tra quyền sở hữu (Ownership)'],
        ['Mã HTTP khi thất bại', '401 Unauthorized', '403 Forbidden'],
        ['Lỗ hổng đặc trưng', 'Brute-force mật khẩu, thiếu MFA', 'Broken Access Control (OWASP A01:2025), IDOR'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ Luồng Kiểm tra AuthN → AuthZ trên Server',
      content: `[Client gửi Request kèm Cookie/Token]
        │
        ▼
[1. Authentication] (Bạn là ai? Token có hợp lệ không?)
   ├──(Sai/Thiếu)──► Trả về HTTP 401 Unauthorized
   └──(Đúng: User A)
        │
        ▼
[2. Authorization] (User A có quyền Admin hoặc có sở hữu dữ liệu #1002 không?)
   ├──(Không đủ quyền)──► Trả về HTTP 403 Forbidden (+ Ghi Log cảnh báo SOC!)
   └──(Hợp lệ)──────────► Trả về HTTP 200 OK + Dữ liệu`,
    },
    inlineQuiz: [
      {
        id: 'm5-b3-q1',
        question: 'Sự khác biệt cốt lõi giữa Authentication và Authorization là gì?',
        options: [
          'Authentication kiểm tra bạn được phép làm gì, còn Authorization kiểm tra bạn là ai.',
          'Authentication xác minh danh tính (bạn là ai), còn Authorization kiểm tra quyền hạn (bạn được phép làm gì) sau khi đã xác minh danh tính.',
          'Cả hai thuật ngữ hoàn toàn giống nhau.',
          'Authentication chỉ dùng cho máy chủ Linux, còn Authorization chỉ dùng cho Windows.',
        ],
        correctIndex: 1,
        explanation: 'AuthN (Xác thực danh tính) luôn đi trước AuthZ (Kiểm tra quyền hạn thực hiện hành động).',
      },
      {
        id: 'm5-b3-q2',
        question: 'Một sinh viên đăng nhập hợp lệ vào cổng thông tin đào tạo bằng tài khoản của mình. Khi xem bảng điểm, URL hiển thị /grades?student_id=105. Sinh viên này thử sửa số 105 thành 106 và xem được toàn bộ bảng điểm của bạn khác. Đây là lỗ hổng gì?',
        options: [
          'Tấn công DDoS.',
          'Lỗi thiếu kiểm tra phân quyền sở hữu dữ liệu (IDOR / Broken Access Control — OWASP A01:2025).',
          'Lỗi thiếu cáp mạng.',
          'Lỗi mã hóa AES-256.',
        ],
        correctIndex: 1,
        explanation: 'Server kiểm tra người dùng đã đăng nhập (AuthN) nhưng quên kiểm tra tài khoản đang đăng nhập có đúng là chủ sở hữu của student_id=106 hay không (AuthZ / IDOR).',
      },
      {
        id: 'm5-b3-q3',
        question: 'Trong xác thực đa yếu tố (MFA), việc kết hợp Mật khẩu và Mã 6 số từ ứng dụng Authenticator trên điện thoại là kết hợp của hai nhóm yếu tố nào?',
        options: [
          'Thứ bạn biết (Knowledge) + Thứ bạn có (Possession)',
          'Thứ bạn có (Possession) + Sinh trắc học (Inherence)',
          'Hai thứ bạn đều biết (Knowledge + Knowledge)',
          'Hai thứ thuộc về phần cứng Server',
        ],
        correctIndex: 0,
        explanation: 'Mật khẩu là thứ bạn biết, điện thoại cài app tạo mã là thứ bạn có.',
      },
      {
        id: 'm5-b3-q4',
        question: 'Vì sao nhóm tin tặc vẫn có thể vượt qua được lớp bảo mật MFA dạng bấm nút xác nhận đơn giản (Push Notification) và chuyên gia khuyến cáo chuyển sang Passkey / FIDO2 hoặc Number Matching?',
        options: [
          'Vì Push Notification dễ bị khai thác qua chiêu gửi thông báo liên tục khiến người dùng mệt mỏi bấm nhầm chấp thuận (MFA Fatigue).',
          'Vì Push Notification không chạy trên Internet.',
          'Vì Passkey không cần mật mã học.',
          'Vì MFA làm hỏng bộ nhớ RAM.',
        ],
        correctIndex: 0,
        explanation: 'Chiêu MFA Fatigue (MFA Bombing) đánh vào tâm lý mệt mỏi; Number Matching và FIDO2 chống lại hiệu quả kỹ thuật này.',
      },
      {
        id: 'm5-b3-q5',
        question: 'Trong tư duy Phòng thủ theo chiều sâu (Defense in Depth), việc kết hợp cả hai góc nhìn Tấn công và Phòng thủ giúp ích gì cho người học An ninh mạng?',
        options: [
          'Chỉ cần học tấn công để đi phá hoại hệ thống khác.',
          'Hiểu cách kẻ xấu tìm điểm yếu để thiết kế nhiều lớp bảo vệ chồng lên nhau, bịt lỗ hổng trước khi bị khai thác và biết cách phát hiện dấu vết trong Log.',
          'Không cần học mạng máy tính và hệ điều hành nữa.',
          'Tự động miễn nhiễm với mọi loại virus.',
        ],
        correctIndex: 1,
        explanation: 'Hiểu cả hai phía Red & Blue giúp xây dựng hệ thống phòng thủ thực chất thay vì đối phó hình thức.',
      },
    ],
    labGuide: {
      title: 'Kiểm tra Code Phân quyền AuthN vs AuthZ bằng Python',
      steps: [
        {
          title: 'Bước 1: Chạy kịch bản mô phỏng lỗi IDOR và cách vá chuẩn trên Backend',
          description: 'Tạo tệp lab_authz.py và chạy bằng python3 lab_authz.py:',
          code: {
            label: 'lab_authz.py — Mô phỏng lỗi IDOR & kiểm tra quyền sở hữu',
            code: '# Giả lập Database đơn hàng trên Server\norders_db = {\n    101: {"owner": "sv_an", "item": "Sach An Ninh Mang"},\n    102: {"owner": "sv_binh", "item": "USB Security Key"},\n}\n\ndef get_order_insecure(current_user, order_id):\n    # LỖI IDOR: Chỉ kiểm tra đã đăng nhập (AuthN), quên kiểm tra chủ sở hữu (AuthZ)!\n    return (200, orders_db.get(order_id))\n\ndef get_order_secure(current_user, order_id):\n    order = orders_db.get(order_id)\n    if not order:\n        return (404, "Not Found")\n    # SỬA LỖI CHUẨN: Kiểm tra quyền sở hữu (Authorization)\n    if order["owner"] != current_user:\n        return (403, "Forbidden: Ban khong co quyen xem don hang nay!")\n    return (200, order)\n\nprint("1. Code LỖI (sv_an xem don 102):", get_order_insecure("sv_an", 102))\nprint("2. Code AN TOÀN (sv_an xem don 102):", get_order_secure("sv_an", 102))\nprint("3. Code AN TOÀN (sv_an xem don 101):", get_order_secure("sv_an", 101))',
          },
        },
      ],
      expectedOutput: [
        'Dòng 1 trả về mã 200 kèm dữ liệu đơn hàng của sv_binh (lộ dữ liệu do lỗi IDOR!).',
        'Dòng 2 trả về mã 403 (Forbidden) — chặn đứng hành vi xem trộm đơn hàng người khác.',
        'Dòng 3 trả về mã 200 — cho phép sv_an xem đúng đơn hàng của mình.',
      ],
      commonMistakes: [
        {
          mistake: 'Cho rằng chỉ cần ẩn đường dẫn /admin trên giao diện HTML/JavaScript hoặc đổi order_id thành số khó đoán là an toàn.',
          fix: 'Luôn nhớ nguyên tắc "Never trust the client" — mọi API ở Backend bắt buộc kiểm tra lại Authorization (vai trò & quyền sở hữu) từ thông tin phiên đã xác thực trên Server!',
        },
      ],
    },
    exercise: 'Tại sao MFA dùng TOTP/FIDO2 an toàn hơn SMS OTP?',
    solution: 'SMS OTP dễ bị đánh cắp qua SIM Swapping hoặc nghe lén mạng viễn thông; TOTP/FIDO2 chống phishing và không phụ thuộc kênh SMS.',
  },
};
