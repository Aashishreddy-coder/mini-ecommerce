import {
  AppBar,
  Toolbar,
  Typography,
  TextField,
  IconButton,
  Badge,
  Box,
} from "@mui/material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useProductStore } from "../stores/ProductStore";
import { useCartStore } from "../stores/cartStore";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HomeIcon from "@mui/icons-material/Home";
import LogoutIcon from "@mui/icons-material/Logout";
import { useEffect } from "react";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const isProductPage = location.pathname === "/";
  const searchQuery = useProductStore((s) => s.searchQuery);
  const setSearchQuery = useProductStore((s) => s.setSearchQuery);
  const cart = useCartStore((state) => state.cart);
  const fetchCart = useCartStore((state) => state.fetchCart);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AppBar position="sticky" sx={{ mb: 3 }}>
      <Toolbar sx={{ justifyContent: "space-between", gap: 2 }}>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            textDecoration: "none",
            color: "inherit",
            fontWeight: "bold",
          }}
        >
          Mini E-Commerce
        </Typography>

        {isProductPage && (
          <TextField
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="small"
            sx={{
              flexGrow: 1,
              maxWidth: 400,
              backgroundColor: "white",
            }}
          />
        )}

        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          <IconButton
            color="inherit"
            component={Link}
            to="/"
            sx={{ display: { xs: "none", sm: "flex" } }}
          >
            <HomeIcon />
          </IconButton>
          <IconButton
            color="inherit"
            component={Link}
            to="/cart"
            sx={{ position: "relative" }}
          >
            <Badge badgeContent={cartItemCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
          <IconButton color="inherit" onClick={handleLogout}>
            <LogoutIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
