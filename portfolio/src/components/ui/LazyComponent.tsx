import { FC, ReactNode, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

interface LazyComponentProps {
  children: ReactNode;
  fallback?: ReactNode;
  threshold?: number;
  rootMargin?: string;
  className?: string;
}

const LazyComponent: FC<LazyComponentProps> = ({
  children,
  fallback = <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />,
  threshold = 0.1,
  rootMargin = '100px',
  className = '',
}) => {
  const { ref, inView } = useInView({
    threshold,
    rootMargin,
    triggerOnce: true,
  });

  return (
    <div ref={ref} className={className}>
      {inView ? children : fallback}
    </div>
  );
};

export default LazyComponent;
