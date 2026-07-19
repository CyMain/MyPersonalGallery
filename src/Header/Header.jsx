import "./Header.css"

const Link = ({link_name}) =>{
    return(
        <>
            <li>
                <button>
                    {link_name}
                </button>
            </li>
        </>
    )
}

const Header = () => {    
    return(
        <>
            <div className="header-container">
                <ul className="header-links-list">
                    <Link link_name={"Home"}/>
                    <Link link_name={"Gallery"}/>
                </ul>
            </div>
        </>
    )
}

export default Header