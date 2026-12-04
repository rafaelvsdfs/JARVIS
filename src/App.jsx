import { BrowserRouter, Routes, Route } from 'react-router-dom';

//Screens
import Home from './Screens/Home';
import Tarefas from './Screens/Tarefas';

//Components
import Header from './Components/Header';
import Background from './Components/Background';

// imagens
import logo from './Assets/images/jarvis-logo-classic.png';

function App() {
  return (
    <BrowserRouter>
      <Background />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/tarefas" element={<Tarefas />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;