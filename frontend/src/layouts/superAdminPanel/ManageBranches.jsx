// Using
import React, { useEffect, useState } from "react";
import {
  getAllBranches,
  createUser,
  updateBranches,
  updateUserPassword,
  createBranch,
} from "../../services/api";
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";
import LeftPannel from "../../components/LeftPannel";
import HeaderPannel from "../../components/HeaderPannel";
import * as XLSX from "xlsx";
import BranchModal from "./superComponents/BranchModal";

function ManageBranchesPage() {
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCount, setRowCount] = useState(0);
  // const [allUsers, setAllUsers] = useState([]);
  const [loadingBranch, setLoadingBranch] = useState(false);
  const [branchMesg, setbranchMesg] = useState("");
  const [branchErrMesg, setBranchErrMesg] = useState("");
  const [formType, setFormType] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [errMsg, seterrMsg] = useState("");

  useEffect(() => {
    fetchBranches();
  }, [paginationModel]);

  const fetchBranches = async () => {
    try {
      setLoading(true);

      const response = await getAllBranches({
        page: paginationModel.page + 1,
        limit: paginationModel.pageSize,
      });
      // console.log(response.data);

      // Destructure from the API shape
      const apiData = response.data || {};
      const userData = apiData.data || []; // <-- array of users
      const totalUsers = apiData.totalUsers || 0; // <-- total count

      const mappedData = userData.map((usr, index) => ({
        ...usr,
        id: paginationModel.page * paginationModel.pageSize + index + 1,
        created_at: usr.created_at?.slice(0, 10),
      }));

      setTableData(mappedData);
      setRowCount(totalUsers);
    } catch (error) {
      console.error("Error fetching Users:", error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { field: "id", headerName: "ID", width: 80 },
    { field: "created_at", headerName: "Created On", flex: 1 },
    { field: "branch_id", headerName: "Branch ID", flex: 1 },
    { field: "name", headerName: "Branch Name", width: 180 },
    { field: "email", headerName: "Email", width: 180 },
    { field: "phone", headerName: "Contact", flex: 1 },
    { field: "address", headerName: "Address", flex: 1 },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      renderCell: (params) => (
        <Switch
          checked={params.row.status}
          onChange={() =>
            toggleUsageStatus(params.row.branch_id, params.row.status)
          }
          color="primary"
        />
      ),
    },
    // {
    //   field: "actions",
    //   headerName: "Actions",
    //   flex: 1,
    //   sortable: false,
    //   renderCell: (params) => (
    //     <Button
    //       size="small"
    //       variant="contained"
    //       onClick={() => {
    //         setFormData({
    //           name: params.row.name, // backend field is name
    //           email: params.row.email,
    //           branch_id: params.row.branch_id,
    //         });
    //         setEditusrSrlno(params.row.user_id);
    //         setFormType("Edit User");
    //         setModalOpen(true);
    //       }}
    //     >
    //       Edit
    //     </Button>
    //   ),
    // },
  ];

  const emailWrong = "Email must be in format abcd@gmail.com";
  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

  const handleSave = async () => {
    const errors = []; // ✅ move inside

    try {
      setLoadingBranch(true);
      setbranchMesg("");
      setBranchErrMesg("");
      seterrMsg("");

      if (!emailRegex.test(formData.email)) {
        errors.push(emailWrong);
      }

      if (errors.length > 0) {
        seterrMsg(errors.join(" | "));
        return;
      }

      // 👉 Map frontend formData to backend fields
      const payload = {
        name: formData.username,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
      };

      const response = await createBranch(payload);

      if (response.status === 201 || response.status === 200) {
        setbranchMesg(response.data.message || "Breanch created successfully");
        closeBranchModal();
        fetchBranches();
      } else {
        setBranchErrMesg(response.data.message || "Failed to create Breanch");
        seterrMsg(response.data.message || "Failed to create Breanch");
      }
    } catch (error) {
      setBranchErrMesg(error.response?.data?.message || "Something went wrong");
      console.error("Failed to add Breanch:", error.response || error);
    } finally {
      setLoadingBranch(false);
      setTimeout(() => {
        setbranchMesg("");
        setBranchErrMesg("");
        seterrMsg("");
      }, 20000);
    }
  };

  // const handleEdit = async () => {
  //   const errors = []; // ✅ move inside

  //   try {
  //     setLoadingBranch(true);
  //     setbranchMesg("");
  //     setBranchErrMesg("");
  //     seterrMsg("");

  //     // Only validate password for edit
  //     if (!passwordRegex.test(formData.password)) {
  //       errors.push(passwordWrong);
  //     }

  //     if (errors.length > 0) {
  //       seterrMsg(errors.join(" | "));
  //       return;
  //     }

  //     const response = await updateUserPassword(
  //       editusrSrlno,
  //       formData.password
  //     );

  //     if (response.status === 200) {
  //       setbranchMesg(response.data.message || "Password updated successfully");
  //       closeBranchModal();
  //       fetchBranches();
  //     } else {
  //       console.error("Failed to update password:", response.data.message);
  //       setBranchErrMesg(response.data.message);
  //     }
  //   } catch (error) {
  //     setBranchErrMesg(error.response?.data?.message || "Something went wrong");
  //     console.error("Error updating password:", error);
  //   } finally {
  //     setLoadingBranch(false);
  //     setTimeout(() => {
  //       setbranchMesg("");
  //       seterrMsg("");
  //       setBranchErrMesg("");
  //     }, 20000);
  //   }
  // };

  const toggleUsageStatus = async (id, currentStatus) => {
    try {
      const newStatus = !currentStatus;
      const response = await updateBranches(id, { status: newStatus });

      if (response.status === 200) {
        setbranchMesg(response.data.message || "Status updated");
        fetchBranches();
      } else {
        console.error("Failed to update status:", response.data.message);
        setBranchErrMesg(response.data.message);
      }
    } catch (error) {
      console.error("Error updating status:", error);
      setBranchErrMesg(error.response?.data?.message || "Something went wrong");
    } finally {
      setTimeout(() => {
        setbranchMesg("");
        setBranchErrMesg("");
      }, 20000);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const closeBranchModal = () => {
    setModalOpen(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
    setFormType("");
    seterrMsg("");
    setbranchMesg("");
    setBranchErrMesg("");
  };

  const onDownloadxl = () => {
    if (tableData.length === 0) {
      alert("No Users data available to download.");
      return;
    }
    // onDownloadCurrentList("UsersList", tableData);
    const exportData = tableData.map(
      ({
        id,
        user_id,
        password,
        created_at,
        updatedAt,
        is_active,
        store_id,
        last_login,
        ...rest
      }) => rest
    ); // remove 'id' if not needed
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "UsersList");
    XLSX.writeFile(workbook, "UsersList.xlsx");
  };

  return (
    <Box
      sx={{
        width: "99vw",
        height: "94vh",
        backgroundColor: "white",
        // #f4f4f5
        display: "flex",
      }}
    >
      {/* left pannel */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "start",
          width: "18vw",
          mt: 1.5,
          ml: 1,
        }}
      >
        <LeftPannel HeaderTitle="Point of Sale" />
      </Box>

      <Box sx={{ minWidth: "calc( 99vw - 18vw)", ml: 1.5 }}>
        <HeaderPannel
          HeaderTitle="Manage Branches"
          tableData={tableData}
          onDownloadCurrentList={onDownloadxl}
        />
        {/* Body starts here */}
        <Box sx={{ width: "99%", mb: 4 }}>
          <Box
            sx={{
              borderRadius: "10px",
              boxShadow:
                "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
              height: "100%",
              p: 2,
              mb: 1,
              background: "#fff",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            {/* <IconButton onClick={() => fetchCitiesData()} ><RefreshIcon /></IconButton> */}
            <Box
              sx={{
                display: "flex",
                // justifyContent: "right",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Button
                variant="outlined"
                color="primary"
                size="small"
                sx={{ mr: 1, fontWeight: "bold" }}
                onClick={() => {
                  setModalOpen(true);
                  setFormType("Add Branch");
                }}
              // disabled={!user.trim()}
              // disabled
              >
                Add Branch
              </Button>
              {branchMesg && (
                <Typography sx={{ color: "green", fontSize: "0.9rem" }}>
                  {branchMesg}
                </Typography>
              )}
              {branchErrMesg && (
                <Typography sx={{ color: "red", fontSize: "0.9rem" }}>
                  {branchErrMesg}
                </Typography>
              )}
            </Box>
          </Box>

          <BranchModal
            open={modalOpen}
            onClose={closeBranchModal}
            formData={formData}
            onSave={handleSave}
            loading={loadingBranch}
            formType={formType}
            // onEdit={handleEdit}
            handleChange={handleChange}
            errMsg={errMsg}
          />

          <Paper sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: "#0d3679" }}>
                  {columns.map((col) => (
                    <TableCell
                      key={col.field}
                      sx={{ fontWeight: "bold", color: "white" }}
                    >
                      {col.headerName}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={columns.length} align="center">
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : tableData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={columns.length} align="center">
                      No data available
                    </TableCell>
                  </TableRow>
                ) : (
                  tableData.map((row, index) => (
                    <TableRow
                      key={row.id}
                      sx={{
                        backgroundColor:
                          index % 2 === 1 ? "#b3e5ff" : "inherit",
                        "&:hover": {
                          backgroundColor: "#87ceeb !important", // sky blue shade
                          cursor: "pointer",
                        },
                      }}
                    >
                      {columns.map((col) => (
                        <TableCell key={col.field}>
                          {col.renderCell
                            ? col.renderCell({ row })
                            : row[col.field]}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            <TablePagination
              component="div"
              count={rowCount}
              page={paginationModel.page}
              onPageChange={(_, newPage) =>
                setPaginationModel((prev) => ({ ...prev, page: newPage }))
              }
              rowsPerPage={paginationModel.pageSize}
              onRowsPerPageChange={(e) =>
                setPaginationModel({
                  page: 0,
                  pageSize: parseInt(e.target.value, 10),
                })
              }
              rowsPerPageOptions={[10, 25, 50, 100]}
            />
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}

export default ManageBranchesPage;
