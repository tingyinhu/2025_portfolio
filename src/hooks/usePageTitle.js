import { useEffect } from "react";

const SITE_NAME = "Ellie's Portfolio";

// Sets the browser tab title for the current page, e.g. "About | Ellie's Portfolio"
const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  }, [title]);
};

export default usePageTitle;
