import { Outlet } from "react-router-dom";
import { ServicesProvider } from "../context/Services/ServicesContext";

export default function ServicesLayout() {
    return (
        <div>
            <ServicesProvider>
                <Outlet />
            </ServicesProvider>
        </div>
    );
}