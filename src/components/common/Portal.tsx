import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface PortalProps {
  children: React.ReactNode;
  containerId?: string;
}

export const Portal: React.FC<PortalProps> = ({ children, containerId = 'portal-root' }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!document.getElementById(containerId)) {
      const el = document.createElement('div');
      el.id = containerId;
      document.body.appendChild(el);
    }
    return () => {
      // Optional: Cleanup if container is empty
    };
  }, [containerId]);

  if (!mounted) return null;

  const target = document.getElementById(containerId);
  return target ? createPortal(children, target) : null;
};
