'use client';

import { useActionState, useOptimistic, startTransition } from 'react';
import CountDisplay from './CountDisplay';

const Counter2: React.FC = () => {
  const [count, increment, isPending] = useActionState(
    async (currentCount: number) => {
      // APIリクエストをシミュレート（2秒の遅延）
      await fetch('https://api.example.com/increment', {
        method: 'POST',
      }).catch(() => {
        // エラーを無視（ダミーAPIなので）
      });

      // 遅延を追加して違いをわかりやすく
      await new Promise((resolve) => setTimeout(resolve, 2000));

      return currentCount + 1;
    },
    0
  );

  const [displayCount, addOptimistic] = useOptimistic(
    count,
    (currentCount: number, optimisticValue: number) => {
      return currentCount + optimisticValue;
    }
  );

  const handleClick = () => {
    startTransition(() => {
      addOptimistic(1);
      increment();
    });
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-white dark:bg-zinc-900 rounded-lg shadow-lg border-2 border-green-300 dark:border-green-700">
      <h2 className="text-2xl font-bold text-green-600 dark:text-green-400">
        #2: useActionState + useOptimistic
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
        即座にUIを楽観的に更新し、バックグラウンドでAPIリクエスト
      </p>
      <CountDisplay count={displayCount} />
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className={`px-6 py-3 rounded-lg transition-colors font-medium ${
          isPending
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-green-500 text-white hover:bg-green-600'
        }`}
      >
        {isPending ? 'Processing...' : 'Increment'}
      </button>
      {isPending && (
        <p className="text-sm text-orange-600 dark:text-orange-400 animate-pulse">
          ⏳ APIリクエスト中...（でもUIは既に更新済み！）
        </p>
      )}
    </div>
  );
};

export default Counter2;

