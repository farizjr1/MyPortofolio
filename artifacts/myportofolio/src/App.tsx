import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { initAuth } from "@/lib/auth";

// Layouts
import PublicLayout from "@/components/layout/PublicLayout";

// Public Pages
// Home is the landing page, so it stays in the initial bundle. Every other
// route is code-split and only downloaded when the visitor navigates to it.
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

const About = lazy(() => import("@/pages/About"));
const Portfolio = lazy(() => import("@/pages/Portfolio"));
const Contact = lazy(() => import("@/pages/Contact"));
const CvPage = lazy(() => import("@/pages/Cv"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));

// Auth Pages
const Login = lazy(() => import("@/pages/auth/Login"));
const Register = lazy(() => import("@/pages/auth/Register"));
const ForgotPassword = lazy(() => import("@/pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("@/pages/auth/ResetPassword"));
const VerifyEmail = lazy(() => import("@/pages/auth/VerifyEmail"));

// Admin layout and pages (pulls in heavy deps such as @react-pdf/renderer
// via CvGenerator, so none of it belongs in the public initial bundle)
const AdminLayout = lazy(() => import("@/components/layout/AdminLayout"));
const Dashboard = lazy(() => import("@/pages/admin/Dashboard"));
const PortfolioList = lazy(() => import("@/pages/admin/PortfolioList"));
const ContentManager = lazy(() => import("@/pages/admin/Content"));
const ProfileEditor = lazy(() => import("@/pages/admin/ProfileEditor"));
const CvManager = lazy(() => import("@/pages/admin/CvManager"));
const CvGenerator = lazy(() => import("@/pages/admin/CvGenerator"));

initAuth();
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Matches the Skeleton loading pattern already used inside the pages.
function PageFallback() {
  return (
    <div className="container max-w-5xl mx-auto py-12 px-4 space-y-6" aria-busy="true">
      <Skeleton className="h-12 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-[400px] rounded-xl" />
    </div>
  );
}

function PublicRoutes() {
  return (
    <PublicLayout>
      <Suspense fallback={<PageFallback />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/portfolio" component={Portfolio} />
          <Route path="/contact" component={Contact} />
          <Route path="/cv" component={CvPage} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:id" component={BlogPost} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </PublicLayout>
  );
}

function AdminRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <AdminLayout>
        <Suspense fallback={<PageFallback />}>
          <Switch>
            <Route path="/admin" component={Dashboard} />
            <Route path="/admin/portfolio" component={PortfolioList} />
            <Route path="/admin/content" component={ContentManager} />
            <Route path="/admin/profile" component={ProfileEditor} />
            <Route path="/admin/cv" component={CvManager} />
            <Route path="/admin/cv/new" component={CvGenerator} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </AdminLayout>
    </Suspense>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Switch>
        <Route path="/flutceadmin" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/forgot-password" component={ForgotPassword} />
        <Route path="/reset-password" component={ResetPassword} />
        <Route path="/verify-email" component={VerifyEmail} />

        <Route path="/admin/*" component={AdminRoutes} />
        <Route path="/admin" component={AdminRoutes} />

        {/* Fallback to public routes */}
        <Route path="/*" component={PublicRoutes} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
