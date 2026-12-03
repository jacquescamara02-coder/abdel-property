import { queryOptions } from "@tanstack/react-query";
import { getAdminProperties, getPublishedProperties, getPublishedProperty } from "./properties.functions";

export const publishedPropertiesQuery = () => queryOptions({
  queryKey: ["properties", "published"],
  queryFn: () => getPublishedProperties(),
  staleTime: 60_000,
});

export const publishedPropertyQuery = (id: string) => queryOptions({
  queryKey: ["properties", "published", id],
  queryFn: () => getPublishedProperty({ data: { id } }),
  staleTime: 60_000,
});

export const adminPropertiesQuery = () => queryOptions({
  queryKey: ["properties", "admin"],
  queryFn: () => getAdminProperties(),
  staleTime: 15_000,
});
