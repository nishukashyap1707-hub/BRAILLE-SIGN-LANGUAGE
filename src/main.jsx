import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import {Provider as ReduxProvider} from 'react-redux';
import {store} from './store';
import {Provider} from './context/AppContext.jsx';
import App from './App.jsx';
import './index.css';

// Opt in to React Router v7 behaviour now (also removes console warnings)
const ROUTER_FLAGS = {v7_startTransition: true, v7_relativeSplatPath: true};

createRoot(document.getElementById('root')).render(
  <BrowserRouter future={ROUTER_FLAGS}>
    <ReduxProvider store={store}>
      <Provider>
        <App />
      </Provider>
    </ReduxProvider>
  </BrowserRouter>,
);

import './styles.css';
