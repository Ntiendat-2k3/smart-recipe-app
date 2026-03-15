# 🏗️ PROJECT STRUCTURE — Smart Recipe App
> Clean Architecture · Feature-based · React + Vite

---

## 📐 Nguyên tắc kiến trúc

| Nguyên tắc | Áp dụng |
|---|---|
| **Feature-based** | Code nhóm theo tính năng, không theo loại file |
| **Single Responsibility** | Mỗi file chỉ làm 1 việc |
| **Separation of Concerns** | UI / Logic / Data hoàn toàn tách biệt |
| **Dependency Rule** | Layers bên trong không biết layers bên ngoài |
| **Barrel Export** | Dùng `index.js` để export gọn |

---

## 🗂️ Cấu trúc thư mục đầy đủ

```
smart-recipe-app/
│
├── public/
│   └── favicon.ico
│
├── src/
│   │
│   ├── 📁 api/                         # Tầng giao tiếp với bên ngoài
│   │   ├── claude/
│   │   │   ├── claudeClient.js         # Config fetch client (headers, baseURL)
│   │   │   ├── recipeApi.js            # Hàm gọi API lấy recipes
│   │   │   └── index.js                # Barrel export
│   │   └── index.js
│   │
│   ├── 📁 assets/                      # Static assets
│   │   ├── images/
│   │   │   └── empty-plate.svg         # Empty state illustration
│   │   └── icons/
│   │       └── chef-hat.svg
│   │
│   ├── 📁 components/                  # UI Components (pure, tái sử dụng)
│   │   │
│   │   ├── 📁 ui/                      # Atomic components (không biết business logic)
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx          # Component chính
│   │   │   │   ├── Button.module.css   # Styles riêng (hoặc dùng Tailwind)
│   │   │   │   └── index.js
│   │   │   ├── Input/
│   │   │   │   ├── Input.jsx
│   │   │   │   └── index.js
│   │   │   ├── Textarea/
│   │   │   │   ├── Textarea.jsx
│   │   │   │   └── index.js
│   │   │   ├── Select/
│   │   │   │   ├── Select.jsx
│   │   │   │   └── index.js
│   │   │   ├── Badge/
│   │   │   │   ├── Badge.jsx
│   │   │   │   └── index.js
│   │   │   ├── Card/
│   │   │   │   ├── Card.jsx
│   │   │   │   └── index.js
│   │   │   ├── Spinner/
│   │   │   │   ├── Spinner.jsx
│   │   │   │   └── index.js
│   │   │   ├── Skeleton/
│   │   │   │   ├── Skeleton.jsx
│   │   │   │   └── index.js
│   │   │   ├── Toast/
│   │   │   │   ├── Toast.jsx
│   │   │   │   ├── ToastContainer.jsx
│   │   │   │   └── index.js
│   │   │   ├── Modal/
│   │   │   │   ├── Modal.jsx
│   │   │   │   └── index.js
│   │   │   ├── EmptyState/
│   │   │   │   ├── EmptyState.jsx
│   │   │   │   └── index.js
│   │   │   └── index.js                # Export tất cả ui components
│   │   │
│   │   ├── 📁 layout/                  # Cấu trúc trang
│   │   │   ├── Header/
│   │   │   │   ├── Header.jsx
│   │   │   │   └── index.js
│   │   │   ├── Footer/
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── index.js
│   │   │   ├── PageWrapper/
│   │   │   │   ├── PageWrapper.jsx     # Layout chung cho tất cả pages
│   │   │   │   └── index.js
│   │   │   └── index.js
│   │   │
│   │   └── index.js
│   │
│   ├── 📁 features/                    # Feature modules (tính năng cụ thể)
│   │   │
│   │   ├── 📁 search/                  # Tính năng tìm kiếm nguyên liệu
│   │   │   ├── components/
│   │   │   │   ├── IngredientTextInput/
│   │   │   │   │   ├── IngredientTextInput.jsx     # Textarea nhập nguyên liệu
│   │   │   │   │   └── index.js
│   │   │   │   ├── ImageUploader/
│   │   │   │   │   ├── ImageUploader.jsx           # Drag & drop upload
│   │   │   │   │   ├── ImagePreview.jsx            # Preview ảnh đã upload
│   │   │   │   │   └── index.js
│   │   │   │   ├── PreferencesPanel/
│   │   │   │   │   ├── PreferencesPanel.jsx        # Wrapper các filter
│   │   │   │   │   ├── ServingsSelector.jsx        # Chọn số người
│   │   │   │   │   ├── DietarySelector.jsx         # Chế độ ăn
│   │   │   │   │   ├── CookTimeSelector.jsx        # Thời gian nấu
│   │   │   │   │   ├── DifficultySelector.jsx      # Độ khó
│   │   │   │   │   └── index.js
│   │   │   │   ├── SearchHistory/
│   │   │   │   │   ├── SearchHistory.jsx           # Danh sách lịch sử
│   │   │   │   │   ├── SearchHistoryItem.jsx       # 1 item lịch sử
│   │   │   │   │   └── index.js
│   │   │   │   └── SearchForm/
│   │   │   │       ├── SearchForm.jsx              # Form tổng hợp tất cả inputs
│   │   │   │       └── index.js
│   │   │   ├── hooks/
│   │   │   │   ├── useSearchForm.js                # React Hook Form logic
│   │   │   │   └── useSearchHistory.js             # CRUD lịch sử tìm kiếm
│   │   │   ├── schemas/
│   │   │   │   └── searchSchema.js                 # Yup validation schema
│   │   │   └── index.js
│   │   │
│   │   ├── 📁 recipe/                  # Tính năng hiển thị & xem công thức
│   │   │   ├── components/
│   │   │   │   ├── RecipeCard/
│   │   │   │   │   ├── RecipeCard.jsx              # Card hiển thị 1 công thức
│   │   │   │   │   ├── RecipeCardSkeleton.jsx      # Loading skeleton
│   │   │   │   │   └── index.js
│   │   │   │   ├── RecipeList/
│   │   │   │   │   ├── RecipeList.jsx              # Grid 3 cards
│   │   │   │   │   ├── RecipeListFilter.jsx        # Filter bar (tags)
│   │   │   │   │   ├── RecipeListSort.jsx          # Sort dropdown
│   │   │   │   │   └── index.js
│   │   │   │   ├── RecipeDetail/
│   │   │   │   │   ├── RecipeDetail.jsx            # Container chi tiết
│   │   │   │   │   ├── RecipeHeader.jsx            # Tên, mô tả, meta info
│   │   │   │   │   ├── RecipeIngredients.jsx       # List nguyên liệu + checkbox
│   │   │   │   │   ├── RecipeSteps.jsx             # List các bước nấu
│   │   │   │   │   ├── RecipeNutrition.jsx         # Bảng dinh dưỡng
│   │   │   │   │   ├── ServingsAdjuster.jsx        # Điều chỉnh khẩu phần
│   │   │   │   │   └── index.js
│   │   │   │   └── RecipeTags/
│   │   │   │       ├── RecipeTags.jsx              # Hiển thị tags của recipe
│   │   │   │       └── index.js
│   │   │   ├── hooks/
│   │   │   │   ├── useRecipeSuggestion.js          # useMutation gọi AI API
│   │   │   │   ├── useRecipeFilter.js              # Logic filter + sort
│   │   │   │   ├── useRecipeDetail.js              # State chi tiết (checkbox, steps)
│   │   │   │   └── useServingsAdjuster.js          # Tính toán lại nguyên liệu
│   │   │   └── index.js
│   │   │
│   │   ├── 📁 saved/                   # Tính năng lưu công thức
│   │   │   ├── components/
│   │   │   │   ├── SaveButton/
│   │   │   │   │   ├── SaveButton.jsx              # Nút lưu / bỏ lưu
│   │   │   │   │   └── index.js
│   │   │   │   └── SavedRecipeList/
│   │   │   │       ├── SavedRecipeList.jsx         # Danh sách đã lưu
│   │   │   │       └── index.js
│   │   │   ├── hooks/
│   │   │   │   └── useSavedRecipes.js              # CRUD localStorage
│   │   │   └── index.js
│   │   │
│   │   └── 📁 share/                   # Tính năng chia sẻ công thức
│   │       ├── components/
│   │       │   └── ShareButton/
│   │       │       ├── ShareButton.jsx
│   │       │       └── index.js
│   │       ├── hooks/
│   │       │   └── useShareRecipe.js               # Copy link / Web Share API
│   │       └── index.js
│   │
│   ├── 📁 hooks/                       # Global hooks (dùng ở nhiều features)
│   │   ├── useLocalStorage.js          # Generic localStorage hook
│   │   ├── useDebounce.js              # Debounce input
│   │   ├── useToast.js                 # Toast notification
│   │   └── useMediaQuery.js            # Responsive breakpoint detection
│   │
│   ├── 📁 pages/                       # Page-level components (route targets)
│   │   ├── HomePage/
│   │   │   ├── HomePage.jsx            # Ghép SearchForm + SearchHistory
│   │   │   └── index.js
│   │   ├── ResultPage/
│   │   │   ├── ResultPage.jsx          # Ghép RecipeList + Filter + Sort
│   │   │   └── index.js
│   │   ├── DetailPage/
│   │   │   ├── DetailPage.jsx          # Ghép RecipeDetail
│   │   │   └── index.js
│   │   ├── SavedPage/
│   │   │   ├── SavedPage.jsx           # Ghép SavedRecipeList
│   │   │   └── index.js
│   │   └── NotFoundPage/
│   │       ├── NotFoundPage.jsx
│   │       └── index.js
│   │
│   ├── 📁 providers/                   # Context Providers
│   │   ├── QueryProvider.jsx           # React Query client setup
│   │   ├── ToastProvider.jsx           # Toast context
│   │   └── index.js
│   │
│   ├── 📁 router/                      # Routing
│   │   ├── AppRouter.jsx               # Định nghĩa tất cả routes
│   │   ├── routes.js                   # Constants path: ROUTES.HOME, ROUTES.RESULT...
│   │   └── index.js
│   │
│   ├── 📁 utils/                       # Pure utility functions (không có side effects)
│   │   ├── promptBuilder.js            # Tạo prompt gửi Claude API
│   │   ├── imageHelper.js              # File → base64, validate image
│   │   ├── recipeCalculator.js         # Tính lại nguyên liệu theo khẩu phần
│   │   ├── formatters.js               # Format text, số, thời gian
│   │   └── validators.js               # Validate file MIME type, size
│   │
│   ├── 📁 constants/                   # Hằng số toàn app
│   │   ├── api.js                      # API_URL, MODEL_NAME, MAX_TOKENS
│   │   ├── recipe.js                   # DIFFICULTY_OPTIONS, DIETARY_OPTIONS, TAG_LIST
│   │   ├── storage.js                  # STORAGE_KEYS (tên keys trong localStorage)
│   │   └── index.js
│   │
│   ├── 📁 types/                       # Type definitions (JSDoc hoặc TypeScript)
│   │   ├── recipe.types.js             # Recipe, Ingredient, Step, Nutrition
│   │   ├── search.types.js             # SearchInput, SearchHistory
│   │   └── index.js
│   │
│   ├── 📁 styles/                      # Global styles
│   │   ├── globals.css                 # CSS reset, CSS variables, base styles
│   │   ├── animations.css              # Keyframes dùng chung
│   │   └── tailwind.css                # Tailwind directives (@tailwind base...)
│   │
│   ├── App.jsx                         # Root component, ghép providers + router
│   └── main.jsx                        # Entry point, mount React
│
├── .env                                # VITE_ANTHROPIC_API_KEY
├── .env.example                        # Template cho team
├── .gitignore
├── .eslintrc.js
├── .prettierrc
├── index.html
├── vite.config.js
├── tailwind.config.js
├── REQUIREMENTS.md                     # File này
└── package.json
```

---

## 🔄 Dependency Flow (luồng phụ thuộc)

```
pages/
  └── dùng features/ + components/layout/

features/
  └── dùng components/ui/ + hooks/ + utils/ + constants/ + api/

components/ui/
  └── KHÔNG phụ thuộc bất kỳ thứ gì khác (pure UI)

api/
  └── dùng utils/ + constants/

hooks/ (global)
  └── dùng utils/ + constants/
```

> **Quy tắc vàng:** Không bao giờ import ngược chiều. `components/ui` không được import từ `features`. `api` không được import từ `hooks`.

---

## 📦 Barrel Export pattern

Mỗi thư mục có file `index.js` để export gọn:

```js
// features/recipe/index.js
export { RecipeCard } from './components/RecipeCard'
export { RecipeList } from './components/RecipeList'
export { useRecipeSuggestion } from './hooks/useRecipeSuggestion'
export { useRecipeFilter } from './hooks/useRecipeFilter'
```

Import từ bên ngoài:
```js
// ✅ Gọn
import { RecipeCard, useRecipeSuggestion } from '@/features/recipe'

// ❌ Rườm rà
import { RecipeCard } from '@/features/recipe/components/RecipeCard/RecipeCard'
```

---

## 🔧 Path Alias (vite.config.js)

```js
resolve: {
  alias: {
    '@': '/src',
    '@ui': '/src/components/ui',
    '@features': '/src/features',
    '@hooks': '/src/hooks',
    '@utils': '/src/utils',
    '@constants': '/src/constants',
    '@api': '/src/api',
  }
}
```

---

## 📋 Naming Conventions

| Loại | Convention | Ví dụ |
|---|---|---|
| Component file | PascalCase | `RecipeCard.jsx` |
| Hook file | camelCase | `useRecipeFilter.js` |
| Utility file | camelCase | `promptBuilder.js` |
| Constant file | camelCase | `recipe.js` |
| CSS module | camelCase | `recipeCard.module.css` |
| Folder | PascalCase (component) / camelCase (logic) | `RecipeCard/`, `hooks/` |
| Constant value | UPPER_SNAKE_CASE | `MAX_FILE_SIZE` |
| Route path | kebab-case | `/saved-recipes` |

---

## 🧪 Testing Structure (nâng cao)

```
src/
├── features/
│   └── recipe/
│       ├── hooks/
│       │   ├── useRecipeSuggestion.js
│       │   └── useRecipeSuggestion.test.js   # Test hook
│       └── components/
│           ├── RecipeCard/
│           │   ├── RecipeCard.jsx
│           │   └── RecipeCard.test.jsx       # Test component
```

---

## 🚀 Scripts (package.json)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext .js,.jsx",
    "lint:fix": "eslint src --ext .js,.jsx --fix",
    "format": "prettier --write src/**/*.{js,jsx,css}"
  }
}
```
