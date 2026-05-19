import { createRoot } from "react-dom/client";
import { setBaseUrl } from "@workspace/api-client-react";
import App from "./App";
import "./index.css";

const configuredApiUrl = import.meta.env.VITE_API_URL as string | undefined;

if (configuredApiUrl && /^https?:\/\//i.test(configuredApiUrl)) {
	// Generated API paths already include /api/v1, so keep only the origin/base here.
	const originBase = configuredApiUrl.replace(/\/api(?:\/v1)?\/?$/i, "").replace(/\/+$/, "");
	setBaseUrl(originBase);
}

createRoot(document.getElementById("root")!).render(<App />);
