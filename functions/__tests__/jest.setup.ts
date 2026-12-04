import { mockGenerateResizedImage } from "./mocks/generateResizedImage";

global.config = () => require("../src/resize/config").default;
global.deleteImage = () => require("../src/resize/config").deleteImage;
global.mockGenerateResizedImage = mockGenerateResizedImage;
