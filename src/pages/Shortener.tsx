import { useState } from "react";
import { Container, Paper, Typography, Box } from "@mui/material";
import UrlForm from "../components/UrlForm";
import { ShortLink } from "../utils/storage";

export default function Shortener() {
  const [created, setCreated] = useState<ShortLink[]>([]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          URL Shortener
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Enter up to 5 URLs. Validity defaults to 30 minutes if not provided.
        </Typography>
        <UrlForm onCreated={setCreated} />

        {created.length > 0 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">Created Links</Typography>
            {created.map((l) => (
              <Box key={l.shortcode} sx={{ mt: 1 }}>
                <Typography variant="body2">
                  {l.longUrl} → {`${window.location.origin}/${l.shortcode}`} (expires {new Date(l.expiry).toLocaleString()})
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Paper>
    </Container>
  );
}


