"use client";

import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 600;

export default function ScrollAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState(() => 
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [imagesLoaded, setImagesLoaded] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    let animationFrameId: number;
    let currentImageIndex = 1;

    const renderImage = (img: HTMLImageElement) => {
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;

      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      // Object-cover equivalent mapping
      if (imgRatio > canvasRatio) {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      } else {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      }

      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    let cachedMaxScrollTop = 0;
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cachedMaxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
    };
    updateCanvasSize();

    // Use ResizeObserver to keep cachedMaxScrollTop updated without layout thrashing on scroll
    const resizeObserver = new ResizeObserver(() => {
      cachedMaxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
    });
    resizeObserver.observe(document.documentElement);

    const images: HTMLImageElement[] = new Array(FRAME_COUNT);

    const getFrameUrl = (index: number) => {
      if (isMobile) {
        return `/mobile-frames/frame_${index.toString().padStart(6, "0")}.jpg`;
      } else {
        return `/desktop-frames/frame_${index.toString().padStart(6, "0")}.jpg`;
      }
    };

    let isCancelled = false;
    const requestedFrames = new Set<number>();

    const loadFrame = (index: number) => {
      if (index < 1 || index > FRAME_COUNT || requestedFrames.has(index)) return;
      if (isCancelled) return;

      requestedFrames.add(index);
      const img = new Image();
      img.src = getFrameUrl(index);
      
      img.onload = () => {
        if (isCancelled) return;
        images[index - 1] = img;
        setImagesLoaded((prev) => prev + 1);
        
        // Render if this image is the one we're currently waiting for
        if (currentImageIndex === index) {
          if (animationFrameId) cancelAnimationFrame(animationFrameId);
          animationFrameId = requestAnimationFrame(() => renderImage(img));
        }
      };
    };

    // Fast load ONLY the very first 3 frames so initial render is instant.
    for (let i = 1; i <= 3; i++) {
      loadFrame(i);
    }

    // Background prefetch keyframes (every 10th frame) so fast scrolling has fallbacks
    let prefetchIndex = 10;
    const prefetchInterval = setInterval(() => {
      if (prefetchIndex <= FRAME_COUNT) {
        loadFrame(prefetchIndex);
        prefetchIndex += 10;
      } else {
        clearInterval(prefetchInterval);
      }
    }, 50);

    let lookaheadTimeout: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      const scrollTop = window.scrollY;

      if (cachedMaxScrollTop <= 0) return;

      const scrollFraction = Math.max(0, Math.min(1, scrollTop / cachedMaxScrollTop));
      const frameIndex = Math.max(1, Math.min(FRAME_COUNT, Math.floor(scrollFraction * FRAME_COUNT) + 1));
      
      currentImageIndex = frameIndex;
      loadFrame(frameIndex);

      // Smart dynamic lookahead: Defer to avoid overwhelming network during fast scroll
      if (lookaheadTimeout) clearTimeout(lookaheadTimeout);
      lookaheadTimeout = setTimeout(() => {
        for (let i = frameIndex + 1; i <= Math.min(frameIndex + 10, FRAME_COUNT); i++) {
          loadFrame(i);
        }
        for (let i = frameIndex - 1; i >= Math.max(1, frameIndex - 5); i--) {
          loadFrame(i);
        }
      }, 50);

      // Nearest loaded frame fallback: if target frame isn't loaded, find the closest one
      let renderFrameIndex = frameIndex;
      if (!images[renderFrameIndex - 1]?.complete) {
        for (let i = renderFrameIndex - 1; i >= 1; i--) {
          if (images[i - 1]?.complete) {
            renderFrameIndex = i;
            break;
          }
        }
      }

      if (images[renderFrameIndex - 1]?.complete) {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(() => {
          renderImage(images[renderFrameIndex - 1]);
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", () => {
      updateCanvasSize();
      handleScroll();
    });

    return () => {
      isCancelled = true;
      if (lookaheadTimeout) clearTimeout(lookaheadTimeout);
      clearInterval(prefetchInterval);
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile]);

  return (
    <div className="fixed inset-0 w-full h-full bg-black z-0">
      <canvas ref={canvasRef} className="w-full h-full object-cover" />
    </div>
  );
}
