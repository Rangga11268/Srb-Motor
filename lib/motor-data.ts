import { yamahaMotors } from "./data/yamaha";
import { hondaMotors } from "./data/honda";

export interface MotorSpec {
  id: string;
  name: string;
  brand: "HONDA" | "YAMAHA";
  price: string;
  image: string;
  category: string;
  description: string; // The "155cc • VVA..." short text
  specifications: { label: string; value: string }[];
  tag?: string; // For "POPULAR", "NEW DROP" etc.
  colorImages?: { [colorName: string]: string };
}

export const motors: MotorSpec[] = [...yamahaMotors, ...hondaMotors];
