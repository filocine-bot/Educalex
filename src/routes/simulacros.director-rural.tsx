import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/module-page";
import { pageHead } from "@/lib/educalex-content";
import { pages } from "@/lib/educalex-sitemap";
import { PracticeExam } from "@/components/practice-exam";
import { ExamBoard } from "@/components/exam-board";

const page = pages["/simulacros/director-rural"];
export const Route = createFileRoute("/simulacros/director-rural")({ head: () => pageHead(page.title, page.description), component: () => <ModulePage path="/simulacros/director-rural" showItems={false} tight noticeAtEnd><ExamBoard key="director-rural" profile="rector" cargo="director-rural" timed={<PracticeExam key="director-rural" profile="rector" cargo="director-rural" />} /></ModulePage> });
