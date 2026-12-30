import { useDispatch } from "react-redux";
const Tabs = ({ activeTab, setActiveTab }) => {
  const tabs = ["Photos", "Videos"];
  const dispatch=useDispatch()

  return (
    <div className="flex justify-center items-center gap-8 border-b border-gray-200 mb-6">

      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => {dispatch(setActiveTab(tab)) }}


          className={`px-5 py-3 text-sm font-semibold transition-all duration-200
            ${
              activeTab === tab
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-800"
            }`}
        >
          {tab}
        </button>
      ))}

    </div>
  );
};

export default Tabs;
