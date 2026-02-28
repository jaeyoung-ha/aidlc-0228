import Modal from './Modal';
import Button from './Button';
import './ConfirmDialog.css';

export default function ConfirmDialog({ isOpen, message, onConfirm, onCancel }) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title="확인">
      <p className="confirm-message">{message}</p>
      <div className="confirm-actions">
        <Button variant="secondary" onClick={onCancel} data-testid="confirm-cancel-button">취소</Button>
        <Button variant="danger" onClick={onConfirm} data-testid="confirm-ok-button">확인</Button>
      </div>
    </Modal>
  );
}
