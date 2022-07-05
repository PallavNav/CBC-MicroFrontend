import InputLabel from "@mui/material/InputLabel";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { useTranslation } from "react-i18next";
import Multiselect from "../Multiselect/Multiselect";
import FamilyCriteria from "../FamilyCriteria/FamilyCriteria";
import Typography from "@mui/material/Typography";
const ConfigField = (props: any) => {
  const fieldConfig = props.fieldConfig;
  let element = null;
  let classes = ["field"];
  const { t: langTranslate, i18n } = useTranslation();

  switch (fieldConfig.type) {
    case "input":
      element = (
        <Grid item xs={6} sx={{ pb: 2 }}>
          <InputLabel htmlFor={fieldConfig.id} sx={{ pb: 1 }}>
            <Typography variant="subtitle1" gutterBottom component="div">
              {langTranslate(fieldConfig.config.label)}
            </Typography>
          </InputLabel>
          <TextField
            type={fieldConfig.config.type}
            name={fieldConfig.name}
            id={fieldConfig.id}
            value={fieldConfig.value}
            label={fieldConfig.validation.required ? "Required" : ""}
            placeholder={langTranslate(fieldConfig.config.placeholder)}
            required={fieldConfig.validation.required}
            onChange={props.changed}
            InputLabelProps={{
              shrink: true,
            }}
            {...(!fieldConfig.valid && { error: true })}
          />
        </Grid>
      );
      break;
    case "multiSelect":
      element = (
        <Grid item xs={6}>
          <InputLabel htmlFor={fieldConfig.id} className="form-label">
            <Typography variant="subtitle1" gutterBottom component="div">
              {langTranslate(fieldConfig.config.label)}
            </Typography>
          </InputLabel>
          <Multiselect
            options={fieldConfig.options}
            selectPlaceHolder={langTranslate(fieldConfig.config.placeholder)}
            onChange={props.changed}
            error={fieldConfig.valid}
            values={fieldConfig.value}
          ></Multiselect>
        </Grid>
      );
      break;
    case "dzFeatures":
      element = (
        <Grid item xs={6}>
          <InputLabel htmlFor={fieldConfig.id} className="form-label">
            <Typography variant="subtitle1" gutterBottom component="div">
              {langTranslate(fieldConfig.config.labelMain)}
            </Typography>
          </InputLabel>
          <FamilyCriteria
            onChangeToParent={props.changed}
            error={fieldConfig.valid}
            firstPlaceHolder={langTranslate(fieldConfig.config.labelMain)}
            secondPlaceHolder={langTranslate(fieldConfig.config.labelSelected)}
            selectedValue={fieldConfig.value}
            canEdit={props.canEdit}
            AccessParentChange={fieldConfig.AccessParentChange}
          />
        </Grid>
      );
      break;
  }

  return <div className="single-field">{element}</div>;
};

export default ConfigField;
