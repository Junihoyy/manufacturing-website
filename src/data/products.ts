// Data contoh (fiktif) untuk kebutuhan demo.
export type Product = {
  name: string;
  category: "Machined Parts" | "Tooling" | "Fabrication" | "Assemblies";
  image: string;
  material: string;
  tolerance: string;
  use: string;
};

export const products: Product[] = [
  { name: "Precision Shaft", category: "Machined Parts", image: "/images/product-shaft.png", material: "AISI 4140", tolerance: "±0.01 mm", use: "Power transmission" },
  { name: "Gear Housing", category: "Machined Parts", image: "/images/product-gear-housing.png", material: "Aluminium 6061", tolerance: "±0.02 mm", use: "Automotive drivetrain" },
  { name: "Flange Coupling", category: "Machined Parts", image: "/images/product-flange.png", material: "SS 304", tolerance: "±0.02 mm", use: "Piping and pumps" },
  { name: "Jig & Fixture", category: "Tooling", image: "/images/product-jig.png", material: "S45C", tolerance: "±0.015 mm", use: "Assembly lines" },
  { name: "Press Die Set", category: "Tooling", image: "/images/product-die.png", material: "SKD11", tolerance: "±0.01 mm", use: "Sheet metal stamping" },
  { name: "Mounting Bracket", category: "Fabrication", image: "/images/product-bracket.png", material: "SS400", tolerance: "±0.2 mm", use: "Equipment mounting" },
  { name: "Machine Base Frame", category: "Fabrication", image: "/images/product-frame.png", material: "SS400", tolerance: "±0.5 mm", use: "Industrial machinery" },
  { name: "Roller Assembly", category: "Assemblies", image: "/images/product-roller.png", material: "S45C, SS 304", tolerance: "±0.05 mm", use: "Conveyor systems" },
];
