import { useState } from "react"
import "./Gallery.css"
import PictureList from "./PictureList/PictureList.jsx"
import PictureView from "./PictureView/PictureView.jsx"

const galleryPictures = [
    {
        id: "ss-chara-christmas",
        src: "/CharaIMGs/SSCharaChristmas.jpg",
        fileName: "SSCharaChristmas.jpg",
        title: "Storyshift Chara Christmas",
        description: "A placeholder gallery entry loaded from the public folder.",
        dateAdded: "March 4, 2025",
    },
]

const Gallery = () => {
    const [selectedPicture, setSelectedPicture] = useState(galleryPictures[0])

    return(
        <section className="gallery-view">
            <div className="gallery-heading">
                <div>
                    <p className="view-label">Gallery</p>
                    <h2>Picture library</h2>
                </div>
                <p>{galleryPictures.length} photo{galleryPictures.length === 1 ? "" : "s"}</p>
            </div>

            <div className="gallery-layout">
                <PictureList
                    pictures={galleryPictures}
                    selectedPictureId={selectedPicture?.id}
                    onPictureSelect={setSelectedPicture}
                />
                <PictureView picture={selectedPicture} />
            </div>
        </section>
    )
}

export default Gallery
