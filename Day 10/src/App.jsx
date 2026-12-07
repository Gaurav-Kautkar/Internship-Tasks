
import Header from "./components/Header";
import Home from "./components/Home";
import Footer from "./components/Footer";

import "./App.css";

function App() {
    return (
        <div>

            <Header title="My Student Portal" />

            <Home
                name="Gaurav Kautkar"
                course="MCA"
                college="Sri Balaji University, Pune"
            />

            <Footer year={2026} />

        </div>
    );
}

export default App;
