import { useDispatch } from "react-redux"
import { setTheme } from "../redux/features/themeSlice"

const Theme = ({theme}) => {
   
    const dispatch=useDispatch()
    const handleThemeChange=()=>{
        dispatch(setTheme(theme==='dark'?'light':'dark'))
    }


  return (
    <div>
      <button
      onClick={handleThemeChange}
      className="rounded-lg border px-4 py-2"
    >
      {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
    </div>
  )
}

export default Theme
