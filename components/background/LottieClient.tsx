'use client';

import { Lottie } from 'lottie-react';

interface LottieClientProps {
  animationData: unknown;
  height?: number | string;
  width?: number | string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
}

export default function LottieClient({
  animationData,
  height,
  width,
  className,
  loop = false,
  autoplay = false,
}: LottieClientProps) {
  if (!animationData) return null;

  return (
    <div style={{ height, width }} className={className}>
      <Lottie
        src={animationData}
        loop={loop}
        autoplay={autoplay}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}