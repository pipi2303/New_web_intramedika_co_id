"use client";

import { X } from "lucide-react";
import { useModal } from "@/components/ModalProvider";
import { useLang } from "@/lib/i18n";

export default function PlatformCloseButton({ compact = false }: { compact?: boolean }) {
  const { closeModal } = useModal();
  const { t } = useLang();
  const position = compact ? "right-1 top-1" : "right-4 top-4 md:right-5 md:top-5";
  return (
    <button
      type="button"
      onClick={closeModal}
      aria-label={t("Tutup")}
      className={"absolute z-20 grid h-11 w-11 place-items-center rounded-full text-g9 outline-none group " + position}
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-green-100 transition-colors group-hover:bg-[#16a316] group-hover:text-white group-focus-visible:ring-2 group-focus-visible:ring-green-500">
        <X size={16} aria-hidden="true" />
      </span>
    </button>
  );
}
