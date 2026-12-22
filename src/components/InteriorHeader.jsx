import { useState, useEffect } from 'react';
import MobileMenu from './MobileMenu';
import Logo from '/images/logo750x750.png';
import { useParams } from 'react-router-dom';
import SocialLinks from './SocialLinks';

export default function InteriorHeader() {
  const { lang } = useParams();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuActive, setMenuActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  return (
    <header className="interior-header">
      <div className={`bottom-header ${isScrolled ? 'sticky animated slideInDown' : ''}`}>
        <div className="container">
          <div className="header-content">
            <button
              type="button"
              className="menu-btn"
              onClick={toggleMenu}
              aria-label={lang === 'en' ? 'Menu' : 'Menú'}
              aria-expanded={menuActive}
              aria-controls="site-menu"
            >
              <span className="menu-icon" aria-hidden="true" />
            </button>
            <div className="logo">
              <a href="/" title="Homepage">
                <img src={Logo} alt="Logo" width={140} height={40} />
              </a>
            </div>
            <SocialLinks />
          </div>
        </div>
      </div>
      <MobileMenu menuActive={menuActive} toggleMenu={toggleMenu} />
    </header>
  );
}
