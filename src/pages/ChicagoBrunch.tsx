import ChicagoMenuPage from "@/components/chicago/ChicagoMenuPage";
import { CHICAGO_MENU_PAGES } from "@/lib/chicago/menus";

export default function ChicagoBrunch() {
  return <ChicagoMenuPage page={CHICAGO_MENU_PAGES.brunch} source="brunch_page" />;
}
