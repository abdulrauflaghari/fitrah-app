import { useParams } from "react-router-dom";
import CourseDetailView from "@/views/CourseDetailView";

export default function CourseDetailPage() {
  const { slug } = useParams();
  return <CourseDetailView slug={slug} />;
}