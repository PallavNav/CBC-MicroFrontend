import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useTranslation } from "react-i18next";
import useObjectTranslation from "../../../components/Translation/useObjectTranslation";

import CreateFamilyConfiguration from "./createFamilyConfiguration";
import {
  fetchFamilyConfigurations,
  setSelectedFamilyConfiguration,
  setFamilyConfigurations,
  getFamilyDetails,
} from "../../../redux/actions/familyConfigActions";
import { displineServices } from "../../../redux/apis/apiStore";
import { AxiosError } from "axios";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Typography from "@mui/material/Typography";

const FamilyConfigurationList = ({ modalOpen, modalClose, canEdit }: any) => {
  const configName = "family";
  const { t: langTranslate, i18n } = useTranslation();
  const { translateObject } = useObjectTranslation();
  const [statusCode, setStatusCode] = useState<any>([]);
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const configurationlist = useSelector(
    (state: any) => state.familyConfiguration.configurationList
  );
  const selectedConfiguration = useSelector(
    (state: any) => state.familyConfiguration.selectedConfiguration
  );
  const selectedDiscipline = useSelector(
    (state: any) => state.discipline.selectedDiscipline
  );

  useEffect(() => {
    if (selectedDiscipline && selectedDiscipline.id) {
      dispatch(fetchFamilyConfigurations(selectedDiscipline.id));
    }
  }, [selectedDiscipline]);

  const onRowSelect = (row: any) => {
    dispatch(setSelectedFamilyConfiguration(row));
    dispatch(getFamilyDetails(row.id));
  };

  const handleAlertClose = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  const getLabels = () => {
    let labels: any = [];
    statusCode.map((ele: any) => {
      switch (ele) {
        case 420:
          labels.push(<li key={ele}>{langTranslate("unique_name")}</li>);
          return;
        default:
          return;
      }
    });
    return labels;
  };

  const formatConfig = (markets: any) => {
    const markt = markets.reduce((result: any, item: any) => {
      return `${result}${item.name},`;
    }, "");

    return markt.slice(0, -1);
  };

  const handleSave = (formValues: any) => {
    let postData: any = {};
    postData["disciplineId"] = selectedDiscipline.id;

    formValues.map((field: any, index: number) => {
      if (field.id == "configName") {
        postData["name"] = {
          de: field.value,
          en: field.value,
        };
      }
      if (field.id == "comment") {
        postData["comments"] = {
          de: field.value,
          en: field.value,
        };
      }
      if (field.id == "markets") {
        postData["markets"] = [];
        field.value.map((market: any) => {
          postData["markets"].push({
            id: market.id,
          });
        });
      }

      if (field.id == "dzFeatures") {
        if (canEdit && field.value.length) {
          postData["dzFeatures"] = [];
          let updatedValues = field.value.reduce(function (
            obj: any,
            item: any
          ) {
            obj[item.location] = item.criteria;
            return obj;
          },
          {});
          Object.keys(updatedValues).forEach((key) => {
            if (updatedValues[key] && updatedValues[key].length) {
              let criteria: any = [];
              updatedValues[key].map((element: any) => {
                criteria.push(element);
              });
              postData["dzFeatures"].push({
                location: key,
                criteria,
              });
            }
          });
        } else {
          postData["dzFeatures"] = [];
          Object.keys(field.value).forEach((key) => {
            if (field.value[key] && field.value[key].length) {
              let criteria: any = [];
              field.value[key].map((element: any) => {
                criteria.push(element);
              });
              postData["dzFeatures"].push({
                location: key,
                criteria,
              });
            }
          });
        }
      }
    });

    if (selectedConfiguration && canEdit) {
      dispatch(editFamilyConfigurations(postData));
    } else {
      dispatch(createFamilyConfigurations(postData));
    }
  };

  const createFamilyConfigurations = (config: any) => async (dispatch: any) => {
    try {
      const response = await displineServices.post("/families", config);
      let updateConfigList = [...configurationlist];
      updateConfigList.unshift(response.data);
      dispatch(setFamilyConfigurations(updateConfigList));
      dispatch(setSelectedFamilyConfiguration(response.data));
      modalClose();
    } catch (error) {
      const err = error as AxiosError;
      let code: any = [];
      code.push(err.response?.status);
      setStatusCode(code);
      setOpen(true);
    }
  };

  const editFamilyConfigurations = (config: any) => async (dispatch: any) => {
    const response = await displineServices.put(
      "families/" + selectedConfiguration.id,
      config
    );
    dispatch(setSelectedFamilyConfiguration(response.data));
    configurationlist.map((e: any, index: any) => {
      if (e.id === selectedConfiguration.id) {
        configurationlist[index] = response.data;
      }
    });

    dispatch(setFamilyConfigurations(configurationlist));

    modalClose();
  };

  const cellClassName = (data: any, options: any) => {
    return options &&
      options.rowData &&
      options.rowData.disabled &&
      options.column.props.field != "action"
      ? "p-disabled"
      : "";
  };

  const nameColumnTemplate = (rowData: any) => {
    return translateObject(rowData.name);
  };

  const marketsColumnTemplate = (rowData: any) => {
    let markets = "";
    if (rowData.markets && rowData.markets.length) {
      rowData.markets.map((market: any) => {
        if (markets) markets += ", ";
        markets += translateObject(market.name);
      });
    }
    return markets;
  };

  const dzFeatureColumnTemplate = (rowData: any) => {
    let field = "";
    if (rowData.dzFeatures && rowData.dzFeatures.length) {
      rowData.dzFeatures.map((dzfeature: any) => {
        if (field) field += ", ";
        field += dzfeature.location + " : ";
        let sCriteria = "";
        dzfeature.criteria.map((criteria: any) => {
          if (sCriteria) sCriteria += ", ";
          sCriteria += criteria;
        });
        field += sCriteria;
      });
    }
    return field;
  };

  return (
    <>
      <div className="config-table-box" style={{ padding: "5px 10px" }}>
        <DataTable
          value={configurationlist}
          cellClassName={cellClassName}
          selectionMode="single"
          selection={selectedConfiguration}
          onSelectionChange={(e) => onRowSelect(e.value)}
          dataKey="id"
          scrollable
          scrollHeight="525px"
          virtualScrollerOptions={{ itemSize: 41 }}
        >
          <Column
            field="name"
            header={langTranslate("configuration_name")}
            body={nameColumnTemplate}
          ></Column>
          <Column
            field="markets"
            header={langTranslate("markets")}
            body={marketsColumnTemplate}
          ></Column>
          <Column
            field="family"
            header={langTranslate("family_defining_criteria")}
            body={dzFeatureColumnTemplate}
          ></Column>
        </DataTable>
      </div>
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
              <ul>
                {getLabels().map((label: any) => {
                  return <li key={label}>{label}</li>;
                })}
              </ul>
            </Typography>
          </Alert>
        </Snackbar>
      </div>
      {modalOpen ? (
        <CreateFamilyConfiguration
          modalOpen={modalOpen}
          handleClose={modalClose}
          configPage={configName}
          handleSave={handleSave}
          selectedData={selectedConfiguration}
          canEdit={canEdit}
        />
      ) : (
        ""
      )}
    </>
  );
};
export default FamilyConfigurationList;
