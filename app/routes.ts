import { type RouteConfig, route, index, prefix, layout } from '@react-router/dev/routes';

export default [
  // Auth routes with auth layout
  layout('./layout/auth/index.tsx', [
    layout('./routers/authRouter/index.tsx', [
      route('login', './pages/login/index.tsx'),
      route('signup', './pages/signup/index.tsx'),
      route('forgot-password', './pages/forgotPassword/index.tsx'),
      route('reset-link', './pages/resetLink/index.tsx'),
    ]),
    route('users/password/edit', './pages/resetPassword/index.tsx'),
    layout('./routers/onboardingRouter/index.tsx', [route('signup-detail', './pages/signupDetail/index.tsx')]),
  ]),

  // Protected routes with ProtectedLayout
  layout('./layout/main/index.tsx', [
    layout('./routers/protectedRouter/index.tsx', [
      index('./pages/index/index.tsx'),
      ...prefix('shipments', [
        index('./pages/shipments/index.tsx'),
        route('new', './pages/shipments/new.tsx'),
        route(':id', './pages/shipments/edit.tsx'),
      ]),
      ...prefix('rates', [
        index('./pages/rates/index.tsx'),
        // route("new", "./pages/rates/new.tsx"),
        // route(":id", "./pages/rates/edit.tsx"),
      ]),
      ...prefix('settings', [
        index('./pages/settings/index.tsx'),
        route('account', './pages/settings/Account/Index.tsx'),
        route('general', './pages/settings/General/Index.tsx'),
        route('payment', './pages/settings/payment/Index.tsx'),
        route('integrations', './pages/settings/Integrations/Index.tsx'),
        route('integrations/connect/:id', './pages/settings/integrations/Connect.tsx'),
        route('integrations/edit/:id', './pages/settings/integrations/Edit.tsx'),
        route('integrations/import/:id', './pages/settings/integrations/Import.tsx'),
      ]),
    ]),
  ]),
] satisfies RouteConfig;
