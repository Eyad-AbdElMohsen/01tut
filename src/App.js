import './App.css';
import Content from './Content';
import Header from './Header';
import Logo from './ReactLogo';

function App() {
  const name = "John Doe";
  return (
    <div className="App">
      <Header />
      <Logo />
      <Content />
    </div>
  );
} 

export default App;
