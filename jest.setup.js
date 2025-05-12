require('@testing-library/jest-dom');

// Mock the entire PrimeReact base component module
jest.mock('primereact/componentbase/componentbase.cjs.js', () => ({
  ...jest.requireActual('primereact/componentbase/componentbase.cjs.js'),
  useHandleStyle: () => {},
  useStyle: () => {},
  loadBaseStyle: () => {},
  loadStyle: () => {},
  loadCommonStyle: () => {}
}));

// Mock CSS modules
jest.mock('*.css', () => ({}));
jest.mock('*.scss', () => ({}));
jest.mock('*.sass', () => ({}));
jest.mock('*.less', () => ({}));

// Mock PrimeReact CSS imports
jest.mock('primereact/resources/themes/lara-light-indigo/theme.css', () => ({}));
jest.mock('primereact/resources/primereact.min.css', () => ({}));
jest.mock('primeicons/primeicons.css', () => ({}));
