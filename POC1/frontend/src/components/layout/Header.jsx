import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Button, Drawer } from 'antd';
import {
  MenuOutlined,
  PhoneOutlined,
  MailOutlined,
  CloseOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { companyInfo, navigationLinks } from '../../data/siteData';
import { useTheme } from '../../context/ThemeContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { colors } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = navigationLinks.map((link) => ({
    key: link.path,
    label: <Link to={link.path} style={{ fontSize: '18px', fontWeight: 'bold', color: '#0077B6' }}>{link.name}</Link>,
  }));

  return (
    <>
      {/* Top Bar - Dark Navy */}
      {/* <div
        className="text-white py-3 hidden md:block"
        style={{ backgroundColor: colors.dark }}
      >
        <div className="w-full px-4 lg:px-4 flex justify-between items-center text-base">
          <div className="flex items-center gap-8">
            <a
              href={`tel:${companyInfo.phone}`}
              className="flex items-center gap-2 text-primary-600  text-lg"
            >
              <PhoneOutlined className="text-lg" />
              <span>{companyInfo.phone}</span>
            </a>
            <a
              href={`mailto:${companyInfo.email}`}
              className="flex items-center gap-2 text-primary-600  text-lg"
            >
              <MailOutlined className="text-lg" />
              <span>{companyInfo.email}</span>
            </a>
          </div>
          <div className="text-primary-600  text-lg  pr-20">
            {companyInfo.workingHours}
          </div>
        </div>
      </div> */}
      {/* <div className='w-full border-b-2 border-red-600'></div> */}

      {/* Main Header - White Background */}
      <header
        className={`sticky !py-2  z-50 transition-all duration-300 w-full !bg-[#f5f5f5] ${isScrolled ? 'shadow-xl' : 'shadow-md'}`}
     
      >
        <div className="w-full  pr-8 pl-4">
          <div className="flex items-center justify-between h-20 pr-20">
            {/* Logo */}
            <Link to="/" className="flex items-center flex-shrink-0">
              <img
                src="/logo.png"
                alt="Purifier India"
                className="h-56 sm:h-[72px] lg:h-56 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:block">
              <Menu
                mode="horizontal"
                selectedKeys={[location.pathname]}
                items={menuItems}
                className="border-none bg-transparent font-medium header-nav-menu header-dark-text"
                style={{ minWidth: 500, backgroundColor: 'transparent' }}
              />
            </nav>

            {/* CTA Button & Settings */}
            <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
              <Link to="/settings">
                <Button
                  type="text"
                  icon={<SettingOutlined className="text-gray-600 text-lg" />}
                  className="hover:bg-gray-100 rounded-full"
                />
              </Link>
              <Link to="/contact">
                <Button
                  size="large"
                  className="h-12 px-6 font-semibold border-2 border-[#0077B6] text-[#0077B6] hover:bg-[#0077B6] hover:text-white transition-all duration-300 whitespace-nowrap"
                  style={{ backgroundColor: 'transparent' }}
                >
                  Get Free Quote
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Button
              type="text"
              icon={<MenuOutlined className="text-xl text-gray-700" />}
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-full"
            />
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <Drawer
        title={
          <img
            src="/logo.png"
            alt="Purifier India"
            className="h-12 w-auto object-contain"
          />
        }
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        closeIcon={<CloseOutlined />}
        width="85vw"
        styles={{
          wrapper: { maxWidth: '320px' },
          header: { borderBottom: `2px solid ${colors.accent}` }
        }}
      >
        <div className="flex flex-col gap-2">
          {navigationLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-3 rounded-lg transition-all duration-200 text-lg font-bold ${
                location.pathname === link.path
                  ? 'text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              style={location.pathname === link.path ? { backgroundColor: colors.primary } : {}}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/settings"
            onClick={() => setMobileMenuOpen(false)}
            className={`px-4 py-3 rounded-lg transition-all duration-200 text-lg font-bold flex items-center gap-2 ${
              location.pathname === '/settings'
                ? 'text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            style={location.pathname === '/settings' ? { backgroundColor: colors.primary } : {}}
          >
            <SettingOutlined />
            Settings
          </Link>

          <div className="mt-6 pt-6 border-t-2" style={{ borderColor: colors.accent }}>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button
                type="primary"
                block
                size="large"
                className="h-14 text-base font-semibold"
                style={{ backgroundColor: colors.ctaButton }}
              >
                Get Free Quote
              </Button>
            </Link>
          </div>

          <div className="mt-6 pt-6 border-t" style={{ borderColor: colors.accent }}>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">Contact Us</p>
            <a
              href={`tel:${companyInfo.phone}`}
              className="flex items-center gap-3 py-3 text-gray-600 hover:text-[#0077B6] transition-colors"
            >
              <PhoneOutlined style={{ color: colors.primary }} />
              {companyInfo.phone}
            </a>
            <a
              href={`mailto:${companyInfo.email}`}
              className="flex items-center gap-3 py-3 text-gray-600 hover:text-[#0077B6] transition-colors"
            >
              <MailOutlined style={{ color: colors.primary }} />
              <span className="truncate">{companyInfo.email}</span>
            </a>
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default Header;
