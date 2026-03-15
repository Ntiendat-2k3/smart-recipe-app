# 📋 REQUIREMENTS — Smart Recipe App
> Version: 1.0.0 | Date: 2026-03-14 | Author: NTiendat

---

## 1. TỔNG QUAN DỰ ÁN

### 1.1 Mô tả
Smart Recipe App là ứng dụng web giúp người dùng **tìm công thức nấu ăn từ nguyên liệu sẵn có** bằng cách nhập tay hoặc chụp ảnh tủ lạnh. AI (Claude) sẽ phân tích và gợi ý các món phù hợp kèm công thức chi tiết.

### 1.2 Mục tiêu
- Giải quyết bài toán "có nguyên liệu gì nấu gì?"
- Giảm lãng phí thực phẩm
- Cá nhân hóa theo sở thích ăn uống

### 1.3 Người dùng mục tiêu
| Nhóm | Đặc điểm |
|---|---|
| Primary | Người nội trợ, sinh viên tự nấu ăn |
| Secondary | Người quan tâm dinh dưỡng, sức khỏe |

---

## 2. FUNCTIONAL REQUIREMENTS (Nghiệp vụ chức năng)

---

### FR-01 · Nhập nguyên liệu bằng text

**Mô tả:** Người dùng nhập danh sách nguyên liệu dạng text tự do.

**Nghiệp vụ chi tiết:**
- Nhập tên nguyên liệu, cách nhau bằng dấu phẩy hoặc xuống dòng
- Chọn số khẩu phần (1–10 người)
- Chọn chế độ ăn: Bình thường / Chay / Thuần chay
- Chọn thời gian nấu tối đa: Dưới 15 phút / 30 phút / 60 phút / Không giới hạn
- Chọn mức độ khó: Dễ / Trung bình / Khó

**Validation:**
- Bắt buộc nhập ít nhất 1 nguyên liệu
- Tối thiểu 3 ký tự
- Tối đa 500 ký tự
- Không cho phép submit khi field rỗng

**Kết quả kỳ vọng:** Gửi dữ liệu lên AI và nhận về danh sách công thức.

---

### FR-02 · Nhập nguyên liệu bằng ảnh

**Mô tả:** Người dùng upload ảnh tủ lạnh/nguyên liệu, AI tự nhận diện và gợi ý món.

**Nghiệp vụ chi tiết:**
- Upload file ảnh từ thiết bị (click hoặc drag & drop)
- Preview ảnh trước khi gửi
- Xóa ảnh và upload lại
- Kết hợp ảnh + text (tùy chọn bổ sung nguyên liệu thêm bằng text)

**Validation:**
- Chỉ chấp nhận: `.jpg`, `.jpeg`, `.png`, `.webp`
- Dung lượng tối đa: 5MB
- Phải có ít nhất ảnh hoặc text

---

### FR-03 · Gợi ý công thức (AI)

**Mô tả:** AI phân tích nguyên liệu và trả về danh sách 3 công thức phù hợp.

**Nghiệp vụ chi tiết:**
- Gọi Claude API với nguyên liệu + preferences
- Nhận về đúng 3 công thức dạng JSON
- Mỗi công thức gồm: tên, mô tả, nguyên liệu đầy đủ, các bước nấu, thông tin dinh dưỡng, tags
- Hiển thị loading state trong khi AI xử lý
- Retry tự động 1 lần nếu API lỗi

---

### FR-04 · Danh sách kết quả

**Mô tả:** Hiển thị 3 công thức gợi ý dạng card.

**Nghiệp vụ chi tiết:**
- Hiển thị: tên món, mô tả ngắn, thời gian nấu, số khẩu phần, độ khó, tags
- Filter theo tag (Healthy, Quick, Vegetarian, Vegan, Easy...)
- Sort theo: Thời gian nấu (tăng/giảm), Độ khó
- Mỗi card có nút "Xem chi tiết" và nút "Lưu"
- Nút "Tìm lại" để quay về form nhập

---

### FR-05 · Chi tiết công thức

**Mô tả:** Trang hiển thị đầy đủ một công thức.

**Nghiệp vụ chi tiết:**
- Danh sách nguyên liệu với checkbox (có thể tick từng cái khi chuẩn bị)
- Điều chỉnh số khẩu phần (tự động nhân/chia lượng nguyên liệu)
- Các bước nấu đánh số thứ tự, mỗi bước có thể đánh dấu hoàn thành
- Bảng dinh dưỡng: Calories, Protein, Carbs, Fat
- Nút Lưu / Bỏ lưu
- Nút Chia sẻ (copy link hoặc share native API)
- Nút quay lại danh sách

---

### FR-06 · Lưu công thức yêu thích

**Mô tả:** Người dùng lưu công thức để xem lại sau.

**Nghiệp vụ chi tiết:**
- Lưu vào localStorage
- Xem danh sách đã lưu
- Xóa khỏi danh sách đã lưu
- Hiển thị icon/badge khi recipe đã được lưu
- Empty state khi chưa lưu gì

---

### FR-07 · Lịch sử tìm kiếm

**Mô tả:** Lưu lại các lần tìm kiếm gần đây.

**Nghiệp vụ chi tiết:**
- Tự động lưu 5 lần tìm kiếm gần nhất
- Hiển thị gợi ý tái sử dụng ở form nhập
- Click vào 1 lần tìm kiếm cũ → tự điền vào form

---

## 3. NON-FUNCTIONAL REQUIREMENTS (Phi chức năng)

### 3.1 Performance
- First Contentful Paint < 1.5s
- Thời gian chờ AI response: hiển thị loading sau 300ms
- Lazy load ảnh trong danh sách

### 3.2 Responsive
- Mobile: 320px – 767px (1 cột)
- Tablet: 768px – 1023px (2 cột)
- Desktop: ≥1024px (3 cột)

### 3.3 Accessibility
- Tất cả interactive elements có focus state rõ ràng
- Hỗ trợ keyboard navigation
- Alt text cho ảnh upload preview
- ARIA labels cho buttons không có text

### 3.4 Error Handling
- API timeout (>15s): thông báo lỗi + nút thử lại
- Parse JSON lỗi: retry 1 lần tự động
- Network offline: toast thông báo
- File upload sai định dạng: inline error

### 3.5 Security
- API key không được expose ra client-side trong production
- Validate file type bằng MIME type, không chỉ extension
- Sanitize text input trước khi đưa vào prompt

---

## 4. USER STORIES

| ID | As a... | I want to... | So that... |
|---|---|---|---|
| US-01 | Người dùng | Nhập nguyên liệu bằng text | Nhanh chóng tìm được món nấu |
| US-02 | Người dùng | Upload ảnh tủ lạnh | Không cần gõ tay từng nguyên liệu |
| US-03 | Người dùng | Xem 3 gợi ý cùng lúc | So sánh và chọn món phù hợp nhất |
| US-04 | Người dùng | Lọc theo chế độ ăn | Tìm được món phù hợp với nhu cầu |
| US-05 | Người dùng | Xem chi tiết từng bước | Nấu đúng theo công thức |
| US-06 | Người dùng | Điều chỉnh khẩu phần | Nấu đúng lượng nguyên liệu cần dùng |
| US-07 | Người dùng | Lưu công thức yêu thích | Xem lại mà không cần tìm lại |
| US-08 | Người dùng | Xem lịch sử tìm kiếm | Tái sử dụng nguyên liệu cũ nhanh hơn |

---

## 5. LUỒNG NGHIỆP VỤ CHÍNH (User Flow)

```
[Trang chủ]
    │
    ├─ Nhập text / Upload ảnh
    ├─ Chọn preferences (khẩu phần, chế độ ăn, thời gian, độ khó)
    │
    ▼
[Loading AI]  ←── Gọi Claude API
    │
    ▼
[Trang kết quả] ── Filter / Sort
    │
    ├─ Click "Xem chi tiết" ──► [Trang chi tiết]
    │                               ├─ Check nguyên liệu
    │                               ├─ Đánh dấu bước nấu
    │                               ├─ Điều chỉnh khẩu phần
    │                               └─ Lưu / Chia sẻ
    │
    ├─ Click "Lưu" ──► [Saved Recipes]
    │
    └─ Click "Tìm lại" ──► [Trang chủ]
```

---

## 6. DATA MODELS

### Recipe
```typescript
interface Recipe {
  id: string
  name: string
  description: string
  cookTime: string        // "30 phút"
  servings: number
  difficulty: 'Dễ' | 'Trung bình' | 'Khó'
  tags: string[]          // ['Healthy', 'Quick', 'Vegetarian']
  ingredients: Ingredient[]
  steps: Step[]
  nutrition: Nutrition
  savedAt?: number        // timestamp khi lưu
}

interface Ingredient {
  id: string
  name: string
  amount: string          // "200g" | "2 quả"
  checked?: boolean       // trạng thái checkbox
}

interface Step {
  id: string
  order: number
  description: string
  completed?: boolean
}

interface Nutrition {
  calories: number
  protein: string         // "25g"
  carbs: string           // "30g"
  fat: string             // "10g"
}
```

### Search Input
```typescript
interface SearchInput {
  ingredients: string
  imageBase64?: string
  servings: number        // default: 2
  dietaryPreference: 'none' | 'vegetarian' | 'vegan'
  maxCookTime: 15 | 30 | 60 | 999
  difficulty: 'easy' | 'medium' | 'hard' | 'any'
}
```

### Search History
```typescript
interface SearchHistory {
  id: string
  ingredients: string
  searchedAt: number      // timestamp
}
```

---

## 7. API CONTRACT

### Input → Claude API
- Model: `claude-opus-4-5`
- Max tokens: 2000
- Có thể kèm ảnh (vision)

### Output từ Claude API
```json
{
  "recipes": [Recipe, Recipe, Recipe]
}
```
Claude phải trả về đúng 3 recipe theo schema Recipe ở trên, không thêm text ngoài JSON.
