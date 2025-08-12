import ContentDisplay from "@/components/ContentDisplay";

export default function Page({ params: { contentId } }) {
  return <ContentDisplay id={contentId} />;
}
