import "./MainContent.css"
import Home from "./Home/Home.jsx"
import Gallery from "./Gallery/Gallery.jsx"
import Upload from "./Upload/Upload.jsx"

const views = {
    Home,
    Gallery,
    Upload,
}

const MainContent = ({activeView})=>{
    const ActiveView = views[activeView] || Home

    return(
        <main className="main-content">
            <ActiveView />
        </main>
    )
}

export default MainContent
