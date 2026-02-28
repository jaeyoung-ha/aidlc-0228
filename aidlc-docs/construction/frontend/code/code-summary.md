# Frontend Code Generation Summary

## 생성된 코드 구조

```
client/
├── index.html
├── package.json
├── vite.config.js
├── .env
└── src/
    ├── index.jsx
    ├── App.jsx
    ├── api/
    │   ├── client.js
    │   ├── auth.api.js
    │   ├── menu.api.js
    │   ├── order.api.js
    │   ├── table.api.js
    │   └── admin.api.js
    ├── mocks/
    │   ├── stores.js
    │   ├── tables.js
    │   ├── categories.js
    │   ├── menus.js
    │   ├── orders.js
    │   └── admins.js
    ├── contexts/
    │   ├── AuthContext.jsx
    │   ├── TableAuthContext.jsx
    │   └── CartContext.jsx
    ├── hooks/
    │   ├── usePolling.js
    │   └── useSSE.js
    ├── components/
    │   ├── common/
    │   │   ├── Button.jsx / .css
    │   │   ├── Modal.jsx / .css
    │   │   ├── Card.jsx / .css
    │   │   ├── Loading.jsx / .css
    │   │   ├── ErrorMessage.jsx / .css
    │   │   ├── Badge.jsx / .css
    │   │   └── ConfirmDialog.jsx / .css
    │   ├── customer/
    │   │   ├── CategoryTabs.jsx
    │   │   ├── MenuCard.jsx
    │   │   ├── CartItem.jsx
    │   │   └── OrderStatusBadge.jsx
    │   └── admin/
    │       ├── AdminLayout.jsx
    │       ├── TableCard.jsx
    │       ├── OrderCard.jsx
    │       ├── OrderDetailModal.jsx
    │       ├── MenuForm.jsx
    │       └── AdminForm.jsx
    ├── pages/
    │   ├── customer/
    │   │   ├── MenuPage.jsx
    │   │   ├── CartPage.jsx
    │   │   ├── OrderConfirmPage.jsx
    │   │   ├── OrderSuccessPage.jsx
    │   │   ├── CustomerOrderHistoryPage.jsx
    │   │   └── TableSetupPage.jsx
    │   └── admin/
    │       ├── AdminLoginPage.jsx
    │       ├── DashboardPage.jsx
    │       ├── TableManagePage.jsx
    │       ├── MenuManagePage.jsx
    │       └── AdminManagePage.jsx
    ├── utils/
    │   ├── localStorage.js
    │   └── formatters.js
    └── styles/
        ├── global.css
        ├── customer.css
        └── admin.css
```

## Story Coverage

| Story | Status | 구현 파일 |
|---|---|---|
| US-C01 | ✅ | TableSetupPage, TableAuthContext |
| US-C02 | ✅ | MenuPage, CategoryTabs, MenuCard |
| US-C03 | ✅ | CartPage, CartItem, CartContext |
| US-C04 | ✅ | OrderConfirmPage, OrderSuccessPage |
| US-C05 | ✅ | CustomerOrderHistoryPage, usePolling |
| US-A01 | ✅ | AdminLoginPage, AuthContext |
| US-A02 | ✅ | AdminManagePage, AdminForm |
| US-A03 | ✅ | DashboardPage, useSSE, TableCard |
| US-A04 | ✅ | TableManagePage |
| US-A05 | ✅ | DashboardPage, OrderDetailModal |
| US-A06 | ✅ | TableManagePage |
| US-A07 | ✅ | TableManagePage |
| US-A08 | ✅ | MenuManagePage, MenuForm |

## Mock 모드
- `VITE_USE_MOCK=true` 환경변수로 mock/real API 전환
- Unsplash 이미지 URL을 mock 메뉴 데이터에 포함
