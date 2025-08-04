import {
    AppBar,
    Drawer,
    List,
    ListItem,
    Toolbar,
    Typography,
} from "@mui/material";
import { Link, Outlet } from "react-router-dom";
import { useTheme } from "@mui/material/styles";

const drawerWidth = 240;
const themedStyles = (theme) => {
    return {
        appBar: {
            zIndex: theme.zIndex.drawer + 1,
        },
    };
};

const simpleStyles = {
    drawer: {
        width: drawerWidth,
        "& .MuiBackdrop-root": { display: "none" },
    },
    drawerPaper: {
        width: drawerWidth,
        backgroudColor: "rgba(120,120,120,0.2)",
    },
    content: {
        marginLeft: drawerWidth,
        padding: 3,
    },
};

const NavDrawer = () => {
    const theme = useTheme();
    return (
        <>
            <div>
                <AppBar position="fixed" sx={themedStyles(theme).appBar}>
                    <Toolbar>
                        <Typography variant="h6" noWrap>
                            Advanced Material UI
                        </Typography>
                    </Toolbar>
                </AppBar>
                <Drawer
                    variant="temporary"
                    open={true}
                    sx={simpleStyles.drawer}
                    slotProps={{
                        paper: { sx: simpleStyles.drawerPaper, elevation: 9 },
                    }}
                >
                    <Toolbar />
                    <List>
                        {[
                            { text: "Input Form", route: "/form" },
                            { text: "Contact Card Grid", route: "/grid" },
                            { text: "Contact Table", route: "/table" },
                            { text: "Contact Data Grid", route: "/data-grid" },
                        ].map((nav, index) => (
                            <ListItem key={nav.text}>
                                <Link to={nav.route}>{nav.text}</Link>
                            </ListItem>
                        ))}
                    </List>
                </Drawer>

                <main style={simpleStyles.content}>
                    <Toolbar />
                    <Outlet />
                </main>
            </div>
        </>
    );
};

export default NavDrawer;
