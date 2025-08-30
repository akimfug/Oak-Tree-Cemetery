import './App.scss';
import { JSX } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import MainContent from './components/MainContent/MainContent';
import Notification from './components/ui/Notification/Notification';

function App(): JSX.Element {
  return (
    <div className="app">
      <Sidebar />
      <MainContent />
      <Notification />
    </div>
  );
}

export default App;
