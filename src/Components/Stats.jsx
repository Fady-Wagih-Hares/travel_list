const Stats = ({ item }) => {
  // length of array = 0

  if (!item.length)
    return (
      <p className="stats">
        <em>Starting Adding Some Items To Your Packing List 🚀</em>
      </p>
      // if length of array = 0 it does not make sense to make all this calculation
    );
  const numItems = item.length;
  const numPacked = item.filter((item) => item.packed).length;
  const percentageNumber = Math.round((numPacked / numItems) * 100);
  return (
    <footer className="stats">
      <em>
        {percentageNumber === 100
          ? "You Got Everything! Ready To Go ✈️"
          : `💼 You Have ${numItems} Items On Your List, And You Already Packed ${numPacked} (${percentageNumber}%)`}
      </em>
    </footer>
  );
};
export default Stats;
