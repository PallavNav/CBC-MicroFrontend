import { useState, useEffect } from "react";
import { Carousel } from "primereact/carousel";
import { Typography } from "@mui/material";
import "./Carousels.scss";


export default function Carousels({ items, onItemSelect} : any) {
  
  const [primary, setPrimary] = useState<any>();
  const [secondary, setSecondary] = useState<any>();
 
  useEffect(() => {
 
  }, []);


  const handleClick = (e: any) => {

    setPrimary(e.target.innerHTML);
    setSecondary('');
    if (items.indexOf(e.target.innerHTML) !== items.length - 1) {
      let next_element;
      next_element = items[items.indexOf(e.target.innerHTML) + 1];
      setSecondary(next_element);
      onItemSelect(e.target.innerHTML,next_element);
    }else{
      onItemSelect(e.target.innerHTML,'');
    }

    
  };


  const technicalYearTemplate = (data: any) => {
    return (
      <Typography
        onClick={handleClick}
        className={
          primary === data && secondary !== ''
            ? "primary-selected"
            : secondary === data
            ? "secondary-selected"
            : primary === data && secondary == ''
            ? "last-selected"
            :""
        }
      >
        {data}
      </Typography>
    );
  };

  return (
    <>
      <Carousel
        value={items}
        numVisible={8}
        numScroll={8}
        itemTemplate={technicalYearTemplate}
      />
    </>
  );
}