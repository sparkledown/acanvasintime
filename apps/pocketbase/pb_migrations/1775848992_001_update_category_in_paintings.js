/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("paintings");
  const field = collection.fields.getByName("category");
  field.values = ["Dance Forms", "Spiritual", "Others", "People", "Nature", "Sports"];
  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("paintings");
  const field = collection.fields.getByName("category");
  field.values = ["Abstract", "Dance Forms", "Spiritual", "Others", "People", "Nature", "Sports"];
  return app.save(collection);
})