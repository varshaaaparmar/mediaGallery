import axios from 'axios'
const UNSPLASH_KEY= import.meta.env.VITE_UNSPLASH_KEY
const PIXABAY_KEY= import.meta.env.VITE_PIXABAY_KEY 
export async function fetchImages(query,page=1,per_page=30){
    const response= await axios.get('https://api.unsplash.com/search/photos/',
        {
            params:{query,page,per_page},
            headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}

        }
    )
    const data=response.data.results
    return data
    

}
export async function fetchVideos(query,page=1,per_page=30){
    const response=await axios.get('https://pixabay.com/api/videos/',{
        params:{
            key:PIXABAY_KEY,
            q:query,
            per_page:per_page
        }
    })
    const data=await response.data.hits
    return data
}
