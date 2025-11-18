import { getCount, increment, decrement } from '@/actions/counter-actions';
import CountDisplay from './CountDisplay';

const Counter: React.FC = async () => {
  // Server Componentでデータを取得
  const count = await getCount();

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-white dark:bg-zinc-900 rounded-lg shadow-lg">
      <CountDisplay count={count} />
      <div className="flex gap-4 justify-center">
        <form action={increment}>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
          >
            Increment
          </button>
        </form>
        <form action={decrement}>
          <button
            type="submit"
            className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
          >
            Decrement
          </button>
        </form>
      </div>
    </div>
  );
};

export default Counter;
