
export default function Loader({ size = 40, color = "#4a90e2" }) {
  const style = {
    width: size,
    height: size,
    border: `${size * 0.1}px solid rgba(0,0,0,0.1)`,
    borderTop: `${size * 0.1}px solid ${color}`,
    borderRadius: "50%",
    animation: "spin 1s linear infinite"
  };

  return (
    <>
    <div className="loader-container">
        <div style={style}></div>

        <style>{`
            @keyframes spin {
            0%   { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
            }
        `}</style>
      </div>
    </>
  );
}