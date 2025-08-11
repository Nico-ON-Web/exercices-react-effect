
import { useState } from "react"


export default function Accordeon() {

    const [ouvert,setOuvert] = useState(false)

    function toggle(){
        if(ouvert == false){
            setOuvert(true) 
        }else{
            setOuvert(false)
        }    
    }

  return (
    <div className="accordeon-item">
        <h3 onClick={toggle}>PEtit titre  
            {ouvert ? <span>v</span>: <span>^</span>}
        </h3>
        {ouvert && <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum aliquid culpa facere amet vel ad, autem quidem voluptate consequatur ipsum, eveniet et quod dolore? Itaque accusantium nemo eligendi tempora id.</p> }
    </div>
  )
}
