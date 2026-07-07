import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * On route change: scroll to the hash target if there is one (e.g. /#contact
 * from another page), otherwise to the top. scroll-padding-top in index.css
 * keeps targets clear of the fixed navbar.
 */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // wait a frame so the target section exists after a route switch
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
