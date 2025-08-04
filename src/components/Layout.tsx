import { useLocation, Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const getNavItemStyle = (path: string) => {
    const isActive = location.pathname === path;
    return {
      iconColor: isActive ? 'rgba(163, 136, 238, 1)' : 'rgba(122, 120, 129, 1)',
      textColor: isActive ? 'rgba(163, 136, 238, 1)' : 'rgba(122, 120, 129, 1)',
      fontWeight: isActive ? 'font-medium' : ''
    };
  };

  return (
    <div className="min-h-screen flex flex-col w-[390px] mx-auto font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] relative" style={{ lineHeight: '1.4' }}>
      {/* Status Bar */}
      <div className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
        <div className="time">9:41</div>
        <div className="text-xs flex gap-x-1.5">
          <i className="fas fa-signal-perfect"></i>
          <i className="fas fa-wifi-strong"></i>
          <i className="fas fa-battery-three-quarters"></i>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {children}
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <Link to="/" className="flex flex-col grow shrink items-center basis-0">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-house" style={{ color: getNavItemStyle('/').iconColor }}></i>
            </div>
            <span className={`mt-1 text-[12px] ${getNavItemStyle('/').fontWeight}`} style={{ color: getNavItemStyle('/').textColor }}>首页</span>
          </Link>
          <Link to="/draw" className="flex flex-col grow shrink items-center basis-0">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-gift" style={{ color: getNavItemStyle('/draw').iconColor }}></i>
            </div>
            <span className={`mt-1 text-[12px] ${getNavItemStyle('/draw').fontWeight}`} style={{ color: getNavItemStyle('/draw').textColor }}>抽盒</span>
          </Link>
          <Link to="/profile" className="flex flex-col grow shrink items-center basis-0">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-user" style={{ color: getNavItemStyle('/profile').iconColor }}></i>
            </div>
            <span className={`mt-1 text-[12px] ${getNavItemStyle('/profile').fontWeight}`} style={{ color: getNavItemStyle('/profile').textColor }}>我的</span>
          </Link>
        </nav>
        <div className="flex justify-center items-center h-[34px]" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <div className="w-[134px] h-[5px] rounded-[3px]" style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Layout;