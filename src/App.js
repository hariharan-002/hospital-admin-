
import './App.css';
import Login from './Components/Login';
import { Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import ApexCharts from './Components/ApexChart'
import TableWidget from './Components/Home';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Home" element={<TableWidget />} />
      <Route path='/ApexChart' element={<ApexCharts/>}/>
    </Routes>
    
  );
}

export default App;
