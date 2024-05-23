import ForumOverview from "../components/forum/ForumOverview";
import useQueryParams from "../lib/hooks/useQueryParams.hook";

import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import React from "react";

const Forum: React.FC = () => {
    const { queryParams, setQueryParams } = useQueryParams();

    return (
        <Box
            component="main"
            sx={{
                backgroundColor: (theme) =>
                    theme.palette.mode === "light" ? theme.palette.grey[100] : theme.palette.grey[900],
                flexGrow: 1,
                height: "100vh",
                overflow: "auto",
            }}
        >
            <Toolbar />
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Grid container spacing={3}>
                    {/* Forum Overview */}
                    <Grid item xs={12}>
                        <ForumOverview queryParams={queryParams} setQueryParams={setQueryParams} />
                    </Grid>
                    {/* Question Items */}
                    <Grid item xs={12}>
                        <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>{/* <Orders /> */}</Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Forum;
