import { createContext, useContext } from 'react';

/**
 * True when the parent group must complete immediately (reduced motion, hash destination, history
 * restore); items then skip their entrance duration and delay.
 */
export const RevealInstantContext = createContext(false);

export const useRevealInstant = (): boolean => useContext(RevealInstantContext);
