type CountDisplayProps = {
  count: number;
};

const CountDisplay: React.FC<CountDisplayProps> = ({ count }) => {
  return <div className="text-4xl font-bold text-center py-8">Count: {count}</div>;
};

export default CountDisplay;
