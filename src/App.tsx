import React, { useState } from 'react';
import ResourceLoadedApp from "./ResourceLoadedApp";
import CircularProgress from '@material-ui/core/CircularProgress';
import{ init } from 'emailjs-com';
import { useEffect } from 'react';
import { usePreloadImages } from './hooks/usePreloadImages';

const images = [
  "/9.jpg",
  "/9m.jpg",
  "/9m.webp",
  "/37.jpg",
  "/37m.jpg",
  "/55.jpg",
  "/55m.jpg",
  "/69.jpg",
  "/69m.jpg",
  "/100.jpg",
  "/100m.jpg",
  "/stars.jpg",
  "/starsSmall.jpg",
];

function App() {
  const [ isLoading, setIsLoading ] = useState<boolean>(true);
  const { start, ready, progress } = usePreloadImages(images);

  useEffect(() => {
    start(); // ręczne rozpoczęcie preloadingu
  }, []);
  
    useEffect(() => {
    if (ready) {
      init("user_GDgPHJRKg1GLbUltmYaW1");
      setIsLoading(false);
    }
  }, [ready]);

  return (
    isLoading ? (
      <div style={{
        display:'flex',
        justifyContent:  'center',
        verticalAlign: 'center',
        height: '100vh',
        width: '100%',
        flexDirection : 'column',
        alignItems:'center'}}>
        <CircularProgress color="secondary" />
        <div style={{
          padding: '20px',
        }}>Ładowanie… {Math.round(progress * 100)}%</div>
      </div>
    ):(
      <ResourceLoadedApp/>
    )
  );
}

function preloadImages(paths: any[]) {
  return Promise.all(
    paths.map(
      (src) =>
        new Promise((resolve, reject) => {
          const img = new Image();
          img.src = src;
          img.onload = resolve;
          img.onerror = reject;
        })
    )
  );
}

export default App;