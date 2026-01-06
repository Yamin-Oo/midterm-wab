import {
  Container,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableFooter,
  Paper,
  Typography,
  IconButton,
  Box
} from "@mui/material";
import { CiShoppingCart } from "react-icons/ci";
import { MdClear } from "react-icons/md";
import { BsFillTrashFill } from "react-icons/bs";

function QuotationTable({ data, deleteByIndex, clearAll }) {
  // Guard condition
  if (!data || data.length === 0) {
    return (
      <Container>
        <Typography variant="h4" gutterBottom>
          Quotation
        </Typography>
        <Typography variant="body1" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <CiShoppingCart /> No items
        </Typography>
      </Container>
    );
  }

  // Calculate totals
  const totalAmount = data.reduce((acc, v) => acc + (v.qty * v.ppu), 0);
  const totalDiscount = data.reduce((acc, v) => acc + (v.discount || 0), 0);
  const finalTotal = totalAmount - totalDiscount;

  const handleDelete = (index) => {
    deleteByIndex(index);
  };

  return (
    <Container>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">Quotation</Typography>
        <Button
          variant="outlined"
          startIcon={<MdClear />}
          onClick={clearAll}
          color="error"
        >
          Clear
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell align="center">Action</TableCell>
              <TableCell align="center">Qty</TableCell>
              <TableCell align="center">Item</TableCell>
              <TableCell align="center">Price/Unit</TableCell>
              <TableCell align="center">Discount</TableCell>
              <TableCell align="center">Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((v, i) => {
              const amount = v.qty * v.ppu;
              const discount = v.discount || 0;
              const itemTotal = amount - discount;

              return (
                <TableRow key={i} hover>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(i)}
                      color="error"
                    >
                      <BsFillTrashFill />
                    </IconButton>
                  </TableCell>
                  <TableCell align="center">{v.qty}</TableCell>
                  <TableCell>{v.item}</TableCell>
                  <TableCell align="center">{v.ppu.toFixed(2)}</TableCell>
                  <TableCell align="center">{discount.toFixed(2)}</TableCell>
                  <TableCell align="right">{itemTotal.toFixed(2)}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4} align="right">
                <Typography variant="subtitle1" fontWeight="bold">
                  Total Amount:
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Typography variant="subtitle1" fontWeight="bold">
                  {totalDiscount.toFixed(2)}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="subtitle1" fontWeight="bold">
                  {totalAmount.toFixed(2)}
                </Typography>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={5} align="right">
                <Typography variant="subtitle1" fontWeight="bold">
                  Total Discount:
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="subtitle1" fontWeight="bold" color="error">
                  -{totalDiscount.toFixed(2)}
                </Typography>
              </TableCell>
            </TableRow>
            <TableRow sx={{ backgroundColor: "#e8f5e9" }}>
              <TableCell colSpan={5} align="right">
                <Typography variant="h6" fontWeight="bold">
                  Final Total:
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="h6" fontWeight="bold">
                  {finalTotal.toFixed(2)}
                </Typography>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </Container>
  );
}

export default QuotationTable;