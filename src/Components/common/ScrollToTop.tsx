"use client";

import { useState, useEffect } from "react";
import { LuArrowUp } from "react-icons/lu";
import styles from "@/app/scroll.module.css";

const ScrollToTop = () => {
  const [showTopBtn, setShowTopBtn] = useState<boolean>(false);

  useEffect(() => {
    const handleShowBtn = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };

    window.addEventListener("scroll", handleShowBtn, { passive: true });

    return () => window.removeEventListener("scroll", handleShowBtn);
  }, []);

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className={styles.topToBottom}>
      {showTopBtn ? (
        <button onClick={goToTop} className={styles.btnStyle} aria-label="Back to top">
          <LuArrowUp size={16} strokeWidth={1.5} />
        </button>
      ) : null}
    </div>
  );
};
export default ScrollToTop;
