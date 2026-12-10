'use client';

import Image from 'next/image';
import { BedDouble } from 'lucide-react';
import { useState } from 'react';

type PhotoProps = {
  portrait?: boolean;
};

export function Photo({ portrait = false }: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const src = portrait ? '/hotello-profile.webp' : '/hotello-room.webp';

  return (
    <span className={`photo ${portrait ? 'portrait' : ''}`}>
      {failed ? (
        portrait ? (
          'SL'
        ) : (
          <BedDouble size={30} aria-hidden="true" />
        )
      ) : (
        <Image
          src={src}
          alt={portrait ? '' : 'Warm hotel room with a king bed'}
          fill
          sizes={portrait ? '62px' : '(max-width: 760px) 45vw, 400px'}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
