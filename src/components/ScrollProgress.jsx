import { useEffect, useState } from "react"


export default function ScrollProgress() {


    const [width, setWidth] = useState(null);

    useEffect(()=>{
        // au chargement je calcule ou en est la progression de scroll
        
        const timer =setTimeout(progress,150)
       
        
        window.addEventListener("scroll",progress)
        window.addEventListener("resize",progress)

        return ()=>{ 

            window.removeEventListener("scroll",progress)
            window.removeEventListener("resize",progress)
            clearTimeout(timer)
        }

    },[])

    function progress(){
        let taille = (window.scrollY / (document.documentElement.scrollHeight-window.innerHeight)) * 100
        setWidth(taille)
    }
    return (
        <div className="glass">
        <div className="scrolling">
                <div className="inner-scrolling" style={{width: width+"%"}}></div>
            </div> 
        </div>
    )
}
