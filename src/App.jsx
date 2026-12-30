
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import Tabs from "./components/Tabs";
import ResultGrid from "./components/ResultGrid";
import { useDispatch } from "react-redux";
import { setQuery } from "./redux/features/searchSlice";
import Theme from "./components/Theme";
import { useSelector } from "react-redux";

function App() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Photos");
  const dispatch=useDispatch()

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setQuery(search))
    console.log("Search:", search);
  };
  const theme=useSelector((state)=>state.Theme.theme)

  return (
    <div className={`min-h-screen ${
  theme === "dark"
    ? "bg-gray-900 text-white"
    : "bg-gray-50 text-gray-900"
}`}>

      <header className="relative text-center py-10">

  <div className="absolute right-4 top-4">
    <Theme theme={theme}/>
  </div>

  <h1 className="text-3xl font-bold">
    Inspiration Gallery
  </h1>

  <p className={`mt-2 ${
    Theme === "dark" ? "text-gray-400" : "text-gray-500"
  }`}>
    Discover photos and videos for your inspiration
  </p>

</header>

      <div className="px-4 mb-8">
        <SearchBar
          search={search}
          setSearch={setSearch}
          onSearch={handleSearch}
        />
      </div>

      <div className="px-4">
        <Tabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6">

        {activeTab === "Photos" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Explore Photos
            </h2>
           
          </div>
        )}

        {activeTab === "Videos" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Explore Videos
            </h2>
            
          </div>
        )}
<ResultGrid activeTab={activeTab} />
      </main>


    </div>
  );
}

export default App;
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/varshaaaparmar/mediaGallery.git
git push -u origin main