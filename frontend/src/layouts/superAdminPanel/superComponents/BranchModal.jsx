import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  Typography,
} from "@mui/material";

function BranchModal({
  open,
  onClose,
  formData,
  onSave,
  loading,
  formType,
  onEdit,
  handleChange,
  errMsg,
}) {
  const isEdit = formType === "Edit User";

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle sx={{ backgroundColor: "#0d3679", color: "white" }}>
        {isEdit ? "Edit User" : "Add User"}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Name"
              value={formData.name || ""}
              onChange={(e) => handleChange("name", e.target.value)}
              fullWidth
              required
              disabled={isEdit} // 🔒 cannot change on edit
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Email"
              value={formData.email || ""}
              onChange={(e) => handleChange("email", e.target.value)}
              fullWidth
              type="email"
              required
              disabled={isEdit} // 🔒 cannot change on edit
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Phone No"
              value={formData.phone}
              onChange={(e) =>
                handleChange("phone",
                  e.target.value.replace(/[^0-9]/g, "").slice(0, 10)
                )
              }
              fullWidth
              required
              inputProps={{ maxLength: 10 }}
              disabled={isEdit}
            />
          </Grid>

          {/* Branch dropdown */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Address"
              value={formData.address || ""}
              onChange={(e) => handleChange("address", e.target.value)}
              fullWidth
              required
              disabled={isEdit} // 🔒 cannot change on edit
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px dashed grey"
        }}
      >
        <Button
          color="error"
          variant="outlined"
          onClick={onClose}
          disabled={loading}
        >
          Cancel
        </Button>
        {errMsg && (
          <Typography sx={{ color: "red", fontSize: "0.9rem" }}>
            {errMsg}
          </Typography>
        )}
        <Button
          variant="contained"
          onClick={isEdit ? onEdit : onSave}
          disabled={
            loading ||
            (!isEdit &&
              (formData.name === "" ||
                formData.email === "" ||
                !formData.phone ||
                !formData.address))
          }
        >
          {loading ? "Saving..." : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
export default BranchModal;
