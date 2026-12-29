import { request, items } from "./item.service";
export const dashboard = () =>
  Promise.all([request("/dashboard"), items.list()]);
