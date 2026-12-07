import HomeContent from "../components/HomeContent";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle("Fauzi Adi Saputra — Flutter & Mobile App Developer");
  return <HomeContent />;
}
