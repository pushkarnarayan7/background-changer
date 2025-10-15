const colorMap = {
  red: 'bg-red-600',
  blue: 'bg-blue-600',
  yellow: 'bg-yellow-400',
  green: 'bg-green-600',
};
const hoverMap = {
  red: 'hover:bg-red-500',
  blue: 'hover:bg-blue-500',
  yellow: 'hover:bg-yellow-500',
  green: 'hover:bg-green-500',
};

function Btn({ colorName, activeColor, Clicked }) {
  const isActive = activeColor === colorMap[colorName];
  return (
    <button
      onClick={Clicked}
      className={`text-gray-200 btn rounded-3xl w-20 h-10 px-2 py-1 shadow transition ${
        isActive ? colorMap[colorName] : 'bg-gray-100'
      } ${hoverMap[colorName]}`}
    >
      {colorName}
    </button>
  );
}

export default Btn