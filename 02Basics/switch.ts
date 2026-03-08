type Shape = "circle" | "square" | "triangle";

function getShape(shape: Shape) {
  switch (shape) {
    case "circle":
      return "Circle selected";

    case "square":
      return "Square selected";

    case "triangle":
      return "Triangle selected";

    default:
      const check: never = shape;
      return check;
  }
}