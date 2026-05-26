'use client';

import Image from 'next/image';

export default function LogoDisplay({ logoName }) {
  // You can use external URLs or local images
  const logoUrl = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${logoName}/${logoName}-original.svg`;

  return (
    <div className="flex justify-center mb-10">
      <div className="relative w-52 h-52 bg-zinc-900 rounded-3xl flex items-center justify-center border border-zinc-700 p-8">
        <Image
          src={logoUrl}
          alt={logoName}
          width={180}
          height={180}
          className="object-contain drop-shadow-xl"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/180?text=${logoName.toUpperCase()}`;
          }}
        />
      </div>
    </div>
  );
}