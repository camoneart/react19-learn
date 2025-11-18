'use client';

import { useCallback, useState } from 'react';

const Ref = () => {
  const [count, setCount] = useState(0);
  const refCallback = useCallback((node: HTMLDivElement | null) => {
    console.log(node);
  }, []);
  return (
    <>
      <div ref={refCallback}>
        <button
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
          onClick={() => setCount((c) => c + 1)}
        >
          Increment
        </button>
      </div>
    </>
  );
};

export default Ref;
