import { createContext, useContext } from 'react'

const PortalContainerContext = createContext<HTMLElement | null>(null)

export const PortalContainerProvider = PortalContainerContext.Provider

/** Returns the active app-screen DOM container so sheets/popovers stay inside the mobile frame. */
export function usePortalContainer(): HTMLElement | null {
  return useContext(PortalContainerContext)
}
