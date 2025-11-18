import Counter1 from '@/components/Counter1';
import Counter2 from '@/components/Counter2';
import Ref from '@/components/Ref';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-7xl flex-col items-center justify-center py-32 px-16">
        <Ref />
        <h1 className="text-4xl font-bold mb-4 text-black dark:text-white">
          React 19 Counter Demo
        </h1>
        <p className="text-lg mb-12 text-gray-600 dark:text-gray-400 text-center">
          useActionState と useOptimistic の挙動比較
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
          <Counter1 />
          <Counter2 />
        </div>
        <div className="mt-12 p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border-2 border-yellow-300 dark:border-yellow-700">
          <h3 className="text-xl font-bold mb-4 text-yellow-800 dark:text-yellow-400">
            💡 挙動の違い
          </h3>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <li>
              <strong className="text-blue-600 dark:text-blue-400">#1 (useActionState):</strong>{' '}
              ボタンをクリックすると、APIリクエストが完了するまで（約2秒）カウントは変わらない。
              その間ボタンは無効化される。
            </li>
            <li>
              <strong className="text-green-600 dark:text-green-400">#2 (useOptimistic):</strong>{' '}
              ボタンをクリックすると、即座にカウントが+1される（楽観的更新）。
              バックグラウンドでAPIリクエストが完了するのを待つ間も、UIは既に更新されている。
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
