import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import { getTime } from "../utils/Utils";

export default function BasicTable({ title, rownames, rows }) {
  function createTime(time) {
    const timeObj = getTime(time);
    return (
      "" +
      timeObj.minutes.toString().padStart(2, "0") +
      ":" +
      timeObj.seconds.toString().padStart(2, "0") +
      ":" +
      timeObj.milliseconds.toString().padEnd(3, "0")
    );
  }
  return (
    <Box sx={{ width: "100%" }}>
      <Paper sx={{ width: "100%", mb: 2 }}>
        <Typography
          sx={{ flex: "1 1 100%" }}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          {title}
        </Typography>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow key="header-row">
                <TableCell key="place-header">Place</TableCell>
                {rownames.map((rowtitle, index) => (
                  <TableCell key={index}>{rowtitle}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row" key="header">
                    {index + 1}
                  </TableCell>
                  <TableCell key="username">{row.username}</TableCell>
                  <TableCell key="time">{createTime(row.time)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
