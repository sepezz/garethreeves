import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { pages, SITE_URL, notFoundPage } from "./constants/site";
export { pages, SITE_URL, notFoundPage };
export const render = (url: string): string => renderToString(<StaticRouter location={url}><App /></StaticRouter>);
