import { useEffect, useState } from 'react';

const useImage = (url) => {
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!url) {
      setImage(null);
      setStatus('loading');
      return;
    }

    const img = new window.Image();
    
    img.onload = () => {
      setImage(img);
      setStatus('loaded');
    };
    
    img.onerror = () => {
      setStatus('failed');
    };

    img.crossOrigin = 'Anonymous';
    img.src = url;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [url]);

  return [image, status];
};

export default useImage;
