import { useLocation } from "react-router-dom"
import { images } from "../data.js"
export default function ImagePage ()
{
    const location = useLocation()
    const {image} = location.state
    const src = images.find(item => item.id === image).url;
    const alt = ""
    return (
        <div>
            <img src={src} alt={alt} />
        </div>
    )
}
