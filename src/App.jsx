// src/hooks/useBitcoinModal.ts
export const useBitcoinModal = (delay: number = 1500) => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isHomePage = location.pathname === '/';
    
    if (isHomePage) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delay);
      
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [location.pathname, delay]);

  return {
    isVisible,
    show: () => setIsVisible(true),
    hide: () => setIsVisible(false),
  };
};