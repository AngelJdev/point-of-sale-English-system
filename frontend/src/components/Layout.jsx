import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import './Layout.css';

const Layout = ({ children }) => {
  const { pathname } = useLocation();

  return (
    <div className="layout-container">
      <div className="bubble-overlay bubble-retract"></div>
      <Sidebar />
      <main key={pathname} className="main-content" tabIndex={0}>
        {children}
      </main>
    </div>
  );
};

export default Layout;
