import Logo from "../assets/Logo.png";
import UserContext from "../contexts/UserContext";
import React, { useState, useContext } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ForumIcon from "@mui/icons-material/Forum";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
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

    const handleProfileClick = () => {
        navigate("/profile");
    };

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            paddingTop={10}
            sx={{ bgcolor: "#F9FEFF" }}
        >
            <img src={Logo} alt="Logo" style={{ width: "300px", height: "auto", marginBottom: 10 }} />
            <Typography
                variant="h5"
                marginBottom={3}
                sx={{ fontFamily: "Georgia", fontWeight: "bold", fontStyle: "italic", color: "primary.main" }}
            >
                Unlock your potential here, where learning and collaboration go hand in hand
            </Typography>
            {user.username ? (
                <Typography
                    variant="h6"
                    marginBottom={3}
                    sx={{ fontFamily: "Georgia", fontWeight: "bold", fontStyle: "italic", color: "secondary.main" }}
                >
                    Welcome, {user.username}
                </Typography>
            ) : null}
            <Box display="flex" sx={{ gap: 1, marginLeft: 8, marginBottom: 5 }}>
                <TextField
                    label="Enter your question here"
                    variant="outlined"
                    value={enteredText}
                    onChange={(e) => setEnteredText(e.target.value)}
                    multiline
                    sx={{ width: "40ch" }}
                />
                <Button color="primary" endIcon={<SendIcon />} onClick={handleEnterClick}></Button>
            </Box>
            <Box display="flex" flexDirection="column" gap={2}>
                <Button variant="contained" color="secondary" endIcon={<ForumIcon />} onClick={handleForumClick}>
                    Go to Forum
                </Button>
                {user.username ? (
                    <Button
                        variant="text"
                        color="primary"
                        endIcon={<AppRegistrationIcon />}
                        onClick={handleProfileClick}
                    >
                        My Profile
                    </Button>
                ) : (
                    <Button
                        variant="contained"
                        color="primary"
                        endIcon={<AppRegistrationIcon />}
                        onClick={handleSignInClick}
                    >
                        Sign In
                    </Button>
                )}
            </Box>
        </Box>
    );
};

export default Home;
