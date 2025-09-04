import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AppBar, Box, Container, CssBaseline, Toolbar, Typography, Button } from "@mui/material";
import Shortener from "./pages/Shortener";
import Stats from "./pages/Stats";
import Redirect from "./pages/Redirect";

export default function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            URL Shortener
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/stats">
            Statistics
          </Button>
        </Toolbar>
      </AppBar>
      <Box sx={{ py: 2 }}>
        <Container>
          <Routes>
            <Route path="/" element={<Shortener />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/:shortcode" element={<Redirect />} />
          </Routes>
        </Container>
      </Box>
    </BrowserRouter>
  );
}


