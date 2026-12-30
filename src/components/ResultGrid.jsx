import { fetchImages, fetchVideos } from "../api/mediaApi";
import { useDispatch, useSelector } from "react-redux";
import {
  setResults,
  setLoading,
  setError,
  setHasSearched,
  clearResults
} from "../redux/features/searchSlice";
import { useEffect } from "react";
import ResultCard from "./ResultCard";

const ResultGrid = ({ activeTab }) => {

  const { query, results, loading, error, hasSearched } = useSelector(
    (store) => store.search
  );

  const dispatch = useDispatch();

  useEffect(function () {
    if (!query) return;
    dispatch(setResults([]));
    dispatch(setLoading(true));
    dispatch(setError(null));
    const getData = async () => {
      dispatch(clearResults())
      dispatch(setLoading(true));
      try {
        dispatch(setError(null));

        let response = [];

        if (activeTab === "Photos") {
          let data = await fetchImages(query)
          response = data.map((item) => ({
            id: item.id,
            type: 'Photo',
            thumbnail: item.urls.small,
            title: item.alt_description,
            src: item.urls.full

          }))
          console.log(response)

        } else {
          let data = await fetchVideos(query)
          response = data.map((item) => ({
            id: item.id,
            type: 'Video',
            thumbnail: item.videos.small.thumbnail,
            title: item.description,
            src: item.videos.large.url
          }))
          console.log(response)

        }
        dispatch(setHasSearched(true))
        dispatch(setResults(response));

      } catch (error) {
        console.log("Error message:", error.message);
        dispatch(setError(error.message));

      } finally {
        dispatch(setLoading(false));
      }
    };
    getData()
  }, [query, activeTab])
  if (!query.trim()) return null;

if (loading) {
  return <h1>Loading...</h1>;
}

if (error) {
  return <h1>Error: {error}</h1>;
}

if (hasSearched && results.length === 0) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h2 className="text-2xl font-semibold text-gray-700">
        No results found
      </h2>
      <p className="mt-2 text-gray-500">
        Try searching with a different keyword.
      </p>
    </div>
  );
}
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 p-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {results.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  );
}
export default ResultGrid;