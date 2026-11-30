import { Outlet } from "react-router-dom";
import { AboutProvider } from "../context/About/AboutContext";

export default function AboutsLayout() {
    return (
        <div>
            <AboutProvider>
                <Outlet />
            </AboutProvider>
        </div>
    );
}