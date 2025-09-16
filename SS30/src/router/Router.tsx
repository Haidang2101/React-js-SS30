import { createBrowserRouter } from "react-router-dom";
import Layout from "../component/Layout";
import TodoList from "../component/TodoList";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <TodoList filter="all" />,   
      },    
      {
        path: "completed",
        element: <TodoList filter="completed" />,
      },
      {
        path: "active",
        element: <TodoList filter="active" />,
      },
    ],
  },        
]);