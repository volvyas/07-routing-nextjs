import { redirect } from "next/navigation";

// /notes has no list of its own: the list lives under the tag filter routes.
export default function NotesPage() {
  redirect("/notes/filter/all");
}
