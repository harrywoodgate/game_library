import App from "./App"
import Login from "./components/login/Login"
import Signup from "./components/signup/Signup"

const routes = [
    {
        path: "/",
        element: <App />
    },
    {
        path: "login",
        element: <Login />
    },
    {
        path: "signup",
        element: <Signup />
    }
]

export default routes