import Layout from "@/components/Layout";
import { Toaster } from "@/components/ui/sonner";
import AppLimits from "@/pages/AppLimits";
import Dashboard from "@/pages/Dashboard";
import FocusSchedule from "@/pages/FocusSchedule";
import Mindfulness from "@/pages/Mindfulness";
import WebsiteBlocker from "@/pages/WebsiteBlocker";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const queryClient = new QueryClient();

const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <Layout>
        <Outlet />
      </Layout>
      <Toaster />
    </QueryClientProvider>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Dashboard,
});
const appLimitsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/app-limits",
  component: AppLimits,
});
const blockerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blocker",
  component: WebsiteBlocker,
});
const scheduleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/schedule",
  component: FocusSchedule,
});
const mindfulnessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mindfulness",
  component: Mindfulness,
});

const routeTree = rootRoute.addChildren([
  dashboardRoute,
  appLimitsRoute,
  blockerRoute,
  scheduleRoute,
  mindfulnessRoute,
]);

const router = createRouter({ routeTree });

export default function App() {
  return <RouterProvider router={router} />;
}
