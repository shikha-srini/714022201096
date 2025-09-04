import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Paper, Typography, Alert } from "@mui/material";
import { findByShortcode, isExpired } from "../utils/storage";
import { Log } from "../utils/logger";

export default function Redirect() {
  const { shortcode } = useParams<{ shortcode: string }>();
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!shortcode) return;
    const link = findByShortcode(shortcode);
    if (!link) {
      setError("Invalid shortcode");
      Log("frontend", "error", "route", `Shortcode ${shortcode} not found or expired`);
      return;
    }
    if (isExpired(link.expiry)) {
      setError("Link expired");
      Log("frontend", "error", "route", `Shortcode ${shortcode} not found or expired`);
      return;
    }
    Log("frontend", "info", "route", `Redirected /${shortcode} → ${link.longUrl}`);
    window.location.replace(link.longUrl);
  }, [shortcode]);

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Redirecting
        </Typography>
        {error ? (
          <Alert severity="error">{error}</Alert>
        ) : (
          <Typography variant="body2">Please wait...</Typography>
        )}
      </Paper>
    </Container>
  );
}


