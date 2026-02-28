import apiClient, { USE_MOCK } from './client';
import { getCategoriesByStore, mockCategories } from '../mocks/categories';
import { getMenusByStore, mockMenus } from '../mocks/menus';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getCategories(storeId) {
  if (USE_MOCK) {
    await delay(200);
    return { categories: getCategoriesByStore(storeId) };
  }
  const { data } = await apiClient.get(`/stores/${storeId}/categories`);
  return data;
}

export async function createCategory(storeId, payload) {
  if (USE_MOCK) {
    await delay(200);
    const cat = { id: `cat-${Date.now()}`, storeId, ...payload };
    mockCategories.push(cat);
    return { category: cat };
  }
  const { data } = await apiClient.post(`/stores/${storeId}/categories`, payload);
  return data;
}

export async function updateCategory(storeId, categoryId, payload) {
  if (USE_MOCK) {
    await delay(200);
    const cat = mockCategories.find((c) => c.id === categoryId);
    if (cat) Object.assign(cat, payload);
    return { category: cat };
  }
  const { data } = await apiClient.put(`/stores/${storeId}/categories/${categoryId}`, payload);
  return data;
}

export async function deleteCategory(storeId, categoryId) {
  if (USE_MOCK) {
    await delay(200);
    const idx = mockCategories.findIndex((c) => c.id === categoryId);
    if (idx !== -1) mockCategories.splice(idx, 1);
    return { success: true };
  }
  const { data } = await apiClient.delete(`/stores/${storeId}/categories/${categoryId}`);
  return data;
}

export async function getMenus(storeId, categoryId) {
  if (USE_MOCK) {
    await delay(200);
    return { menus: getMenusByStore(storeId, categoryId) };
  }
  const params = categoryId ? { categoryId } : {};
  const { data } = await apiClient.get(`/stores/${storeId}/menus`, { params });
  return data;
}

export async function createMenu(storeId, payload) {
  if (USE_MOCK) {
    await delay(300);
    const menu = { id: `menu-${Date.now()}`, storeId, ...payload };
    mockMenus.push(menu);
    return { menu };
  }
  const { data } = await apiClient.post(`/stores/${storeId}/menus`, payload);
  return data;
}

export async function updateMenu(storeId, menuId, payload) {
  if (USE_MOCK) {
    await delay(300);
    const menu = mockMenus.find((m) => m.id === menuId);
    if (menu) Object.assign(menu, payload);
    return { menu };
  }
  const { data } = await apiClient.put(`/stores/${storeId}/menus/${menuId}`, payload);
  return data;
}

export async function deleteMenu(storeId, menuId) {
  if (USE_MOCK) {
    await delay(200);
    const idx = mockMenus.findIndex((m) => m.id === menuId);
    if (idx !== -1) mockMenus.splice(idx, 1);
    return { success: true };
  }
  const { data } = await apiClient.delete(`/stores/${storeId}/menus/${menuId}`);
  return data;
}

export async function reorderMenus(storeId, menuIds) {
  if (USE_MOCK) {
    await delay(200);
    menuIds.forEach((id, index) => {
      const menu = mockMenus.find((m) => m.id === id);
      if (menu) menu.displayOrder = index + 1;
    });
    return { success: true };
  }
  const { data } = await apiClient.put(`/stores/${storeId}/menus/reorder`, { menuIds });
  return data;
}
