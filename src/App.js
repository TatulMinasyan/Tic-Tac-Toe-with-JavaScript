import './App.css';
import Slider from './Components/Slider/Slider';

function App() {

  const slides = [
    {url:"https://images.pexels.com/photos/461755/pexels-photo-461755.jpeg", title:"nature"},
    {url:"https://images.pexels.com/photos/518557/pexels-photo-518557.jpeg", title:"nature"},
    {url:"https://images.pexels.com/photos/1036148/pexels-photo-1036148.jpeg", title:"nature"},
    {url:"https://images.pexels.com/photos/259637/pexels-photo-259637.jpeg", title:"nature"},
    {url:"https://images.pexels.com/photos/1662145/pexels-photo-1662145.jpeg", title:"nature"},
    {url:"https://images.pexels.com/photos/776614/pexels-photo-776614.jpeg", title:"nature"},
  ]

  const containerStyles = {
    width:"900px",
    height:"580px",
    margin:"0 auto",
  }

  return (
    <div className="App">
      <h1 style={{textAlign:'center', color:'white'}}>Slider</h1>
      <div style={containerStyles}>
        <Slider slides = {slides} />
      </div>
    </div>
  );
}

export default App;
