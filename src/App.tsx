import { BrowserRouter } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import Routes from './routes/Routes';
import { NotificationProvider } from './contexts/Notification.context';
import AuthenticationContextProvider from './contexts/Authentication.context';
import { LocalStorageContextProvider } from '@thalesrc/react-utils/storage';

function App() {
  return (
    <BrowserRouter>
      <LocalStorageContextProvider appName='re-di'>
        <AuthenticationContextProvider>
          <NotificationProvider>
            <PrimeReactProvider>
              <Routes />
            </PrimeReactProvider>
          </NotificationProvider>
        </AuthenticationContextProvider>
      </LocalStorageContextProvider>
    </BrowserRouter>
  );
}

export default App;
