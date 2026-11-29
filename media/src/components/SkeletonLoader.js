import classnames from "classnames";

// times represents number of boxes to display on screen
const SkeletonLoader = ({ times, className }) => {
  const outerClassNames = classnames(
    "relative",
    "overflow-hidden",
    "bg-gray-200",
    "rounded",
    "mb-2.5",
    className,
  ); // className prop enables customization of height and width of boxes

  const innerClassNames = classnames(
    "animate-shimmer",
    "absolute",
    "inset-0",
    "bg-gradient-to-r",
    "from-gray-200",
    "via-white",
    "to-gray-200",
  );

  // more concise than a for loop. Array has length of "times". the underscore is meant to disregard the first argument
  const boxes = Array(times)
    .fill(0)
    .map((_, i) => {
      return (
        <div key={i} className={outerClassNames}>
          <div className={innerClassNames} />
        </div>
      );
    });

  return boxes;
};

export default SkeletonLoader;
