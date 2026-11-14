import { redirect } from "next/navigation";

type Props = { params: Promise<{ courseId: string }> };

/** Preserve old catalog URLs after v2 IA (/academy/courses/...). */
export default async function LegacyAcademyCourseRedirect({ params }: Props) {
  const { courseId } = await params;
  redirect(`/academy/courses/${courseId}`);
}
