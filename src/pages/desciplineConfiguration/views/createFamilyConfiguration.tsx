import CreateConfigModal from "../../../components/CreateConfigModal/CreateConfigModal";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import useObjectTranslation from "../../../components/Translation/useObjectTranslation";

import {
  getMarkets,
  getDZFeatures,
  setDZFeatures,
} from "../../../redux/actions/familyConfigActions";

interface props {
  modalOpen: boolean;
  handleClose: any;
  configPage: string;
  handleSave: any;
  selectedData: any;
  canEdit: boolean;
}
export default function CreateFamilyConfiguration({
  modalOpen,
  handleClose,
  configPage,
  handleSave,
  selectedData,
  canEdit,
}: props) {
  const marketsList = useSelector(
    (state: any) => state.familyConfiguration.markets
  );
  const selectedDiscipline = useSelector(
    (state: any) => state.discipline.selectedDiscipline
  );
  const selectedConfiguration = useSelector(
    (state: any) => state.familyConfiguration.selectedConfiguration
  );
  const dispatch = useDispatch();
  
  const { translateObject } = useObjectTranslation();

  const handleFieldChange = (action: any, value: any) => {
    switch (action) {
      case "getDZFeatures":{
        dispatch(setDZFeatures([]))
        dispatch(getDZFeatures(selectedDiscipline.id, value));
      }
        return;
      default:
        return;
    }
  };

  const formFieldsSchema: any = [
    {
      id: "configName",
      type: "input",
      name: "name",
      placeholder: "configuration_name",
      config: {
        dataType: "text",
        placeholder: "configuration_name",
        label: "configuration_name",
      },
      value: "",
      validation: {
        required: true,
      },
      valid: true,
    },
    {
      id: "comment",
      type: "input",
      name: "comment",
      placeholder: "comments",
      config: {
        dataType: "text",
        placeholder: "comments",
        label: "comments",
      },
      value: "",
      validation: {
        required: false,
        minLength: 5,
        maxLength: 5,
      },
      valid: true,
    },
    {
      id: "markets",
      type: "multiSelect",
      name: "markets",
      placeholder: "search_markets",
      config: {
        dataType: "text",
        placeholder: "search_markets",
        label: "select_markets",
      },
      options: marketsList,
      value: "",
      validation: {
        required: true,
      },
      valid: true,
    },
    {
      id: "dzFeatures",
      type: "dzFeatures",
      name: "dzFeatures",
      placeholder: "voluntary_certificate",
      config: {
        dataType: "text",
        placeholder: "voluntary_certificate",
        labelMain: "family_defining_criteria",
        labelSelected: "data_demand",
      },
      AccessParentChange: handleFieldChange,
      value: "",
      validation: {
        required: true,
      },
      valid: true,
    },
  ];

  if (selectedConfiguration && canEdit == true) {
    formFieldsSchema.map((field: any, index: number) => {
      if (field.id == "configName") {
        field.value = translateObject(selectedConfiguration.name);
      }
      if (field.id == "comment") {
        field.value = selectedConfiguration.comment;
      }

      if (field.id == "markets" && selectedConfiguration.markets) {
        field.value = selectedConfiguration.markets;
      }

      if (field.id == "dzFeatures") {
        field.value = selectedConfiguration.dzFeatures;
      }
    });
    console.log("updaated --", formFieldsSchema);
  }

  useEffect(() => {
    dispatch(getMarkets());
  }, []);

  return (
    <CreateConfigModal
      modalOpen={modalOpen}
      handleClose={handleClose}
      configPage={configPage}
      handleSave={handleSave}
      formFieldsSchema={formFieldsSchema}
      canEdit={canEdit}
    />
  );
}
