export function parseHash() {
  const hash = location.hash.replace(/^#\/?/, "") || "home";
  const [route, param] = hash.split("/");
  return { route, param };
}

export function navigate(route) {
  location.hash = "#/" + route;
}
