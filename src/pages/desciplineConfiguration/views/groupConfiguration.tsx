import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useTranslation } from "react-i18next";
import CreateGroupConfiguration from "./createGroupConfiguration";
import useObjectTranslation from "../../../components/Translation/useObjectTranslation";
import {
  fetchGroupConfigurations,
  setSelectedGroupConfiguration,
  setGroupConfigurations,
  getGroupDetails,
} from "../../../redux/actions/groupConfigActions";
import { displineServices } from "../../../redux/apis/apiStore";
import { AxiosError } from "axios";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Typography from "@mui/material/Typography";

const GroupConfigurationList = ({
  modalOpen,
  modalClose,
  openDetails,
  canEdit,
}: any) => {
  const configName = "group";
  const { t: langTranslate, i18n } = useTranslation();
  const { translateObject } = useObjectTranslation();
  const [groupConfigList, setGroupConfigList] = useState([{}]);
  const [statusCode, setStatusCode] = useState<any>([]);
  const [open, setOpen] = useState(false);

  const dispatch = useDispatch();
  const configurationlist = useSelector(
    (state: any) => state.groupConfiguration.configurationList
  );
  const selectedConfiguration = useSelector(
    (state: any) => state.groupConfiguration.selectedConfiguration
  );
  const selectedDiscipline = useSelector(
    (state: any) => state.discipline.selectedDiscipline
  );

  useEffect(() => {
    if (selectedDiscipline && selectedDiscipline.id) {
      dispatch(fetchGroupConfigurations(selectedDiscipline.id));
    }
  }, [selectedDiscipline]);

  const onRowSelect = (row: any) => {
    dispatch(setSelectedGroupConfiguration(row));
    dispatch(getGroupDetails(row.id));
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
      if (field.id == "groups") {
        postData["attributes"] = [];
        field.value.map((attr: any) => {
          postData["attributes"].push({
            id: attr.id,
          });
        });
      }
    });
    if (selectedConfiguration && canEdit) {
      dispatch(editGroupConfigurations(postData));
    } else {
      dispatch(createGroupConfigurations(postData));
    }
  };

  const createGroupConfigurations = (config: any) => async (dispatch: any) => {
    try {
      const response = await displineServices.post("/groups", config);
      let updateConfigList = [...configurationlist];
      updateConfigList.unshift(response.data);
      dispatch(setGroupConfigurations(updateConfigList));
      dispatch(setSelectedGroupConfiguration(response.data));
      modalClose();
    } catch (error) {
      const err = error as AxiosError;
      let code: any = [];
      code.push(err.response?.status);
      setStatusCode(code);
      setOpen(true);
    }
  };

  const editGroupConfigurations = (config: any) => async (dispatch: any) => {
    const response = await displineServices.put(
      "/groups/" + selectedConfiguration.id,
      config
    );
    configurationlist.map((e: any, index: any) => {
      if (e.id === selectedConfiguration.id) {
        configurationlist[index] = response.data;
      }
    });
    dispatch(setGroupConfigurations(configurationlist));
    dispatch(setSelectedGroupConfiguration(response.data));
    modalClose();
  };

  const cellClassName = (data: any, options: any) => {
    return options.rowData.disabled && options.column.props.field != "action"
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

  const groupsColumnTemplate = (rowData: any) => {
    let groups = "";
    if (rowData.attributes && rowData.attributes.length) {
      rowData.attributes.map((group: any) => {
        if (groups) groups += ", ";
        groups += translateObject(group.name);
      });
    }
    return groups;
  };

  return (
    <>
      <div
        className="config-table-box group-config-table"
        style={{ padding: "5px 10px" }}
      >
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
            field="groups"
            header={langTranslate("groups")}
            body={groupsColumnTemplate}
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
        <CreateGroupConfiguration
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
export default GroupConfigurationList;
