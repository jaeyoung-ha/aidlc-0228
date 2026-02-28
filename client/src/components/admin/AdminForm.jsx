import { useState, useEffect } from 'react';
import Button from '../common/Button';
import '../../styles/admin.css';

export default function AdminForm({ admin, onSave, onCancel }) {
  const [form, setForm] = useState({ username: '', password: '', role: 'staff' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (admin) setForm({ username: admin.username, password: '', role: admin.role });
  }, [admin]);

  const validate = () => {
    const e = {};
    if (!admin && !form.username.trim()) e.username = '사용자명을 입력해주세요.';
    if (!admin && form.username.length < 3) e.username = '사용자명은 최소 3자 이상이어야 합니다.';
    if (!admin && (!form.password || form.password.length < 8)) e.password = '비밀번호는 최소 8자 이상이어야 합니다.';
    if (admin && form.password && form.password.length < 8) e.password = '비밀번호는 최소 8자 이상이어야 합니다.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = { role: form.role };
    if (!admin) { payload.username = form.username; payload.password = form.password; }
    if (admin && form.password) payload.password = form.password;
    onSave(payload);
  };

  const set = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>사용자명 {!admin && '*'}</label>
        <input value={form.username} onChange={set('username')} disabled={!!admin} data-testid="admin-form-username" />
        {errors.username && <div className="form-error">{errors.username}</div>}
      </div>
      <div className="form-group">
        <label>비밀번호 {!admin && '*'}{admin && '(변경 시에만 입력)'}</label>
        <input type="password" value={form.password} onChange={set('password')} data-testid="admin-form-password" />
        {errors.password && <div className="form-error">{errors.password}</div>}
      </div>
      <div className="form-group">
        <label>역할</label>
        <select value={form.role} onChange={set('role')} data-testid="admin-form-role">
          <option value="staff">직원</option>
          <option value="manager">점장</option>
        </select>
      </div>
      <div className="form-actions">
        <Button variant="secondary" onClick={onCancel} type="button">취소</Button>
        <Button type="submit" data-testid="admin-form-save">{admin ? '수정' : '등록'}</Button>
      </div>
    </form>
  );
}
