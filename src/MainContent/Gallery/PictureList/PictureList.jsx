import "./PictureList.css"

const PictureList = ({pictures, selectedPictureId, onPictureSelect}) => {
    if(pictures.length === 0){
        return(
            <div className="picture-list-empty">
                <p>No pictures are available yet.</p>
            </div>
        )
    }

    return(
        <div className="picture-list" aria-label="Gallery pictures">
            {pictures.map((picture) => (
                <button
                    key={picture.id}
                    type="button"
                    className={`picture-list-item ${selectedPictureId === picture.id ? "selected" : ""}`}
                    onClick={() => onPictureSelect(picture)}
                >
                    <img src={picture.src} alt={picture.title} />
                    <span>{picture.fileName}</span>
                </button>
            ))}
        </div>
    )
}

export default PictureList
