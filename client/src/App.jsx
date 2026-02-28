import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { TableAuthProvider } from './contexts/TableAuthContext';
import { CartProvider } from './contexts/CartContext';

// Customer Pages
import MenuPage from './pages/customer/MenuPage';
import CartPage from './pages/customer/CartPage';
import OrderConfirmPage from './pages/customer/OrderConfirmPage';
import OrderSuccessPage from './pages/customer/OrderSuccessPage';
import CustomerOrderHistoryPage from './pages/customer/CustomerOrderHistoryPage';
import TableSetupPage from './pages/customer/TableSetupPage';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './components/admin/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import TableManagePage from './pages/admin/TableManagePage';
import MenuManagePage from './pages/admin/MenuManagePage';
import AdminManagePage from './pages/admin/AdminManagePage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TableAuthProvider>
          <CartProvider>
            <Routes>
              {/* Customer Routes */}
              <Route path="/" element={<MenuPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/order/confirm" element={<OrderConfirmPage />} />
              <Route path="/order/success/:orderId" element={<OrderSuccessPage />} />
              <Route path="/orders" element={<CustomerOrderHistoryPage />} />
              <Route path="/table-setup" element={<TableSetupPage />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="tables" element={<TableManagePage />} />
                <Route path="menus" element={<MenuManagePage />} />
                <Route path="accounts" element={<AdminManagePage />} />
                <Route index element={<Navigate to="dashboard" replace />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </CartProvider>
        </TableAuthProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
