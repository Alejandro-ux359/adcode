import { Star as StarIcon, StarBorder as StarBorderIcon, StarHalf as StarHalfIcon } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";
import { brandPalette } from "../../theme/palette";

interface StarRatingProps {
  rating: number;
  reviews?: number;
}

const StarRating = ({ rating, reviews }: StarRatingProps) => {
  const clamped = Math.min(5, Math.max(0, rating));
  const stars = Array.from({ length: 5 }, (_, i) => {
    const starIndex = i + 1;
    if (clamped >= starIndex) return <StarIcon key={i} fontSize="small" sx={{ color: brandPalette.starFilled }} />;
    if (clamped >= starIndex - 0.5) return <StarHalfIcon key={i} fontSize="small" sx={{ color: brandPalette.starFilled }} />;
    return <StarBorderIcon key={i} fontSize="small" sx={{ color: brandPalette.textMuted }} />;
  });

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
      {stars}
      {reviews && (
        <Typography variant="body2" component="span" sx={{ color: brandPalette.textMuted, fontSize: "0.8rem", ml: 0.5 }}>
          ({reviews})
        </Typography>
      )}
    </Box>
  );
};

export default StarRating;
