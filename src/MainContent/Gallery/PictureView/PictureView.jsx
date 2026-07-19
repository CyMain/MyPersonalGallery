import { useState } from "react"
import "./PictureView.css"

const PictureView = ({picture}) => {
    const [isFullView, setIsFullView] = useState(false)

    if(!picture){
        return(
            <article className="picture-view empty">
                <p>Select a picture to inspect it.</p>
            </article>
        )
    }

    return(
        <article className="picture-view">
            <div className="picture-view-toolbar">
                <div>
                    <p className="picture-view-kicker">Selected picture</p>
                    <h3>{picture.title}</h3>
                </div>
                <button type="button" onClick={() => setIsFullView((current) => !current)}>
                    {isFullView ? "Compressed view" : "Full view"}
                </button>
            </div>

            <div className={`picture-preview ${isFullView ? "full" : "compressed"}`}>
                <img src={picture.src} alt={picture.title} />
            </div>

            <div className="picture-details">
                <div>
                    <span>Description</span>
                    <p>{picture.description || "No description has been added for this picture."}</p>
                </div>
                <div>
                    <span>Date added</span>
                    <p>{picture.dateAdded}</p>
                </div>
                <div>
                    <span>File name</span>
                    <p>{picture.fileName}</p>
                </div>
            </div>
        </article>
    )
}

export default PictureView
