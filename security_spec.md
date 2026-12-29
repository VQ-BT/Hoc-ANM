# Đặc tả Bảo mật Firestore (CyberPath)

## 1. Bất biến Dữ liệu (Data Invariants)
- Mọi dữ liệu học tập (`progress/main`, `quizAttempts`, `notes`) nằm trong phạm vi `/users/{userId}/...` và **chỉ chủ sở hữu** (`request.auth.uid == userId && ownerId == request.auth.uid`) mới được phép đọc hoặc ghi.
- Mọi thao tác ghi đều yêu cầu `request.auth.token.email_verified == true`.
- Tất cả `documentId` đơn lẻ (`userId`, `attemptId`, `lessonId`) phải đi qua `isValidId()` (`^[a-zA-Z0-9_\-]+$`, tối đa 128 ký tự).
- Mọi mảng hoàn thành đều có giới hạn kích thước rõ ràng (`<= 200`, `<= 100`, `<= 50`) và kiểm tra kiểu chuỗi ở phần tử đầu tiên.
- Mọi dấu thời gian (`createdAt`, `updatedAt`) phải khớp `request.time` (không tin timestamp từ client).
- Các trường bất biến (`ownerId`, `createdAt`, `lessonId`) không thể thay đổi sau khi tạo.
- Lịch sử làm bài kiểm tra (`quizAttempts`) là dạng **chỉ thêm mới (append-only)** — cấm `update`.

## 2. Các Kịch bản Tấn công Cần Chặn (Dirty Dozen)
1. **Cross-user read**: Người dùng A đọc `/users/{B}/progress/main` → bị chặn bởi `isOwner(userId)`.
2. **Cross-user write**: Người dùng A ghi vào `/users/{B}/notes/m1-l1` → bị chặn bởi `isOwner(userId)`.
3. **Owner spoofing**: Đặt `ownerId` khác `request.auth.uid` khi tạo document → bị chặn trong `isValid*()`.
4. **Unverified email write**: Token có `email_verified == false` ghi dữ liệu → bị chặn bởi `isVerified()`.
5. **Shadow / ghost field**: Thêm trường lạ `isAdmin: true` khi tạo/sửa → bị chặn bởi `hasOnly()` & `affectedKeys().hasOnly()`.
6. **Array poisoning / DoS**: Gửi `completedLessons` > 200 phần tử hoặc chứa số nguyên → bị chặn bởi `isValidStringList()`.
7. **ID poisoning**: Gửi `attemptId` dài 2KB hoặc chứa ký tự lạ → bị chặn bởi `isValidId()`.
8. **Timestamp forgery**: Gửi `createdAt` hoặc `updatedAt` giả trong quá khứ/tương lai → bị chặn bởi `== request.time`.
9. **Immutable overwrite**: Sửa `ownerId` hoặc `createdAt` trong `progress/main` → bị chặn trong `allow update`.
10. **Quiz score tampering**: Gọi `update` trên `/users/{uid}/quizAttempts/{id}` → bị chặn bởi `allow update: if false`.
11. **Note size DoS**: Gửi `content` dài > 5000 ký tự → bị chặn bởi `content.size() <= 5000`.
12. **Blanket list scraping**: Truy vấn `list` không giới hạn quyền sở hữu → bị chặn bởi `existing().ownerId == request.auth.uid`.
