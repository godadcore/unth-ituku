import { defineArrayMember, defineField, defineType } from "sanity";

const person = defineArrayMember({
  type: "object",
  name: "person",
  fields: [
    defineField({ name: "role", type: "string", title: "Role" }),
    defineField({ name: "name", type: "string", title: "Name" }),
  ],
});

export const schemaTypes = [
  defineType({
    name: "unthSettings",
    title: "Hospital settings",
    type: "document",
    fields: [
      defineField({ name: "name", type: "string", title: "Hospital name" }),
      defineField({ name: "shortName", type: "string", title: "Short name" }),
      defineField({ name: "place", type: "string", title: "Place" }),
      defineField({ name: "motto", type: "string", title: "Motto" }),
      defineField({ name: "phoneDisplay", type: "string", title: "Phone" }),
      defineField({ name: "phoneHref", type: "string", title: "Phone link" }),
      defineField({ name: "email", type: "string", title: "Email" }),
      defineField({ name: "altEmail", type: "string", title: "Second email" }),
      defineField({ name: "address", type: "string", title: "Address" }),
      defineField({ name: "road", type: "string", title: "Road" }),
      defineField({ name: "welcomeFilmId", type: "string", title: "Welcome video id" }),
      defineField({ name: "welcomeFilmTitle", type: "string", title: "Welcome video title" }),
      defineField({ name: "storyFilmId", type: "string", title: "Story video id" }),
      defineField({ name: "storyFilmTitle", type: "string", title: "Story video title" }),
      defineField({ name: "foundationFilmSrc", type: "string", title: "Foundation video address" }),
      defineField({ name: "foundationFilmTitle", type: "string", title: "Foundation video title" }),
      defineField({
        name: "publishedFacts",
        title: "Published facts",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            fields: [
              defineField({ name: "value", type: "string" }),
              defineField({ name: "label", type: "string" }),
            ],
          }),
        ],
      }),
      defineField({
        name: "careSteps",
        title: "Visit steps",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            fields: [
              defineField({ name: "step", type: "string" }),
              defineField({ name: "title", type: "string" }),
              defineField({ name: "copy", type: "text" }),
            ],
          }),
        ],
      }),
      defineField({
        name: "gallery",
        title: "Gallery",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            fields: [
              defineField({ name: "src", type: "string", title: "Image path" }),
              defineField({ name: "alt", type: "string" }),
              defineField({ name: "label", type: "string" }),
            ],
          }),
        ],
      }),
      defineField({ name: "leaders", title: "Leadership", type: "array", of: [person] }),
      defineField({ name: "expandedManagement", title: "Management team", type: "array", of: [person] }),
      defineField({ name: "departmentHeads", title: "Heads of department", type: "array", of: [person] }),
      defineField({
        name: "adminUnits",
        title: "Administration units",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            fields: [
              defineField({ name: "title", type: "string" }),
              defineField({ name: "copy", type: "text" }),
            ],
          }),
        ],
      }),
      defineField({ name: "values", title: "Core values", type: "array", of: [defineArrayMember({ type: "string" })] }),
      defineField({ name: "patientRights", title: "Patient rights", type: "array", of: [defineArrayMember({ type: "string" })] }),
      defineField({ name: "departments", title: "Departments", type: "array", of: [defineArrayMember({ type: "string" })] }),
    ],
  }),
  defineType({
    name: "unthService",
    title: "Service",
    type: "document",
    fields: [
      defineField({ name: "order", type: "number", title: "Order" }),
      defineField({ name: "name", type: "string", title: "Name" }),
      defineField({ name: "slug", type: "slug", title: "Slug", options: { source: "name" } }),
      defineField({ name: "kicker", type: "string", title: "Kicker" }),
      defineField({ name: "summary", type: "text", title: "Summary" }),
      defineField({ name: "image", type: "string", title: "Image path" }),
      defineField({ name: "imageAlt", type: "string", title: "Image description" }),
      defineField({
        name: "facts",
        title: "Facts",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            fields: [
              defineField({ name: "label", type: "string" }),
              defineField({ name: "value", type: "string" }),
            ],
          }),
        ],
      }),
      defineField({
        name: "sections",
        title: "Sections",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            fields: [
              defineField({ name: "title", type: "string" }),
              defineField({ name: "copy", type: "text" }),
              defineField({ name: "items", type: "array", of: [defineArrayMember({ type: "string" })] }),
            ],
          }),
        ],
      }),
    ],
  }),
  defineType({
    name: "unthNews",
    title: "News",
    type: "document",
    fields: [
      defineField({ name: "order", type: "number", title: "Order" }),
      defineField({ name: "date", type: "string", title: "Date" }),
      defineField({ name: "title", type: "string", title: "Title" }),
      defineField({ name: "copy", type: "text", title: "Note" }),
      defineField({ name: "href", type: "url", title: "Hospital link" }),
    ],
  }),
  defineType({
    name: "unthSchool",
    title: "School",
    type: "document",
    fields: [
      defineField({ name: "order", type: "number", title: "Order" }),
      defineField({ name: "name", type: "string", title: "Name" }),
      defineField({ name: "copy", type: "text", title: "Note" }),
    ],
  }),
];
