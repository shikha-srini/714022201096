import { useMemo } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, Link as MuiLink } from "@mui/material";
import { ShortLink, readAllLinks, isExpired } from "../utils/storage";
import { Link } from "react-router-dom";

export default function UrlTable() {
  const links: ShortLink[] = useMemo(() => readAllLinks(), []);

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Original URL</TableCell>
            <TableCell>Shortened URL</TableCell>
            <TableCell>Expiry</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {links.map((l) => {
            const expired = isExpired(l.expiry);
            const shortHref = `${window.location.origin}/${l.shortcode}`;
            return (
              <TableRow key={l.shortcode}>
                <TableCell>
                  <MuiLink href={l.longUrl} target="_blank" rel="noreferrer">
                    {l.longUrl}
                  </MuiLink>
                </TableCell>
                <TableCell>
                  <MuiLink component={Link} to={`/${l.shortcode}`}>
                    {shortHref}
                  </MuiLink>
                </TableCell>
                <TableCell>{new Date(l.expiry).toLocaleString()}</TableCell>
                <TableCell>
                  <Chip label={expired ? "Expired" : "Active"} color={expired ? "default" : "success"} size="small" />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}


