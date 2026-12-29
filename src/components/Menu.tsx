import { NavLink } from "react-router"

const getMenuClass = 
  ({isActive}:{isActive: boolean}) => 
  (`menu__item ${isActive ? 'menu__item-active' : ''}`)

export default function Menu () {

  return (
    <nav className="menu">
        <NavLink to="/" end className={getMenuClass} >Главная</NavLink>
        <NavLink to="/drift" className={getMenuClass}>Дрифт-такси</NavLink>
        <NavLink to="/timeattack" className={getMenuClass}>Time Attack</NavLink>
        <NavLink to="/forza" className={getMenuClass}>Forza Karting</NavLink>
      
    </nav>
  )
}