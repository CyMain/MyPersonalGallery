import "./MainContent.css"
import SSChara from "/CharaIMGs/SSCharaChristmas.jpg"

const MainContent = ()=>{
    return(
        <>
            <h2>This is the Main Content</h2>
            <p>Look at Chara!!!</p>
            <img src={SSChara} alt="A picture of storyshift chara in a christmas hat." />
        </>
    )
}

export default MainContent