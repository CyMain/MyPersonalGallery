import "./Home.css"

const Home = () => {
    return(
        <section className="home-view">
            <div className="home-copy">
                <p className="view-label">Home</p>
                <h2>Your gallery workspace is ready.</h2>
                <p>
                    Use the header to move between the Gallery and Upload views. The frontend shell is set up so database-backed photos can be connected later.
                </p>
            </div>
        </section>
    )
}

export default Home
