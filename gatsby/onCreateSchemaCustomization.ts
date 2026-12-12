import type { CreateSchemaCustomizationArgs } from "gatsby";

interface SchemaArgs {
	actions: Pick<CreateSchemaCustomizationArgs["actions"], "createTypes">;
}

export default function onCreateSchemaCustomization({ actions: { createTypes } }: SchemaArgs) {
	return createTypes(`
    type SitePage implements Node @dontInfer {
      path: String!
    }

    type MarkdownRemark implements Node {
      hero: File @link(from: "fields.hero")
    }
  `);
}
