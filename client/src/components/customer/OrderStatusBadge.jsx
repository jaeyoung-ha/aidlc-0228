import Badge from '../common/Badge';
import { statusLabels } from '../../utils/formatters';

export default function OrderStatusBadge({ status }) {
  return <Badge text={statusLabels[status] || status} status={status} />;
}
