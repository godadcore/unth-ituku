import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schema";

export default defineConfig({
  name: "unth",
  title: "UNTH website concept",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("UNTH")
          .items([
            S.listItem()
              .title("Hospital settings")
              .id("unthSettings")
              .child(S.document().schemaType("unthSettings").documentId("unthSettings")),
            S.documentTypeListItem("unthService").title("Services"),
            S.documentTypeListItem("unthNews").title("News"),
            S.documentTypeListItem("unthSchool").title("Schools"),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: { types: schemaTypes },
});
