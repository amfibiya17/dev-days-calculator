import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/main.scss';
import DevDaysCalculator from './components/DevDaysCalculator.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DevDaysCalculator />
  </React.StrictMode>
)
