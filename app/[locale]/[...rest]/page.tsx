import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; rest: string[] }> };

export default async function CatchAll({ params }: Props) {
  await params;
  notFound();
}
