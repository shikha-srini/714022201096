import { useState } from "react";
import { Box, Button, Grid, TextField, Typography, Alert } from "@mui/material";
import { generateUniqueShortcode, shortcodeExists, upsertLink, ShortLink } from "../utils/storage";
import { Log } from "../utils/logger";

type UrlInput = {
  longUrl: string;
  validityMinutes: string; // input as string
  shortcode: string;
};

type Props = {
  onCreated: (links: ShortLink[]) => void;
};

const DEFAULT_ROWS = 1;

function isValidUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return Boolean(u.protocol === "http:" || u.protocol === "https:");
  } catch {
    return false;
  }
}

function isAlphanumeric(input: string): boolean {
  return /^[a-zA-Z0-9]*$/.test(input);
}

export default function UrlForm({ onCreated }: Props) {
  const [rows, setRows] = useState<UrlInput[]>(Array.from({ length: DEFAULT_ROWS }, () => ({ longUrl: "", validityMinutes: "", shortcode: "" })));
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const canAddMore = rows.length < 5;

  const handleChange = (index: number, field: keyof UrlInput, value: string) => {
    setRows(prev => prev.map((r, i) => (i === index ? { ...r, [field]: value } : r)));
  };

  const addRow = () => {
    if (!canAddMore) return;
    setRows(prev => [...prev, { longUrl: "", validityMinutes: "", shortcode: "" }]);
  };

  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();

    const created: ShortLink[] = [];

    for (const row of rows) {
      const { longUrl, validityMinutes, shortcode } = row;

      if (!longUrl || !isValidUrl(longUrl)) {
        setError("Please enter a valid URL.");
        await Log("frontend", "error", "component", "Invalid URL format or duplicate shortcode");
        return;
      }

      const minutes = validityMinutes ? Number(validityMinutes) : 30;
      if (!Number.isInteger(minutes) || minutes <= 0) {
        setError("Validity must be a positive integer (minutes).");
        await Log("frontend", "error", "component", "Invalid validity input");
        return;
      }

      let code = shortcode.trim();
      if (code) {
        if (!isAlphanumeric(code) || code.length > 24) {
          setError("Shortcode must be alphanumeric and at most 24 chars.");
          await Log("frontend", "error", "component", "Shortcode validation failed");
          return;
        }
        if (shortcodeExists(code)) {
          setError("Shortcode already exists.");
          await Log("frontend", "error", "component", "Invalid URL format or duplicate shortcode");
          return;
        }
      } else {
        code = generateUniqueShortcode();
      }

      const now = Date.now();
      const expiry = now + minutes * 60 * 1000;
      const link: ShortLink = {
        shortcode: code,
        longUrl,
        expiry,
        createdAt: now,
      };
      upsertLink(link);
      created.push(link);
      await Log("frontend", "info", "component", `Short URL created: ${code}`);
    }

    if (created.length > 0) {
      setSuccess(`${created.length} link(s) created successfully.`);
      onCreated(created);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      <Typography variant="h6" gutterBottom>
        Create up to 5 short URLs
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      {rows.map((row, idx) => (
        <Grid container spacing={2} key={idx} sx={{ mb: 1 }}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Original Long URL"
              value={row.longUrl}
              onChange={e => handleChange(idx, "longUrl", e.target.value)}
              placeholder="https://example.com"
              required
            />
          </Grid>
          <Grid item xs={6} md={2}>
            <TextField
              fullWidth
              label="Validity (minutes)"
              value={row.validityMinutes}
              onChange={e => handleChange(idx, "validityMinutes", e.target.value)}
              placeholder="30"
              inputMode="numeric"
            />
          </Grid>
          <Grid item xs={6} md={4}>
            <TextField
              fullWidth
              label="Custom Shortcode (optional)"
              value={row.shortcode}
              onChange={e => handleChange(idx, "shortcode", e.target.value)}
              placeholder="abc123"
            />
          </Grid>
        </Grid>
      ))}

      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <Button variant="outlined" onClick={addRow} disabled={!canAddMore}>
          Add another URL
        </Button>
        <Button variant="contained" type="submit">
          Shorten
        </Button>
      </Box>
    </Box>
  );
}


