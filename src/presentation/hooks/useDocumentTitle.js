import { useEffect } from "react";

/**
 * Sets document.title for a route.
 * @param {string} title
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
