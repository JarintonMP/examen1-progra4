import {
  createRouter,
  createRoute,
  createRootRoute,
  Outlet,
} from '@tanstack/react-router'

import Home from '../pages/Home'
import CarParts from '../pages/CarParts'

const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
})

const carPartsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/repuestos',
  component: CarParts,
})

const routeTree = rootRoute.addChildren([
  homeRoute,
  carPartsRoute,
])

export const router = createRouter({ routeTree })
export default router