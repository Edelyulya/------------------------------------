import { createBrowserRouter } from "react-router";
import { WorkoutVariant1 } from "./components/WorkoutVariant1";
import { WorkoutVariant2 } from "./components/WorkoutVariant2";
import { WorkoutVariant3 } from "./components/WorkoutVariant3";
import { WorkoutVariant4 } from "./components/WorkoutVariant4";
import { VariantSelector } from "./components/VariantSelector";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: VariantSelector,
  },
  {
    path: "/variant1",
    Component: WorkoutVariant1,
  },
  {
    path: "/variant2",
    Component: WorkoutVariant2,
  },
  {
    path: "/variant3",
    Component: WorkoutVariant3,
  },
  {
    path: "/variant4",
    Component: WorkoutVariant4,
  },
]);
