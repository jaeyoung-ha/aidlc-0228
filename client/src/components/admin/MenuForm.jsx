import { useState, useEffect } from 'react';
import Button from '../common/Button';
import '../../styles/admin.css';

export default function MenuForm({ menu, categories, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: '', price: '', description: '', categoryId: '', imageUrl: '', displayOrder: 1,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (menu) {
      setForm({ name: menu.name, price: String(menu.price), description: menu.description || '', categoryId: menu.categoryId, imageUrl: menu.imageUrl || '', displayOrder: menu.displayOrder || 1 });
    }
  }, [menu]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = '메뉴명을 입력해주세요.';
    if (form.name.length > 100) e.name = '메뉴명은 100자 이내여야 합니다.';
    if (!form.price || isNaN(form.price) || Number(form.price) < 0) e.price = '유효한 가격을 입력해주세요.';
    if (!form.categoryId) e.categoryId = '카테고리를 선택해주세요.';
    if (form.description.length > 500) e.description = '설명은 500자 이내여야 합니다.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({ ...form, price: Number(form.price), displayOrder: Number(form.displayOrder) });
  };

  const set = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>메뉴명 *</label>
        <input value={form.name} onChange={set('name')} data-testid="menu-form-name" />
        {errors.name && <div className="form-error">{errors.name}</div>}
      </div>
      <div className="form-group">
        <label>가격 *</label>
        <input type="number" min="0" value={form.price} onChange={set('price')} data-testid="menu-form-price" />
        {errors.price && <div className="form-error">{errors.price}</div>}
      </div>
      <div className="form-group">
        <label>카테고리 *</label>
        <select value={form.categoryId} onChange={set('categoryId')} data-testid="menu-form-category">
          <option value="">선택</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        {errors.categoryId && <div className="form-error">{errors.categoryId}</div>}
      </div>
      <div className="form-group">
        <label>설명</label>
        <textarea rows={3} value={form.description} onChange={set('description')} data-testid="menu-form-description" />
        {errors.description && <div className="form-error">{errors.description}</div>}
      </div>
      <div className="form-group">
        <label>이미지 URL</label>
        <input value={form.imageUrl} onChange={set('imageUrl')} placeholder="https://..." data-testid="menu-form-image" />
      </div>
      <div className="form-actions">
        <Button variant="secondary" onClick={onCancel} type="button">취소</Button>
        <Button type="submit" data-testid="menu-form-save">{menu ? '수정' : '등록'}</Button>
      </div>
    </form>
  );
}
