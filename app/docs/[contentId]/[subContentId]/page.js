import ContentDisplay from "@/components/ContentDisplay";

export default function Page({ params: { subContentId } }) {
  return <ContentDisplay id={subContentId} />;
}
