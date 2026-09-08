"use client";

import { useEffect, useState } from "react";
import { fetchContactSettings } from "./contactSettings";
import type { ContactSettings } from "./types";

export function useContactSettings(fallback: ContactSettings) {
  const [settings, setSettings] = useState<ContactSettings>(fallback);

  useEffect(() => {
    fetchContactSettings().then((data) => {
      if (data) setSettings(data);
    });
  }, []);

  return settings;
}
