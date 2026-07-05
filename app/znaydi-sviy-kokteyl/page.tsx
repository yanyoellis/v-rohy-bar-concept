import type { Metadata } from "next";
import CocktailFinderExperience from "@/components/CocktailFinderExperience";

export const metadata: Metadata = {
  title: "Знайди свій коктейль — V Rohy",
  description: "Дозволь цифрам обрати одну з 81 пляшки V Rohy.",
};

export default function FindYourCocktailPage() {
  return <CocktailFinderExperience />;
}
