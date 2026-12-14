import { NavLink } from "react-router-dom";

const routes = [
    { path: "/", name: "Home" },
    { path: "/create-recipe", name: "Create Recipe" }
]

function Navbar() {
    return (
        <nav>
            {routes.map((route, index) => (
                <NavLink
                    key={index}
                    to={route.path}
                    style={({ isActive }) => ({
                        color: isActive ? "#ffffff" : "#0f6cc9"
                    })}
                >
                    {route.name}
                </NavLink>
            ))}
        </nav>
    );
}

export default Navbar;