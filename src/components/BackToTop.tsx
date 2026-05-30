import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-brand-dark text-primary-foreground shadow-lg flex items-center justify-center transition-all hover:bg-brand-accent hover:-translate-y-1 cursor-pointer"
      title="Back to top"
    >
      <ArrowUp size={22} />
    </button>
  );
};

export default BackToTop;
