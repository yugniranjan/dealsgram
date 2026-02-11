import { ImageUrlPrefix } from "./Constant";

export function withImagePrefix(path: string) {
  return `${ImageUrlPrefix}${path}`;
}
