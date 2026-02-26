import "./App.css";
import Routing from "./components/Routing/Routing.jsx";
import Nav from "./components/nav/Nav.jsx";

function App() {
  return (
    <div className="app">
      <Nav />
      <Routing />
    </div>
  );
}

export default App;
