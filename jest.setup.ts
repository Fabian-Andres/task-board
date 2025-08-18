import "@testing-library/jest-dom"

// Mock dayjs
jest.mock("dayjs", () => {
  const originalDayjs = jest.requireActual("dayjs")
  return {
    __esModule: true,
    default: originalDayjs,
    ...originalDayjs,
  }
})

// Mock React Router
jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => jest.fn(),
  useLocation: () => ({
    pathname: "/test",
    search: "",
    hash: "",
    state: null,
    key: "test",
  }),
}))

// Global test helpers
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}))

// Mock window.matchMedia
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})
