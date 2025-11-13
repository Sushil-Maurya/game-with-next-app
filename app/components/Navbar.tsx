import React from 'react'
import { useTheme } from './ThemeProvider'
const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <nav
        style={{
          backgroundColor: "var(--bg-color)",
          color: "var(--text)",
          borderBottom: "1px solid var(--light-border)",
        }}
        // className="w-full flex items-center justify-between px-8 py-4"
        className="sticky top-0 left-0 w-full flex items-center justify-between px-8 h-14 z-50"
      >
        <h1 className="text-xl font-bold">MyApp</h1>
        <div className="flex gap-3">
          <button className="btn" onClick={toggleTheme}>
            {theme === "light" ? "Switch to Dark" : "Switch to Light"}
          </button>
          <button
            className="btn"
            style={{
              backgroundColor: "var(--text)",
              color: "var(--bg-color)",
            }}
            onClick={() => alert("Logged out!")}
          >
            Logout
          </button>
        </div>
      </nav>
  )
}

export default Navbar