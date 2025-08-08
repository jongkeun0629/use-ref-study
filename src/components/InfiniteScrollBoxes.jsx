import { useEffect, useRef, useState } from "react";
import RandomBox from "./RandomBox";
import { normalizeModuleId } from "vite/module-runner";

const InfiniteScrollBoxes = () => {
  const [boxes, setBoxes] = useState([]);

  const loaderRef = useRef(normalizeModuleId);

  const loadMoreBoxes = () => {
    setBoxes((prev) => {
      const start = prev.length;
      const newBoxes = Array.from({ length: 12 }, (_, i) => ({
        id: start + i + 1,
      }));

      return [...prev, ...newBoxes];
    });
  };

  useEffect(() => {
    loadMoreBoxes();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) loadMoreBoxes();
    });

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }
    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, []);

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {boxes.map((box) => (
          <RandomBox key={box.id} id={box.id} />
        ))}
      </div>
      <div
        ref={loaderRef}
        className="bg-transparent text-transparent h-8 mt-8 flex justify-center items-center"
      >
        InfiniteScroll
      </div>
    </div>
  );
};

export default InfiniteScrollBoxes;
