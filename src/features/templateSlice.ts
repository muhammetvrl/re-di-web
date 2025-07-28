import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Question {
  id: number;
  text: string;
  type: 'yesno' | 'rating' | 'checkbox' | 'text';
  required: boolean;
}
export interface Theme {
  id: number;
  title: string;
  questions: Question[];
}
export interface Template {
  id: number;
  title: string;
  themes: Theme[];
}

interface TemplateState {
  templates: Template[];
}

const initialState: TemplateState = {
  templates: [],
};

const templateSlice = createSlice({
  name: 'template',
  initialState,
  reducers: {
    publishTemplate: (state, action: PayloadAction<Omit<Template, 'id'>>) => {
      const newId = state.templates.length ? Math.max(...state.templates.map((t) => t.id)) + 1 : 1;
      state.templates.push({ id: newId, ...action.payload });
    },
    // Optionally add more reducers (e.g., removeTemplate, updateTemplate)
  },
});

export const { publishTemplate } = templateSlice.actions;
export default templateSlice.reducer;
