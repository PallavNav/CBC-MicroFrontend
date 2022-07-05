import * as React from 'react';
import { useState, useEffect } from "react";
import SettingsIcon from '@mui/icons-material/Settings';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';

import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import { NavLink } from "react-router-dom";
import { Sidebar } from 'primereact/sidebar';
import Paper from "@mui/material/Paper";
import MenuList from "@mui/material/MenuList";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import DeveloperBoardOutlinedIcon from "@mui/icons-material/DeveloperBoardOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";


import { useTranslation } from "react-i18next";

import "./AppSidebar.scss";

export default function AppSidebar({ sidebarVisible, toggleSidebar} : any) {
  const { t: langTranslate, i18n } = useTranslation();
  const hideSidebar = () => {
    toggleSidebar(false)
  }

  const onRedirect = (data?:any) => {
    hideSidebar();
    if(data === '1'){
      sessionStorage.removeItem("scope");
      sessionStorage.removeItem("module");
      sessionStorage.removeItem("selectedModule");
      const event = new CustomEvent('reLoadDashboard');
      window.dispatchEvent(event);
    }
  }
  
  return (
    <Sidebar visible={sidebarVisible} onHide={onRedirect}>
    <Box
        sx={{
          "& > :not(style)": {
            display: "flex",
            justifyContent: "space-around",
            width: 300,
          },
        }}
      >
        <div>
          <Box sx={{ width: "100%" }}>
            <Paper className="sidebar-container">
                <MenuList>
                  <MenuItem>
                    <NavLink className="cbc-link" to="/" onClick={() => onRedirect('1')}>
                      <ListItemIcon>
                        <DeveloperBoardOutlinedIcon
                          fontSize="medium"
                          sx={{ color: "#e0f2f9" }}
                        />
                      </ListItemIcon>
                      <ListItemText className="sidebar-menu-item">
                        {langTranslate("dashboard")}
                      </ListItemText>
                    </NavLink>
                  </MenuItem>
                  <MenuItem>
                    <NavLink className="cbc-link" to="/calender" onClick={onRedirect}>
                      <ListItemIcon>
                        <CalendarMonthOutlinedIcon
                          fontSize="medium"
                          sx={{ color: "#e0f2f9" }}
                        />
                      </ListItemIcon>
                      <ListItemText className="sidebar-menu-item">
                        {langTranslate("calendar")}
                      </ListItemText>
                    </NavLink>
                  </MenuItem>
                  <MenuItem>
                    <NavLink className="cbc-link" to="/disciplineconfiguration" onClick={onRedirect}>
                      <ListItemIcon>
                        <SettingsIcon
                          fontSize="medium"
                          sx={{ color: "#e0f2f9" }}
                        />
                      </ListItemIcon>
                      <ListItemText className="sidebar-menu-item">
                        {langTranslate("discipline_configuration")}
                      </ListItemText>
                    </NavLink>
                  </MenuItem>
                  <MenuItem>
                    <NavLink className="cbc-link" to="/vehiclegroupandfamilies" onClick={onRedirect}>
                      <ListItemIcon>
                        <DirectionsCarIcon
                          fontSize="medium"
                          sx={{ color: "#e0f2f9" }}
                        />
                      </ListItemIcon>
                      <ListItemText className="sidebar-menu-item">
                        {langTranslate("vehicle_group_and_families")}
                      </ListItemText>
                    </NavLink>
                  </MenuItem>
                </MenuList>
              </Paper>
          </Box>
        </div>
      </Box>
    </Sidebar>
  );
}
