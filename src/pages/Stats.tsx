import { useEffect } from "react";
import { Container, Paper, Typography } from "@mui/material";
import UrlTable from "../components/UrlTable";
import { Log } from "../utils/logger";

export default function Stats() {
  useEffect(() => {
    Log("frontend", "info", "route", "Navigated to statistics page");
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Statistics
        </Typography>
        <UrlTable />
      </Paper>
    </Container>
  );
}


