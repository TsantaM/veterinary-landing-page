import { create } from "zustand";


type HeaderHeightState = {
    headerHeight: number,
    setHeaderHeight: (height: number) => void;
}

export const useHeaderHeigth = create<HeaderHeightState> () (
    ((set) => ({
    headerHeight : 0,
    setHeaderHeight: (height: number) => {
        set({ headerHeight: height });
    },
}))
)