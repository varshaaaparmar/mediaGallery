
import { useDispatch, useSelector } from "react-redux";
import { addToCollection, removeFromCollection } from "../redux//features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();

  const savedItems = useSelector(
    (store) => store.Collection.savedItems
  );

  const isSaved = savedItems.some(
    (savedItem) => savedItem.id === item.id
  );

  const handleSave = () => {
    if (isSaved) {
      dispatch(removeFromCollection(item.id));
    } else {
      dispatch(addToCollection(item));
    }
  };

  // const handleDownload = async () => {
  //   try {
  //     const response = await fetch(item.src);
  //     const blob = await response.blob();

  //     const url = URL.createObjectURL(blob);
  //     const link = document.createElement("a");

  //     link.href = url;
  //     link.download = `${item.id}.${item.type === "Photo" ? "jpg" : "mp4"}`;

  //     document.body.appendChild(link);
  //     link.click();
  //     link.remove();

  //     URL.revokeObjectURL(url);
  //   } catch (error) {
  //     console.error("Download failed:", error);
  //   }
  // };

  return (
    <div className="w-full overflow-hidden rounded-xl border bg-white shadow-sm">

      <div className="h-48 overflow-hidden bg-gray-100 sm:h-56">
        {item.type === "Photo" ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <video
            src={item.src}
            poster={item.thumbnail}
            controls
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="p-3">
        <h3 className="line-clamp-2 text-sm font-medium">
          {item.title}
        </h3>

        <div className="mt-3 flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 rounded-lg bg-gray-900 px-3 py-2 text-sm text-white"
          >
            {isSaved ? "Saved ✓" : "Save"}
          </button>

          {/* <button
            onClick={handleDownload}
            className="flex-1 rounded-lg border px-3 py-2 text-sm"
          >
            Download
          </button> */}
        </div>
      </div>

    </div>
  );
};

export default ResultCard;
