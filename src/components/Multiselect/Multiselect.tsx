import React, { useState } from "react";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";

import useObjectTranslation from "../../components/Translation/useObjectTranslation";
import "./Multiselect.scss";

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

interface props {
  options: any;
  selectPlaceHolder: string;
  onChange: any;
  error: any;
  values: any;
}
export default function Multiselect({
  options,
  selectPlaceHolder,
  onChange,
  error,
  values,
}: props) {
  const [selectedOptions, setSelectedOptions] = useState({});
  const { translateObject } = useObjectTranslation();

  const handleChange = (event: any, value: any, index: any) => {
    setSelectedOptions(value);
    onChange(value);
  };

  return (
    <>
      <Autocomplete
        multiple
        forcePopupIcon
        value={values ? values : []}
        disableCloseOnSelect
        sx={{ width: "52%" }}
        id="checkboxes-tags-demo"
        ListboxProps={{ style: { maxHeight: "10rem" } }}
        options={options}
        getOptionLabel={(option: any) => translateObject(option.name)}
        isOptionEqualToValue={(option, values) =>
          option.name.en === values.name.en
        }
        renderOption={(props, option, { selected }) => (
          <li {...props}>
            <Checkbox
              icon={icon}
              checkedIcon={checkedIcon}
              style={{ marginRight: 8 }}
              checked={selected}
            />
            {translateObject(option.name)}
          </li>
        )}
        onChange={handleChange}
        renderInput={(params) => (
          <TextField
            required
            label="Required"
            {...params}
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <InputAdornment position="end">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            placeholder={selectPlaceHolder}
            {...(!error && { error: true })}
            InputLabelProps={{
              shrink: true,
            }}
          />
        )}
      />
    </>
  );
}
