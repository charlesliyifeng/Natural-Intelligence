import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";

const drawerWidth: number = 240;

const ForumPageLayout: React.FC = () => {
    const [open, setOpen] = React.useState(true);
    const toggleDrawer = () => {
        setOpen(!open);
    };

    return (
        <Box display={"flex"}>
            <CssBaseline />
            <TopBar toggleDrawer={toggleDrawer} open={open} drawerWidth={drawerWidth} />
            <SideBar toggleDrawer={toggleDrawer} open={open} drawerWidth={drawerWidth} />
            <Outlet />
        </Box>
    );
};

export default ForumPageLayout;
