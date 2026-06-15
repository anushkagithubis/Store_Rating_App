import React, { useState } from 'react';

const StarRating = ({ value = 0, onChange, readOnly = false, size = 'md' }) => {
  const [hovered, setHovered] = useState(0);

  const active = hovered || value;
  const fontSize = size === 'sm' ? '0.9rem' : size === 'lg' ? '1.5rem' : '1.1rem';

  return (
    <span className="stars" style={{ fontSize }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`star ${n <= active ? 'filled' : ''}`}
          onMouseEnter={() => !readOnly && setHovered(n)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          onClick={() => !readOnly && onChange && onChange(n)}
          style={{ cursor: readOnly ? 'default' : 'pointer' }}
          title={`${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </span>
      ))}
    </span>
  );
};

export default StarRating;
