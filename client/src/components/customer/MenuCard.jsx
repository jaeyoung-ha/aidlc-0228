import { useState } from 'react';
import { formatPrice } from '../../utils/formatters';
import '../../styles/customer.css';

const PLACEHOLDER = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSIjOWNhM2FmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+7J2066+47KeAIOyXhuydjDwvdGV4dD48L3N2Zz4=';

export default function MenuCard({ menu, onAdd }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="menu-card" data-testid={`menu-card-${menu.id}`}>
      <img
        className="menu-card__image"
        src={imgError || !menu.imageUrl ? PLACEHOLDER : menu.imageUrl}
        alt={menu.name}
        onError={() => setImgError(true)}
        loading="lazy"
      />
      <div className="menu-card__body">
        <div className="menu-card__name">{menu.name}</div>
        <div className="menu-card__price">{formatPrice(menu.price)}</div>
        {menu.description && <div className="menu-card__desc">{menu.description}</div>}
        <button className="menu-card__add-btn" onClick={() => onAdd(menu)} data-testid={`menu-add-${menu.id}`}>
          담기
        </button>
      </div>
    </div>
  );
}
