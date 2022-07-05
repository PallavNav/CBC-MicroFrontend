import { useEffect, useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Autocomplete from "@mui/material/Autocomplete";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import "./FamilyCriteria.scss";

interface props {
  onChangeToParent: any;
  error: any;
  firstPlaceHolder: any;
  secondPlaceHolder: any;
  selectedValue: any;
  canEdit: any;
  AccessParentChange: any;
}

export default function FamilyCriteria({
  onChangeToParent,
  error,
  firstPlaceHolder,
  secondPlaceHolder,
  selectedValue,
  canEdit,
  AccessParentChange
}: props) {
  const [selectedAttributes, setSelectedAttributes] = useState<any>({});
  const [currentSelectedLocation, setCurrentSelectedLocation] = useState("");
  const [currentSelectedDZ, setCurrentSelectedDZ] = useState<any>([]);
  const data = [
    { id: "Vehicle", name: "Vehicle" },
    { id: "MainModule", name: "Main Module" },
    { id: "Module", name: "Module" },
    { id: "SubModule", name: "Sub Module" },
    { id: "KGU_EN", name: "KGU_EN" },
  ];

  const dzFeatures = useSelector(
    (state: any) => state.familyConfiguration.dzFeatures
  );


  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
    textAlign: "center",
    minWidth: "14em",
    margin: "1em",
  }));

  useEffect(() => {
    if (canEdit) {
      setCurrentSelectedLocation(selectedValue[0].location);
      selectedValue.map((sv: any) => {
        selectedAttributes[sv.location] = sv.criteria;
      });
      setSelectedAttributes(selectedAttributes);
    }
  }, []);

  const handleChipsDelete = (dzFeature: any, location: any) => {
    let remainingChip = selectedAttributes[location].filter(
      (chip: any) => chip !== dzFeature
    );
    setCurrentSelectedDZ(remainingChip);
    selectedAttributes[location] = remainingChip;
    setSelectedAttributes(selectedAttributes);
    onChangeToParent(selectedAttributes);
  };

  const handleSearchValueChange = (e: any, newValue: any) => {
    if (currentSelectedLocation) {
      setCurrentSelectedDZ(newValue);
      selectedAttributes[currentSelectedLocation] = newValue;
      setSelectedAttributes(selectedAttributes);
      onChangeToParent(selectedAttributes);
    }
  };

  const handleCriteria = (e: any) => {
    setCurrentSelectedLocation(e.target.value);

    if (!selectedAttributes[e.target.value]) {
      selectedAttributes[e.target.value] = [];
      setCurrentSelectedDZ([]);
      setSelectedAttributes(selectedAttributes);
      onChangeToParent(selectedAttributes);
    } else {
      setCurrentSelectedDZ(selectedAttributes[e.target.value]);
      onChangeToParent(selectedAttributes);
    }
    AccessParentChange("getDZFeatures", e.target.value)
  };


  return (
    <Container fixed>
      <Stack direction="row">
        <Item className="dz-location">
          <Select
            fullWidth
            value={currentSelectedLocation}
            onChange={(e: SelectChangeEvent) => {
              handleCriteria(e);
            }}
            displayEmpty
            {...(!error && { error: true })}
            renderValue={(selected) => {
              if (selected.length === 0) {
                return (
                  <InputLabel className="text-color">
                    {firstPlaceHolder}
                  </InputLabel>
                );
              }
              return selected;
            }}
          >
            {data.map((element: any) => {
              return (
                <MenuItem key={element.id} value={element.id}>
                  {element.name}
                </MenuItem>
              );
            })}
          </Select>
        </Item>

        <Item className="dz-criteria">
          <Autocomplete
            multiple
            options={dzFeatures}
            renderInput={(params) => (
              <TextField
                placeholder={secondPlaceHolder}
                {...params}
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <InputAdornment position="end">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                {...(!error && { error: true })}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            )}
            value={currentSelectedDZ}
            onChange={(e: any, newValue: any) => {
              handleSearchValueChange(e, newValue);
            }}
          />
        </Item>
      </Stack>

      {currentSelectedLocation != "" ? (
        <ChipComponent
          selectedAttributes={selectedAttributes}
          handleSearchValue={(e: any, chips: any) =>
            handleSearchValueChange(e, chips)
          }
          handleChipsDelete={handleChipsDelete}
        />
      ) : (
        <></>
      )}
    </Container>
  );
}

const getAttributes = (props: any) => {
  let result: any = [];
  const locationObject:any = { 
  "Vehicle": "Vehicle" ,
  "MainModule": "Main Module" ,
  "Module": "Module" ,
  "SubModule": "Sub Module" ,
  "KGU_EN": "KGU_EN" 
};

  Object.keys(props.selectedAttributes).forEach((key) => {
    if (props.selectedAttributes[key] && props.selectedAttributes[key].length) {
      result.push(
        <Stack direction="row" spacing={1} key={key}>
          <InputLabel> {locationObject[key]} : </InputLabel>
          {props.selectedAttributes[key].map((element: any) => {
            return (
              <Chip
                key={element}
                label={element}
                variant="outlined"
                onDelete={() => props.handleChipsDelete(element, key)}
              />
            );
          })}
        </Stack>
      );
    }
  });
  return result;
};

const ChipComponent = (props: any) => {
  const { t: langTranslate, i18n } = useTranslation();
  return (
    <Container className="dz-selected-list" fixed>
      <Typography variant="subtitle1" gutterBottom component="div">
        {langTranslate("data_demand")}
      </Typography>
      <div className="dz-list">{getAttributes(props)}</div>
    </Container>
  );
};
