import { useEffect, useState } from "react"

export default function Saisie() {

    const [value, setValue] = useState(null)

    useEffect(()=>{
        // au montage du composant je verifie si j'ai quelque chose dans mon localstorage a la clé data
        const item = localStorage.getItem("data")
        if(!item){
            localStorage.setItem("data","")
        }else{
            setValue(item)
        }
       
    },[])

    useEffect(()=>{
        if(value!= null){
            localStorage.setItem("data",value)
        }
        
    },[value])

 
    function handleChange(e){
        setValue(e.target.value)
    }


    return (
        <div>
            <h3>Valeur stockée dans le localstoarge</h3>
            <p>{value}</p>
            <input type="text" onChange={handleChange} />
            
        </div>
    )
}
