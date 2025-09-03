'use client';

import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import dynamic from 'next/dynamic';

const UnicornScene = dynamic(() => import('unicornstudio-react'), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-gradient-to-b from-purple-900 to-black" />
});

export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Set initial size
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { ...windowSize, mounted };
};

export const Component = () => {
  const { width, height, mounted } = useWindowSize();

  if (!mounted) {
    return <div className="w-full h-full bg-gradient-to-b from-purple-900 to-black" />;
  }

  return (
    <div className={cn("flex flex-col items-center w-full h-full")}>
      <UnicornScene 
        production={true} 
        projectId="cbmTT38A0CcuYxeiyj5H" 
        width={width} 
        height={height} 
      />
    </div>
  );
};