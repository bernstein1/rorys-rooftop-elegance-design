import ChicagoMenuPage from "@/components/chicago/ChicagoMenuPage";
import { CHICAGO_MENU_PAGES } from "@/lib/chicago/menus";

export default function ChicagoMenu() {
  return <ChicagoMenuPage page={CHICAGO_MENU_PAGES.menu} source="menu_page" />;
}
