// TopLoadingBar.jsx

const TopLoadingBar = ({
  message = "Loading...", // For accessibility (tooltip and screen reader)
  height = "h-1.5", // e.g., "h-1", "h-1.5", "h-2"
  barColorClass = "bg-primary", // Tailwind class for the bar's background (e.g., "bg-sky-500")
  shimmerColorClass = "bg-white/50", // Tailwind class for the shimmer highlight (e.g., "bg-sky-300/50")
  animationDuration = "1.5s", // Duration for width expansion
  shimmerAnimationDuration = "2s", // Duration for one shimmer cycle
  showShimmer = true, // Toggle shimmer effect
}) => {
  const barStyle = {
    animationName: 'expandWidth', // Refers to keyframes defined in tailwind.config.js
    animationDuration: animationDuration,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'forwards',
  };

  const shimmerElementStyle = {
    // If 'animate-slideAcross' in tailwind.config.js has a duration,
    // this will override it. Otherwise, it sets it.
    animationDuration: shimmerAnimationDuration,
  };

  return (
    <div
      className={`loading-bar-container ${height} w-0 absolute z-50 top-0 ${barColorClass} overflow-hidden`}
      style={barStyle}
      role="progressbar"
      aria-busy="true"
      title={message} // Shows the message on hover
    >
      {showShimmer && (
        <div
          className={`absolute top-0 left-0 h-full w-1/4 ${shimmerColorClass} animate-slideAcross`}
          // The 'animate-slideAcross' class applies the keyframes and default timing.
          // The skew is now part of the 'slideAcross' keyframes for consistency.
          // w-1/4 or w-1/3 determines the width of the shimmer streak.
          style={shimmerElementStyle}
        />
      )}
      {/* Message for screen readers */}
      <span className="sr-only">{message}</span>
    </div>
  );
};

export default TopLoadingBar;