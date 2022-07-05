import { useEffect, useState, forwardRef } from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Button from "@mui/material/Button";
import CloseIcon from "@mui/icons-material/Close";
import Grid from "@mui/material/Grid";
import "./CreateConfigModal.scss";
import { Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import Field from "./formFields";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import useObjectTranslation from "../Translation/useObjectTranslation";
import Divider from "@mui/material/Divider";
import "./CreateConfigModal.scss";
import DescriptionIcon from "@mui/icons-material/Description";
import Stack from "@mui/material/Stack";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "60%",
  height: "75%",
  bgcolor: "background.paper",
  boxShadow: 0,
  py: 2,
  px: 2,
};
interface props {
  modalOpen: boolean;
  handleClose: any;
  configPage: string;
  handleSave: any;
  formFieldsSchema: any;
  canEdit: any;
}

export default function CreateConfigModal({
  modalOpen,
  handleClose,
  configPage,
  handleSave,
  formFieldsSchema,
  canEdit,
}: props) {
  const { t: langTranslate, i18n } = useTranslation();
  const [fields, setFields] = useState([{}]);
  const [rerender, setRerender] = useState<boolean>(true);
  const [errors, setErrors] = useState<any>([]);
  const [temp, setTemp] = useState<any>([]);
  const [open, setOpen] = useState(false);
  const labels: any = [];
  const { translateObject } = useObjectTranslation();

  useEffect(() => {
    // setFields(formFieldsSchema);
  }, [rerender]);

  const handleAlertClose = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  const handleSubmit = () => {
    if (validate()) {
      save();
    } else {
      setErrors(temp);
      setOpen(true);
      setTemp([]);
    }
  };

  const getLabels = () => {
    errors.map((element: any) => {
      labels.push(<li key={element}>{translateObject(element)}</li>);
    });
    return labels;
  };

  const validate = () => {
    formFieldsSchema.map((e: any) => {
      if (e.validation.required && e.value.length === 0) {
        e.valid = false;
        let label = e.id;
        temp.push(label);
        setTemp(temp);
      } else if (e.validation.required && e.id === "dzFeatures") {
        Object.keys(e.value).forEach((key) => {
          Object.values(e.value).map((element: any) => {
            if (element.length === 0) {
              delete e.value[key];
            }
          });
          if (Object.keys(e.value).length === 0) {
            e.valid = false;
            let label = e.id;
            temp.push(label);
            setTemp(temp);
          } else {
            e.valid = true;
          }
        });
      } else {
        e.valid = true;
      }
    });

    return Object.values(temp).every((x) => x == "");
  };

  const onFieldChange = (event: any, field: any, index: any) => {
    const updatedField = { ...field };
    if (event.target) {
      updatedField.value = event.target.value;
    } else {
      updatedField.value = event;
    }
    formFieldsSchema.splice(index, 1, updatedField);
    setRerender(!rerender);
  };

  const save = () => {
    handleSave(formFieldsSchema);
    setRerender(!rerender);
  };

  const closePopup = () => {
    handleClose(fields);
    setRerender(!rerender);
  };

  return (
    <div className="modal-container">
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={modalOpen}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={modalOpen}>
          <Box sx={style} component="form">
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                pl: 3,
              }}
            >
              <Typography
                variant="h5"
                component="div"
                sx={{ lineHeight: "30px" }}
              >
                {configPage === "group" && !canEdit
                  ? langTranslate("create_group_configuration")
                  : configPage === "group" && canEdit
                  ? langTranslate("edit_group_configuration")
                  : configPage === "family" && !canEdit
                  ? langTranslate("create_family_configuration")
                  : langTranslate("edit_family_configuration")}
              </Typography>
              <Button variant="contained" onClick={closePopup}>
                <CloseIcon />
              </Button>
            </Box>
            <Divider sx={{ pt: 2 }} />
            <Box className="create-config-form-container" sx={{ px: 4, py: 3 }}>
              <Grid container spacing={2}>
                {formFieldsSchema.map((field: any, index: any) => {
                  return (
                    <Field
                      key={index + field.id}
                      fieldConfig={field}
                      changed={(event: any) =>{
                        onFieldChange(event, field, index)
                      }
                      }
                      canEdit={canEdit}
                    />
                  );
                })}
              </Grid>
            </Box>
            {/* <Divider sx={{ mb: 2 }} /> */}
            <div className="footer-button">
              <Stack direction="row-reverse" spacing={2}>
                <Button
                  variant="contained"
                  onClick={() => handleSubmit()}
                  sx={{ px: 3 }}
                  endIcon={<DescriptionIcon />}
                >
                  {langTranslate("save")}
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={closePopup}
                >
                  Cancel
                </Button>
              </Stack>
            </div>
          </Box>
        </Fade>
      </Modal>
      <div>
        <Snackbar
          anchorOrigin={{
            horizontal: "right",
            vertical: "top",
          }}
          open={open}
          autoHideDuration={3000}
        >
          <Alert severity="warning" onClose={handleAlertClose}>
            <Typography variant="subtitle2">
              <AlertTitle>{langTranslate("warning")}</AlertTitle>
              <ul>
                {getLabels().map((label: any) => {
                  return <li key={label}>{label}</li>;
                })}
              </ul>
            </Typography>
          </Alert>
        </Snackbar>
      </div>
    </div>
  );
}
