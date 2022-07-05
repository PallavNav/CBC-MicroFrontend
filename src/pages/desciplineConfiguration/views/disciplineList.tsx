import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LinearProgress } from '@mui/material';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useTranslation } from "react-i18next";


import useObjectTranslation from "../../../components/Translation/useObjectTranslation";



import { setSelectedDiscipline, fetchDisciplines } from "../../../redux/actions/disciplineAction";

const DisciplineList = () => {

    const disciplineList = useSelector((state:any) => state.discipline.disciplineList)
    const selectedDiscipline = useSelector((state:any)=> state.discipline.selectedDiscipline);

    const {translateObject} = useObjectTranslation();
    const dispatch = useDispatch();
    const { t: langTranslate, i18n } = useTranslation();
    const [activeTab, setActiveTab] = useState(0);

    const onTabChange = (event : any, newValue : any) => {
      setActiveTab(newValue);

      if(disciplineList && disciplineList.length){
        onDisciplineSelect(disciplineList[newValue]);
      }
      
    };

    const onDisciplineSelect = (row : any) => {
        dispatch(setSelectedDiscipline(row));
    }

    const disciplineTabs = () => {

      let tabs : any = [];

      disciplineList.map((discipline:any, key:any) =>{
        tabs.push(<Tab key={key} label={translateObject(discipline.name)} value={key} />)
      });

      return tabs;
    }

    useEffect(()=>{

      if(!disciplineList || !disciplineList.length){
        dispatch(fetchDisciplines());
      }else{
        onDisciplineSelect(disciplineList[0])
      }
    },[disciplineList])

    return (
        <div className='discipline-tabs-inner'>
            { (disciplineList.length) ? (
              <Tabs value={activeTab} onChange={onTabChange} centered>
                {disciplineTabs()}
              </Tabs>
            ) :  <div style={{padding:'30px'}}> <LinearProgress  color={'primary'} /></div> }
        </div>
    )
}
export default DisciplineList;
