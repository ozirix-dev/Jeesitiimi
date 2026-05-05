import { createBrowserRouter, type RouteObject } from "react-router-dom";
import { RootLayout } from "@/app/layouts/RootLayout";
import { ArticlePage } from "@/features/articles/ArticlePage";
import { ArticlesPage } from "@/features/articles/ArticlesPage";
import { HomePage } from "@/features/home/HomePage";
import { AboutPage, ContactPage, PrivacyPage, ServicePathPage } from "@/features/pages/PlaceholderPages";
import { SearchPage } from "@/features/search/SearchPage";
import { NotFoundPage } from "@/features/system/NotFoundPage";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "articles",
        children: [
          { index: true, element: <ArticlesPage /> },
          { path: ":slug", element: <ArticlePage /> },
        ],
      },
      {
        path: "search",
        element: <SearchPage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "contact",
        element: <ContactPage />,
      },
      {
        path: "miten-apu-etenee",
        element: <ServicePathPage />,
      },
      {
        path: "tietosuoja",
        element: <PrivacyPage />,
      },
      {
        path: "404",
        element: <NotFoundPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
