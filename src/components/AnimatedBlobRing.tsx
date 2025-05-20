import Lottie from 'lottie-react';
import animationData from '../assets/animations/Animation - 1747663396319.json';

const AnimatedBlobRing = () => {
  return (
    <Lottie
      animationData={animationData}
      loop={true}
      autoplay={true}
      height={400}
      width={400}
      rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
    />
  );
};

export default AnimatedBlobRing;
