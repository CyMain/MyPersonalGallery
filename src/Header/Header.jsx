import "./Header.css"

const views = ['Home', 'Gallery', 'Upload']

const Link = ({linkName, isActive, onSelect}) =>{
    return(
        <li>
            <button
                type="button"
                className={`header-link-button ${isActive ? 'active' : ''}`}
                onClick={() => onSelect(linkName)}
                aria-current={isActive ? 'page' : undefined}
            >
                {linkName}
            </button>
        </li>
    )
}

const Header = ({activeView, onViewChange}) => {
    return(
        <header className="header-container">
            <nav className="header-nav" aria-label="Main navigation">
                <h1 className="header-title">My Personal Gallery</h1>
                <ul className="header-links-list">
                    {views.map((view) => (
                        <Link
                            key={view}
                            linkName={view}
                            isActive={activeView === view}
                            onSelect={onViewChange}
                        />
                    ))}
                </ul>
            </nav>
        </header>
    )
}

export default Header
