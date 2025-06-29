import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa";
import { Button } from "react-bootstrap";

function ScrollToTop() {
  const { pathname } = useLocation();
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  // Show/hide button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {showButton && (
        <Button
          onClick={scrollToTop}
          className="back-to-top-button"
          style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            backgroundColor: '#623686',
            border: 'none',
            boxShadow: '0 4px 12px rgba(98, 54, 134, 0.3)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            animation: showButton ? 'fadeInUp 0.3s ease' : 'fadeOutDown 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#8e44ad';
            e.target.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#623686';
            e.target.style.transform = 'scale(1)';
          }}
        >
          <FaArrowUp size={16} />
        </Button>
      )}
    </>
  );
}

export default ScrollToTop;
