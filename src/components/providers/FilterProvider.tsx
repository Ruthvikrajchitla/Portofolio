"use client";

import React, { createContext, useContext, useState } from "react";

interface FilterContextValue {
  selectedSkill: string | null;
  setSelectedSkill: (skill: string | null) => void;
}

const FilterContext = createContext<FilterContextValue>({
  selectedSkill: null,
  setSelectedSkill: () => {},
});

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <FilterContext.Provider value={{ selectedSkill, setSelectedSkill }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useProjectFilter() {
  return useContext(FilterContext);
}
