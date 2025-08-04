import { RouterProvider } from "react-router-dom";
import NavDrawer from "./Component/Scaffold/NavDrawer";
import { routes } from "./Routes/routes";

function App() {
    return (
        <>
            <RouterProvider router={routes}></RouterProvider>
        </>
    );
}

export default App;
