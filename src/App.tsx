import { BrowserRouter } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import Routes from './routes/Routes';

function App() {
  return (
    <BrowserRouter>
      <PrimeReactProvider>
        <Routes />
      </PrimeReactProvider>
    </BrowserRouter>
  );
}

export default App;
