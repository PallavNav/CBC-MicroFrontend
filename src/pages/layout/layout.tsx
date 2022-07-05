import React, { useState, useEffect } from "react";
import Header from "../../components/Header/Header";
import AppSidebar from "../../components/Sidebar/AppSidebar";
import "./layout.scss";

const Layout = (props: any) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const toggleSidebar = (status : any) => {
    setSidebarVisible(status);
  };

  return (
    <>
      <div className="layout-wrapper">
        <div className="layout-topbar">
          <Header toggleSidebar={toggleSidebar} />
        </div>
        <div className="layout-main-container">
          <div className="layout-sidebar">
            <AppSidebar toggleSidebar={toggleSidebar} sidebarVisible={sidebarVisible} />
          </div>
          <div
            className={`main-container`}
          >
            <div className="child-container">
              {props.children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Layout;
