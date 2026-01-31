import Todo from "../pages/Todo";
import Base from "../layouts/Base";
import Home from "../pages/Home";
import { createHashRouter } from "react-router-dom";

const router = createHashRouter([
    {
        path: "/",
        element: <Base />,
        children: [
            {
                index: true,
                element:<Home/>
            },
            {
                path: ":todoDate",
                element:<Todo/>
            }
        ]
    }
])


export default router