import classnames from "classnames";

// times represents number of boxes to display on screen
const SkeletonLoader = ({ times }) => {
  // more concise than a for loop. Array has length of "times". the underscore is meant to disregard the first argument
  const boxes = Array(times)
    .fill(0)
    .map((_, i) => {
      return <div key={i} />;
    });

  return boxes;
};

export default SkeletonLoader;
