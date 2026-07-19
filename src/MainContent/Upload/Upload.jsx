import "./Upload.css"

const Upload = () => {
    return(
        <section className="upload-view">
            <div className="upload-heading">
                <p className="view-label">Upload</p>
                <h2>Add a picture</h2>
                <p>The form is ready for future database storage. For now, it collects the file and optional description only in the interface.</p>
            </div>

            <form className="upload-form">
                <label>
                    Picture file
                    <input type="file" accept="image/*" />
                </label>

                <label>
                    Description
                    <textarea rows="6" placeholder="Optional notes about this picture"></textarea>
                </label>

                <button type="button">UPLOAD</button>
            </form>
        </section>
    )
}

export default Upload
