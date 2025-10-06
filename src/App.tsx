import { BrowserRouter } from "react-router-dom";
import AllScreen from "./AllScreen";
import "./index.css"

function App() {
  return (

    <div>
      <BrowserRouter>
      <AllScreen />
    </BrowserRouter>
    </div>
  );
}

export default App;
