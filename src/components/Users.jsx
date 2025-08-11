import { useEffect, useState } from "react"
import Loader from './Loader';

export default function Users() {

    // J'ai besoin d'un état
    const [users,setUsers] = useState([])
    // je fabrique un etat qui chagera lorsque j'aurais recu la donnée
    const [isLoading, setIsLoading] = useState(true)
   
    useEffect(()=>{
        // au montage de mon composant : ici : la donnée n'est pas encore chargée
        setIsLoading(true)
        // j'appelle l'api au montage du composant
        fetch("https://randomuser.me/api/?results=10")
        .then(rep=>rep.json())
        .then(data=>{
            setUsers(data.results)
            console.log(data)
            // ma donnée est cargée ici apres un certain temps
            setIsLoading(false)
          
        })      
        
        /**
         *  let options: {
         *  method: 'post" , "get"  ... 
         *  
         * }
         *  fetch(url, options={})    // appelle une url
         *  .then(rep => rep.json())   // transforme l'objet response en un format lisible par js => JSON
         *  .then(data => {
         *          j'ai access a ma donnée au format json
         *  })
         *  
         */
    },[])
    
    return (
        isLoading ? <Loader/> :
        <div className="flex gap32">
        {
            users.map((elt,pos)=>{
                return <div className="user-profile" key={pos}>
                    <img src={elt.picture.thumbnail} alt="" />
                    <div>
                        <h5>{elt.name.first} {elt.name.last}</h5>
                        <p>{elt.email}</p>
                    </div>
                </div>
            })
        }
        </div>
    )
}





