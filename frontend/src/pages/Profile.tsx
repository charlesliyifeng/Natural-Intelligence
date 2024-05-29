import UserContext from "../contexts/UserContext";
import React, { useContext } from "react";
import { Box, Typography, Card, CardContent, Avatar, IconButton } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

const Profile: React.FC = () => {
    const { user } = useContext(UserContext);

    const navigate = useNavigate();

    const handleGoBackHome = () => {
        navigate("/");
    };

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            padding={3}
            sx={{ bgcolor: "#E9FAFF" }}
        >
            <IconButton onClick={handleGoBackHome} sx={{ position: "absolute", top: 20, left: 20 }}>
                <ArrowBackIcon />
            </IconButton>
            <Card sx={{ width: 400, padding: 2, boxShadow: 3 }}>
                <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center">
                    <Avatar
                        sx={{ width: 80, height: 80, marginBottom: 2 }}
                        src="https://upload.wikimedia.org/wikipedia/en/thumb/3/33/Patrick_Star.svg/1200px-Patrick_Star.svg.png"
                        alt={user.username}
                    >
                        {user.username.charAt(0).toUpperCase()}
                    </Avatar>
                    <Typography variant="h5" gutterBottom>
                        {user.username}
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        patrick_tan@natural_intelligence.com
                    </Typography>
                </Box>
                <CardContent>
                    <Typography variant="h6" gutterBottom>
                        Profile Information
                    </Typography>
                    <Box display="flex" flexDirection="column" gap={2}>
                        <Box>
                            <Typography variant="subtitle1" color="textSecondary">
                                Description
                            </Typography>
                            <Typography variant="body2">I like Natural Intelligence</Typography>
                        </Box>

                        <Box>
                            <Typography variant="subtitle1" color="textSecondary">
                                Education
                            </Typography>
                            <Typography variant="body2">Year 3 studying computer science at NUS</Typography>
                        </Box>

                        <Box>
                            <Typography variant="subtitle1" color="textSecondary">
                                Gender
                            </Typography>
                            <Typography variant="body2">Male</Typography>
                        </Box>

                        <Box>
                            <Typography variant="subtitle1" color="textSecondary">
                                Age
                            </Typography>
                            <Typography variant="body2">24</Typography>
                        </Box>

                        <Box>
                            <Typography variant="subtitle1" color="textSecondary">
                                Hobby
                            </Typography>
                            <Typography variant="body2">I like solving Leetcodes while watching Spongebob</Typography>
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default Profile;
