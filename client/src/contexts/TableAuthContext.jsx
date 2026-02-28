import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { tableLogin as apiTableLogin } from '../api/auth.api';

const TableAuthContext = createContext(null);

export function TableAuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('tableToken'));
  const [tableInfo, setTableInfo] = useState(() => {
    const saved = localStorage.getItem('tableInfo');
    return saved ? JSON.parse(saved) : null;
  });
  const [storeInfo, setStoreInfo] = useState(() => {
    const saved = localStorage.getItem('tableStore');
    return saved ? JSON.parse(saved) : null;
  });

  const isLoggedIn = useCallback(() => !!token && !!tableInfo, [token, tableInfo]);

  const tableLoginFn = useCallback(async (storeId, tableNumber, tablePassword) => {
    const result = await apiTableLogin(storeId, tableNumber, tablePassword);
    setToken(result.token);
    setTableInfo(result.table);
    setStoreInfo(result.store);
    localStorage.setItem('tableToken', result.token);
    localStorage.setItem('tableInfo', JSON.stringify(result.table));
    localStorage.setItem('tableStore', JSON.stringify(result.store));
    localStorage.setItem('tableCredentials', JSON.stringify({ storeId, tableNumber, tablePassword }));
    return result;
  }, []);

  // 자동 로그인 시도 (BR-C01)
  useEffect(() => {
    const tryAutoLogin = async () => {
      const creds = localStorage.getItem('tableCredentials');
      if (!creds || token) return;
      try {
        const { storeId, tableNumber, tablePassword } = JSON.parse(creds);
        await tableLoginFn(storeId, tableNumber, tablePassword);
      } catch {
        localStorage.removeItem('tableCredentials');
        localStorage.removeItem('tableToken');
        localStorage.removeItem('tableInfo');
        localStorage.removeItem('tableStore');
      }
    };
    tryAutoLogin();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <TableAuthContext.Provider value={{
      token,
      storeId: storeInfo?.id || null,
      tableId: tableInfo?.id || null,
      tableNumber: tableInfo?.tableNumber || null,
      sessionId: tableInfo?.sessionId || null,
      storeName: storeInfo?.name || null,
      isLoggedIn,
      tableLogin: tableLoginFn,
    }}>
      {children}
    </TableAuthContext.Provider>
  );
}

export function useTableAuth() {
  const ctx = useContext(TableAuthContext);
  if (!ctx) throw new Error('useTableAuth must be used within TableAuthProvider');
  return ctx;
}
