import { create, type StoreApi, type UseBoundStore } from "zustand";
import type { GraphUiState } from "../_types/graph";

export const useGraphUi: UseBoundStore<StoreApi<GraphUiState>> = create<GraphUiState>()((set) => ({
  selectedId: null,
  hiddenTypes: [],
  relationKind: "ALL",
  setSelected: (id) => set({ selectedId: id }),
  toggleType: (type) =>
    set((state) => ({
      hiddenTypes: state.hiddenTypes.includes(type)
        ? state.hiddenTypes.filter((item) => item !== type)
        : [...state.hiddenTypes, type]
    })),
  setRelationKind: (kind) => set({ relationKind: kind }),
  resetFilters: () => set({ hiddenTypes: [], relationKind: "ALL" })
}));
