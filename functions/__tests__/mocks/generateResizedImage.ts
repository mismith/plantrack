export const mockGenerateResizedImage = () => {
  const fn = require("../../src/resize").generateResizedImage;
  return (data) => fn.run({ data });
};
