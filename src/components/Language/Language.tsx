import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useTranslation } from "react-i18next";
import "./Language.scss";

export default function Language() {
  const [lang, setLang] = useState("en");
  const { t: langTranslate, i18n } = useTranslation();
  const handleChange = (event: SelectChangeEvent) => {
    setLang(event.target.value);
    i18n.changeLanguage(event.target.value);
  };

  return (
    <FormControl variant="standard" sx={{ m: 1, minWidth: 90 }}>
      <Select
        value={lang}
        onChange={handleChange}
        displayEmpty
        inputProps={{ "aria-label": "Without label" }}
        className="select-language"
        sx={{ color: "#d6f0f9", borderBottom: 0 }}
      >
        <MenuItem value="en">English</MenuItem>
        <MenuItem value="de">Deutsch</MenuItem>
      </Select>
    </FormControl>
  );
}
