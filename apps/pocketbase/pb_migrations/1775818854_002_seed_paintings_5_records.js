/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("paintings");

  const record0 = new Record(collection);
    record0.set("title", "Ethereal Whispers");
    record0.set("category", "Abstract");
    record0.set("price", 45000);
    record0.set("dimensions", "36x48 inches");
    record0.set("medium", "Acrylic on Canvas");
    record0.set("story", "A meditation on color and form, exploring the intersection of emotion and abstraction");
    record0.set("status", "available");
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.set("title", "Serenity Within");
    record1.set("category", "Spiritual");
    record1.set("price", 55000);
    record1.set("dimensions", "40x50 inches");
    record1.set("medium", "Oil on Canvas");
    record1.set("story", "Capturing the essence of inner peace and spiritual awakening");
    record1.set("status", "available");
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record2 = new Record(collection);
    record2.set("title", "Kathakali Dreams");
    record2.set("category", "Kerala Dance Forms");
    record2.set("price", 65000);
    record2.set("dimensions", "48x60 inches");
    record2.set("medium", "Mixed Media");
    record2.set("story", "Celebrating the grace and tradition of Kathakali classical dance");
    record2.set("status", "available");
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record3 = new Record(collection);
    record3.set("title", "Cosmic Harmony");
    record3.set("category", "Abstract");
    record3.set("price", 50000);
    record3.set("dimensions", "42x54 inches");
    record3.set("medium", "Acrylic on Canvas");
    record3.set("story", "An exploration of universal balance and interconnectedness");
    record3.set("status", "available");
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record4 = new Record(collection);
    record4.set("title", "Mohiniyattam Grace");
    record4.set("category", "Kerala Dance Forms");
    record4.set("price", 60000);
    record4.set("dimensions", "44x56 inches");
    record4.set("medium", "Oil on Canvas");
    record4.set("story", "The fluid elegance of Mohiniyattam dance immortalized in paint");
    record4.set("status", "sold");
  try {
    app.save(record4);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})