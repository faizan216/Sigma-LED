import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function StarRating({ rating = 0, size = 14 }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<FaStar key={i} size={size} className="text-yellow-400" />);
    else if (rating >= i - 0.5) stars.push(<FaStarHalfAlt key={i} size={size} className="text-yellow-400" />);
    else stars.push(<FaRegStar key={i} size={size} className="text-yellow-400" />);
  }
  return <div className="flex gap-0.5">{stars}</div>;
}