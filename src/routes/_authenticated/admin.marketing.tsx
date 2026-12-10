import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/module-page";
import { AdminMarketing } from "@/components/admin-marketing";
import { pageHead } from "@/lib/educalex-content";
import { pages } from "@/lib/educalex-sitemap";

const page = pages["/admin/marketing"];
export const Route = createFileRoute("/_authenticated/admin/marketing")({ head: () => pageHead(page.title, page.description), component: () => <ModulePage path="/admin/marketing" showItems={false}><AdminMarketing /></ModulePage> });
