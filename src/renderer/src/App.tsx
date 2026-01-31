import { RouterProvider } from "react-router-dom"
import router from "./router/Routes"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "react-hot-toast"

const queryClient = new QueryClient()

function App(): React.JSX.Element {

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="bottom-right"/>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

export default App
