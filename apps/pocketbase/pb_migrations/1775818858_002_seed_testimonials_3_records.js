/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("testimonials");

  const record0 = new Record(collection);
    record0.set("collector_name", "Rajesh Kumar");
    record0.set("testimonial_text", "Princy's work transformed my living space. The spiritual depth and technical mastery are unparalleled. A true collector's piece.");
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
    record1.set("collector_name", "Anjali Menon");
    record1.set("testimonial_text", "I was captivated by the Kathakali series. Each brushstroke tells a story. Highly recommend for serious art collectors.");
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
    record2.set("collector_name", "Vikram Singh");
    record2.set("testimonial_text", "Commissioning a custom piece was a seamless experience. Princy understood my vision perfectly and delivered beyond expectations.");
  try {
    app.save(record2);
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