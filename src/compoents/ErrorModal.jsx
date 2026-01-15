import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Alert from "@mui/material/Alert";
import "../myCss.css"
import "../myCss2.css"
const ErrorModal = ({ open, onClose, error }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          width: 400,
          p: 3,
          borderRadius: "16px",
          boxShadow: 24,
        }}
      >
        <Alert severity="error">
          {error}
        </Alert>
      </Box>
    </Modal>
  );
};
export default ErrorModal;
