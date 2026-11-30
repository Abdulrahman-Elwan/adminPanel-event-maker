
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";

import App from "./App.jsx";
import { Toaster } from "sonner";

import "@fontsource/ibm-plex-sans-arabic/300.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";

import "react-quill-new/dist/quill.snow.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
        <Toaster />
    </StrictMode>
);
