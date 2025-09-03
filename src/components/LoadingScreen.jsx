import { useEffect, useState } from "react";

function LoadingScreen({ onComplete }) {
  const [text, setText] = useState("");
  const fullText = "Hello World";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index + 1));
      index++;
      if (index === fullText.length) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 1500); // Call onComplete after a short delay
      }
    }, 150);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black text-white flex flex-col justify-center items-center z-50">
      <div className="text-4xl font-bold font-mono mb-4">
        <span>{`<${text} />`}</span>
        <span className="animate-blink ml-1">|</span>
      </div>
      <div className="w-[200px] h-[5px] bg-gray-800 relative overflow-hidden">
        <div className="w-[40%] h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-loading-bar"></div>
      </div>
    </div>
  );
}

export default LoadingScreen;
