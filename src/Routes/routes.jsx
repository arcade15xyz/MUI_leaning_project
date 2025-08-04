import { createBrowserRouter, redirect } from "react-router-dom";
import NavDrawer from "../Component/Scaffold/NavDrawer";
import ContactForm from "../Component/OutletPages/ContactForm";
import ContactCardGrid from "../Component/OutletPages/ContactCardGrid";
import ContactTable from "../Component/OutletPages/ContactTable";
import ContactDataGrid from "../Component/OutletPages/ContactDataGrid";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <NavDrawer />,
        children: [
            { index: true, loader: () => redirect("/form") },
            { path: "form", element: <ContactForm /> },
            { path: "grid", element: <ContactCardGrid /> },
            { path: "table", element: <ContactTable /> },
            { path: "data-grid", element: <ContactDataGrid /> },
        ],
    },
]);
