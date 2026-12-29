import { Fold } from "@/components/fold";
import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/module-page";
import { DirectorRuralHome } from "@/components/director-rural-home";
import { StudyTopics } from "@/components/study-topics";
import { pageHead } from "@/lib/educalex-content";
import { pages } from "@/lib/educalex-sitemap";
import { CompetitionReferences } from "@/components/competition-references";

const page = pages["/concursos/director-rural"];
export const Route = createFileRoute("/concursos/director-rural")({ head: () => pageHead(page.title, page.description), component: () => <ModulePage path="/concursos/director-rural" compact showItems={false} noticeAtEnd><DirectorRuralHome /><Fold title="Temas de estudio"><StudyTopics path="/concursos/director-rural" /></Fold><Fold title="Referentes y fuentes oficiales"><CompetitionReferences profile="rector" /></Fold></ModulePage> });
