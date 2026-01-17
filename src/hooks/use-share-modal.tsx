import React, { createContext, useContext, useState, useCallback } from "react";

interface ShareModalContextType {
  activeModalId: string | null;
  openModal: (id: string) => void;
  closeModal: () => void;
}

const ShareModalContext = createContext<ShareModalContextType | undefined>(
  undefined
);

export function ShareModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const openModal = useCallback((id: string) => {
    setActiveModalId(id);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModalId(null);
  }, []);

  return (
    <ShareModalContext.Provider
      value={{ activeModalId, openModal, closeModal }}
    >
      {children}
    </ShareModalContext.Provider>
  );
}

export function useShareModal(id: string) {
  const context = useContext(ShareModalContext);
  if (!context) {
    throw new Error("useShareModal must be used within ShareModalProvider");
  }

  return {
    isOpen: context.activeModalId === id,
    open: () => context.openModal(id),
    close: context.closeModal,
  };
}
