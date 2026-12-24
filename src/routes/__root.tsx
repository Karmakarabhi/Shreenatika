import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { BackToTop } from "../components/layout/BackToTop";
import { Toaster } from "../components/ui/sonner";

/** Apps that show link previews only accept a full address for the picture. */
const previewImage = "https://shreenatika.vercel.app/link-preview.jpg";
const previewImageAlt =
  "Shreenatika by Muktashree Sinha, with a classical dancer in white and gold on a black stage";

function NotFoundComponent() {
  return (
    <main className="mx-auto max-w-6xl px-gutter pb-section pt-36 md:pb-section-lg md:pt-44">
      <h1 className="display-serif text-[48px] text-primary sm:text-[72px]">Page not found</h1>
      <p className="mt-6 max-w-[40ch] text-lg leading-relaxed">
        This page does not exist, or it has moved.
      </p>
      <Link to="/" className="text-link mt-8 inline-block text-primary">
        Go to the home page
      </Link>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="mx-auto max-w-6xl px-gutter pb-section pt-36 md:pb-section-lg md:pt-44">
      <h1 className="display-serif text-[48px] text-primary sm:text-[72px]">
        This page did not load
      </h1>
      <p className="mt-6 max-w-[40ch] text-lg leading-relaxed">
        Something went wrong. Try again, or go back to the home page.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-8">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="h-14 rounded-full bg-primary px-8 font-medium text-primary-foreground transition-colors hover:bg-burgundy-deep"
        >
          Try again
        </button>
        <a href="/" className="text-link text-primary">
          Go to the home page
        </a>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Shreenatika | Muktashree Sinha, classical dancer and teacher" },
      {
        name: "description",
        content:
          "Muktashree Sinha is an Indian classical dancer and teacher. Learn Manipuri, Bharatanatyam and Rabindra Nritya with her, in person in Silchar or online.",
      },
      {
        property: "og:title",
        content: "Shreenatika | Muktashree Sinha, classical dancer and teacher",
      },
      {
        property: "og:description",
        content:
          "Learn Manipuri, Bharatanatyam and Rabindra Nritya with Muktashree Sinha, in Silchar or online.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: previewImage },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: previewImageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Shreenatika | Muktashree Sinha, classical dancer and teacher",
      },
      {
        name: "twitter:description",
        content:
          "Learn Manipuri, Bharatanatyam and Rabindra Nritya with Muktashree Sinha, in Silchar or online.",
      },
      { name: "twitter:image", content: previewImage },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300..700&family=EB+Garamond:ital,wght@0,400..600;1,400..600&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="antialiased selection:bg-blush selection:text-primary">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navbar />
        <div className="flex-1">
          <Outlet />
        </div>
        <Footer />
        <BackToTop />
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}
