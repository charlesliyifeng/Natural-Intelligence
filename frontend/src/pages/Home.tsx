import Logo from "../assets/Logo.png";
import UserContext from "../contexts/UserContext";
import React, { useState, useContext } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const [enteredText, setEnteredText] = useState("");

    const handleEnterClick = () => {
        navigate("/solution", { state: { enteredText } });
    };

    const handleForumClick = () => {
        navigate("/forum");
    };

    const handleSignInClick = () => {
        navigate("/signin");
    };

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            paddingTop={10}
        >
            <img src={Logo} alt="Logo" style={{ width: "300px", height: "auto" }} />
            <Typography
                variant="h5"
                marginBottom={3}
                sx={{
                    fontFamily: "Georgia",
                    fontWeight: "bold",
                    fontStyle: "italic",
                    color: "#0979CC",
                }}
            >
                Unlock your potential here, where learning and collaboration go hand in hand
            </Typography>
            {user.username ? (
                <Typography
                    variant="h6"
                    marginBottom={3}
                    sx={{
                        fontFamily: "Georgia",
                        fontWeight: "bold",
                        fontStyle: "italic",
                        color: "#0979CC",
                    }}
                >
                    Welcome, {user.username}
                </Typography>
            ) : (
                <>
                    <Box display="flex" gap={1} marginBottom={5}>
                        <TextField
                            label="Enter your question"
                            variant="outlined"
                            fullWidth
                            value={enteredText}
                            onChange={(e) => setEnteredText(e.target.value)}
                            sx={{ width: "100%", minHeight: "100px" }}
                            multiline
                            rows={1}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            sx={{ width: "30px", height: "56px", fontSize: "13px" }}
                            onClick={handleEnterClick}
                        >
                            Enter
                        </Button>
                    </Box>
                    <Box display="flex" flexDirection="column" gap={3}>
                        <Button variant="contained" color="secondary" onClick={handleForumClick}>
                            Go to Forum
                        </Button>
                        <Button variant="contained" color="primary" onClick={handleSignInClick}>
                            Sign In
                        </Button>
                    </Box>
                </>
            )}
        </Box>
    );
};

export default Home;
