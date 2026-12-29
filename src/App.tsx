import { Outlet} from "react-router";
import Menu from './components/Menu'


export default function App () {
  return (
    <div className="wr-app">
      <header className="header-app">
        <Menu />
      </header>
      <main className="content-app">
        <Outlet />
      </main>
    </div>)
}

