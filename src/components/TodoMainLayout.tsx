import { Outlet } from "@tanstack/react-router"

function TodoMainLayout() {
  return (
    <>
      <div>TodoMainLayout</div>
      <Outlet />
    </>
  )
}

export default TodoMainLayout