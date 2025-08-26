"use client";

import { useToast } from "./utils/useToast";
import { ToastContainer } from "./Toast";

export default function ToastContainerWrapper() {
  const { toasts } = useToast();
  return <ToastContainer toasts={toasts} />;
}
