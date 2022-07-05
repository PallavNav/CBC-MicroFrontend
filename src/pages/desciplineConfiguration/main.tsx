import { useState } from "react";

import Grid from "@mui/material/Grid";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import Switch from "@mui/material/Switch";
import DisciplineList from "./views/disciplineList";
import GroupConfigurationList from "./views/groupConfiguration";
import FamilyConfigurationList from "./views/familyConfiguration";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Details from "../../components/Details/Details";
import InfoIcon from "@mui/icons-material/Info";

const Main = () => {
  const selectedDiscipline = useSelector(
    (state: any) => state.discipline.selectedDiscipline
  );
  const selectedGroupConfiguration = useSelector(
    (state: any) => state.groupConfiguration.selectedConfiguration
  );
  const selectedFamilyConfiguration = useSelector(
    (state: any) => state.familyConfiguration.selectedConfiguration
  );
  const groupDetails = useSelector(
    (state: any) => state.groupConfiguration.details
  );
  const familyDetails = useSelector(
    (state: any) => state.familyConfiguration.details
  );

  const [activeTab, setActiveTab] = useState("1");
  const { t: langTranslate, i18n } = useTranslation();
  const [createConfigOpen, setCreateConfigOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const handleOpen = () => setCreateConfigOpen(true);
  const modalClose = () => setCreateConfigOpen(false);
  const [openDetails, setOpenDetails] = useState(false);
  const [details, setDetails] = useState({});

  const onTabChange = (event: any, newValue: any) => {
    setActiveTab(newValue);
  };

  const HandleEdit = () => {
    setEdit(true);
    setCreateConfigOpen(true);
  };
  const HandleCreate = () => {
    setEdit(false);

    setCreateConfigOpen(true);
  };
  const toggleDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      selectedGroupConfiguration.id && activeTab === "1"
        ? formatDetails(groupDetails)
        : formatDetails(familyDetails);
      setOpenDetails(open);
    };
  const formatDetails = (detailsRes: any) => {
    console.log(detailsRes);
    const detailsObj: any = {};
    detailsObj["Created on / by"] =
      detailsRes.createdOn.substring(0, 10) + " / " + detailsRes.createdBy;
    if (detailsRes.modifiedOn) {
      detailsObj["updated on / by"] =
        detailsRes.modifiedOn.substring(0, 10) + " / " + detailsRes.modifiedBy;
    }

    detailsObj["Discipline"] = selectedDiscipline.name.en;
    detailsObj["Markets"] = addSelectedAttr(detailsRes.markets);
    if (detailsRes.attributes) {
      detailsObj["Groups"] = addSelectedAttr(detailsRes.attributes);
    } else if (detailsRes.dzFeatures) {
      detailsObj["DZ Features"] = addSelectedDZfeatures(detailsRes.dzFeatures);
    }

    setDetails(detailsObj);
  };
  const addSelectedAttr = (selectedList: any) => {
    const attributes = selectedList.reduce((result: any, item: any) => {
      return `${result}${item.name.en}, `;
    }, "");
    return attributes.slice(0, -2);
  };
  const addSelectedDZfeatures = (selectedFeatures: any) => {
    const dzFeatures = selectedFeatures.map((item: any) => {
      return {
        ...item,
        criteria: item.criteria.toString(),
      };
    });
    return dzFeatures;
  };

  return (
    <>
      <Grid className="both-config-list-grid-box" item xs={12}>
        <div className="both-config-list-box">
          <div className="discipline-tabs">
            <DisciplineList />
          </div>

          {selectedDiscipline.id ? (
            <>
              <div className="config-tab-box">
                <Tabs
                  style={{ float: "left" }}
                  value={activeTab}
                  onChange={onTabChange}
                >
                  <Tab
                    label={langTranslate("group_configurations")}
                    value="1"
                  />
                  <Tab
                    label={langTranslate("family_configurations")}
                    value="2"
                  />
                </Tabs>

                <div className="action-bar-box">
                  {(activeTab == "1" && selectedGroupConfiguration.id) ||
                  (activeTab != "1" && selectedFamilyConfiguration.id) ? (
                    <>
                      <Button variant="outlined" size="medium">
                        <Switch size="small" />
                      </Button>
                      &nbsp;
                      <Button
                        variant="outlined"
                        size="medium"
                        onClick={toggleDrawer(true)}
                        // onClick={() => setOpenDetails(true)}
                      >
                        <InfoIcon />
                      </Button>
                      &nbsp;
                      <Button
                        variant="outlined"
                        size="medium"
                        onClick={HandleEdit}
                      >
                        <EditIcon />
                      </Button>
                      &nbsp;
                    </>
                  ) : (
                    ""
                  )}
                  <Button
                    variant="outlined"
                    size="medium"
                    onClick={HandleCreate}
                  >
                    <AddIcon />
                  </Button>
                </div>
              </div>
              <Details
                anchor="right"
                openDetails={openDetails}
                closeDetails={toggleDrawer}
                details={details}
              ></Details>
              <div className="config-list-box">
                {activeTab == "1" ? (
                  <GroupConfigurationList
                    modalOpen={createConfigOpen}
                    modalClose={modalClose}
                    openDetails={openDetails}
                    canEdit={edit}
                  />
                ) : (
                  <FamilyConfigurationList
                    modalOpen={createConfigOpen}
                    modalClose={modalClose}
                    openDetails={openDetails}
                    canEdit={edit}
                  />
                )}
              </div>
            </>
          ) : (
            ""
          )}
        </div>
      </Grid>
    </>
  );
};
export default Main;
