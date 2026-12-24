import { FC } from 'react';
import {
  PiArrowDownBold,
  PiArrowLeftBold,
  PiArrowRightBold,
  PiArrowUpBold,
  PiArrowUpRightBold,
} from 'react-icons/pi';

const icons = {
  up: PiArrowUpBold,
  down: PiArrowDownBold,
  left: PiArrowLeftBold,
  right: PiArrowRightBold,
  'up-right': PiArrowUpRightBold,
};

// Единый набор стрелок (Phosphor Bold). SVG вместо символов ← → ↗:
// iOS рисует ↗ как цветной эмодзи
const ArrowIcon: FC<{
  direction?: keyof typeof icons;
  className?: string;
}> = ({ direction = 'up-right', className }) => {
  const Icon = icons[direction];
  return (
    <Icon
      aria-hidden="true"
      className={className}
      style={{ display: 'inline-block', verticalAlign: '-0.125em' }}
    />
  );
};

export default ArrowIcon;
