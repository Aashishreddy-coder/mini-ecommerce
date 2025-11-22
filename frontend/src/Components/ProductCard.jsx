import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { useCartStore } from "../stores/cartStore";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 4,
        },
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={product.image}
        alt={product.name || product.title}
        sx={{
          objectFit: "contain",
          backgroundColor: "#f5f5f5",
          p: 1,
        }}
      />
      <CardContent
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
      >
        <Typography variant="h6" component="h2" gutterBottom noWrap>
          {product.name || product.title}
        </Typography>
        <Typography
          variant="h5"
          color="primary"
          sx={{ fontWeight: "bold", mb: 2 }}
        >
          ₹{product.price}
        </Typography>
        <Box sx={{ mt: "auto" }}>
          <Button
            variant="contained"
            fullWidth
            startIcon={<ShoppingCartIcon />}
            onClick={() => addToCart(product._id)}
            sx={{ mt: "auto" }}
          >
            Add to Cart
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
