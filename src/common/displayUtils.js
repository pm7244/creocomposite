/**
 * Display utilities for rendering text content
 */
import { stripHtmlTagsRegex } from "./textUtils";

/**
 * Component to safely display text content without HTML tags
 * @param {string} content - Content to display
 * @param {number} maxLength - Maximum length to display (optional)
 * @returns {string} - Clean text for display
 */
export const SafeText = ({ content, maxLength = null }) => {
  if (!content) return '';
  
  const cleanText = stripHtmlTagsRegex(content);
  
  if (maxLength && cleanText.length > maxLength) {
    return cleanText.slice(0, maxLength) + '...';
  }
  
  return cleanText;
};

/**
 * Hook to clean text content for display
 * @param {string} text - Text to clean
 * @returns {string} - Cleaned text
 */
export const useCleanText = (text) => {
  return stripHtmlTagsRegex(text);
};
