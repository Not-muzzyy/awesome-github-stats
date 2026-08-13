const octicons = require('@primer/octicons');
console.log(Object.keys(octicons));
if (octicons.star) {
  console.log(Object.keys(octicons.star));
  console.log(octicons.star.toSVG());
}
