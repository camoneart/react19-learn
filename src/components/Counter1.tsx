'use client';

import { useActionState } from 'react';
import CountDisplay from './CountDisplay';

const Counter1: React.FC = () => {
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

  const handleClick = () => {
    increment();
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-white dark:bg-zinc-900 rounded-lg shadow-lg border-2 border-blue-300 dark:border-blue-700">
      <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        #1: useActionState のみ
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
        APIリクエストが完了するまでUIは更新されない
      </p>
      <CountDisplay count={count} />
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className={`px-6 py-3 rounded-lg transition-colors font-medium ${
          isPending
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-500 text-white hover:bg-blue-600'
        }`}
      >
        {isPending ? 'Processing...' : 'Increment'}
      </button>
      {isPending && (
        <p className="text-sm text-orange-600 dark:text-orange-400 animate-pulse">
          ⏳ APIリクエスト中...
        </p>
      )}
    </div>
  );
};

export default Counter1;

