const SummaryCard = ({ title, value }) => (
  <div className="backdrop-blur-lg bg-white/70 dark:bg-gray-800/60 p-6 rounded-2xl shadow-lg border border-white/30 hover:scale-105 transition-all duration-300">
    
    <h3 className="text-gray-500 text-sm uppercase tracking-wide">
      {title}
    </h3>

    <p className="text-3xl font-bold mt-3 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
      ₹{value}
    </p>

  </div>
);

export default SummaryCard;