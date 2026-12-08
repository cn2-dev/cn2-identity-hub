import { useEffect, useState } from "react";

export default function Reveal({ children, delay }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);
  return visible ? <>{children}</> : null;
}