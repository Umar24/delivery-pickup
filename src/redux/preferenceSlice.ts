import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PreferenceState {
  type: string | null;
  address?: string;
  carDesc?: string;
  date?: string;
}

const initialState: PreferenceState = {
  type: null,
};

const preferenceSlice = createSlice({
  name: 'preference',
  initialState,
  reducers: {
    setPreference: (state, action: PayloadAction<PreferenceState>) => {
      return { ...state, ...action.payload };
    },
    clearPreference: () => initialState,
  },
});

export const { setPreference, clearPreference } = preferenceSlice.actions;
export default preferenceSlice.reducer;
