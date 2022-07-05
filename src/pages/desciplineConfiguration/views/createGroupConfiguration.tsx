import CreateConfigModal from "../../../components/CreateConfigModal/CreateConfigModal";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import useObjectTranslation from "../../../components/Translation/useObjectTranslation";

import {
  getAttributes,
  getGroupMarkets,
} from "../../../redux/actions/groupConfigActions";

interface props {
  modalOpen: boolean;
  handleClose: any;
  configPage: string;
  handleSave: any;
  canEdit: boolean;
  selectedData: any;
}
export default function CreateFamilyConfiguration({
  modalOpen,
  handleClose,
  configPage,
  handleSave,
  canEdit,
  selectedData,
}: props) {
  const marketsList = useSelector(
    (state: any) => state.groupConfiguration.markets
  );
  const attributes = useSelector(
    (state: any) => state.groupConfiguration.attributes
  );
  const selectedDiscipline = useSelector(
    (state: any) => state.discipline.selectedDiscipline
  );
  const selectedConfiguration = useSelector(
    (state: any) => state.groupConfiguration.selectedConfiguration
  );
  const { translateObject } = useObjectTranslation();
  const dispatch = useDispatch();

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
      id: "groups",
      type: "multiSelect",
      name: "groups",
      placeholder: "search_groups",
      config: {
        dataType: "text",
        placeholder: "search_groups",
        label: "select_groups",
      },
      options: attributes,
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
        selectedConfiguration.markets.map((item: any) => {
          const isOptionAvailable = marketsList.filter(
            (element: any) => element.id === item.id
          );
          if (!isOptionAvailable || !isOptionAvailable.length) {
            marketsList.push(item);
          }
        });
      }

      if (field.id == "groups") {
        field.value = selectedConfiguration.attributes;
      }
    });
    console.log("updaated --", formFieldsSchema);
  }

  useEffect(() => {
    dispatch(getGroupMarkets(selectedDiscipline.id));
    dispatch(getAttributes());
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
