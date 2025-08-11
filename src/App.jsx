import  Saisie from "./components/Saisie"
import ScrollProgress from "./components/ScrollProgress"
import Users from "./components/Users"
import Accordeon from './components/Accordeon';
import AccordeonMultiple from './components/AccordeonMultiple';
function App() {

    return(
        <div className="container">
       
            <h1>Le hook UseEffect</h1>
            <h2>Liste des utilisateurs</h2>
            <Users/> 
            <h2>Suvegrade de donnée dans le local storage</h2>
            <Saisie/>
            <h2>Accordéon simple</h2>
            <Accordeon/>
            <Accordeon/>
            <h2>Accordeon Multiple</h2>
            <AccordeonMultiple/>
            <h2>Ma petite fusée 🚀</h2>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Blanditiis repudiandae fugiat iure. Iure, corporis molestias dicta, repellendus laborum animi necessitatibus nulla placeat illo, aliquam perferendis soluta doloribus. Dolorum, illum fugit?
            Suscipit dolorem autem sapiente quis vel fuga atque. Hic nesciunt, odit voluptate inventore sequi modi vero esse voluptas unde minus at delectus temporibus fugit labore et nemo repudiandae quos harum?
            Maiores consequatur obcaecati sit. Explicabo laboriosam odio provident, quo tempora necessitatibus expedita eveniet unde. Labore voluptates, voluptate, unde harum esse voluptatem consequuntur ab, iure sed ex quam amet suscipit dicta?
            Repellendus aliquid voluptas debitis dignissimos dolorem, neque aperiam. Accusantium officiis enim perspiciatis assumenda saepe, ex voluptate ducimus? Unde inventore quae iusto neque, eveniet esse consectetur eum aliquid? Odio, consequatur soluta?
            Nihil assumenda et iure numquam quis quidem magni dolore, aperiam ab. Pariatur, minima temporibus sunt ullam, tempora consequatur numquam cum neque consectetur dolorum nam dolor repudiandae libero soluta, laborum optio?</p>
            
            <div style={{height: '250px'}}></div>
            <ScrollProgress/>
        </div>
    )
    
}

export default App
