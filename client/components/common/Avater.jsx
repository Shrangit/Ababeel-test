import React from 'react';
import Image from 'next/image';
import selectedAvtar from '../../public/logos/queryIcon/selectedAvtar.svg'

const Avatar1 = ({ width = 40, height = 40 }) => {
  return (
    <div
      className="rounded-full bg-gray-200 overflow-hidden"
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <Image
        src={selectedAvtar}
        alt="Avatar"
        width={width}
        height={height}
        className="rounded-full object-cover w-full h-full"
      />
    </div>
  );
};

export default Avatar1;

