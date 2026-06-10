/**
 * Census Model (MongoDB / Mongoose)
 * ---------------------------------
 * Defines the schema for a single Census record stored in MongoDB.
 *
 * Application flow:
 *   1. The Angular client sends JSON to the Express REST API.
 *   2. Express route handlers call Mongoose methods on this model.
 *   3. Mongoose validates data against this schema and persists it to MongoDB.
 *
 * Fields match the exam requirements for Create/Update operations.
 * The list view displays a subset: year, censusTakerName, numPeopleInHousehold,
 * householdAddress.state, and householdAddress.city.
 */
const mongoose = require('mongoose');

const householdAddressSchema = new mongoose.Schema({
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true }
}, { _id: false });

const censusSchema = new mongoose.Schema({
  year: { type: Number, required: true },
  censusTakerName: { type: String, required: true },
  numPeopleInHousehold: { type: Number, required: true, min: 1 },
  householdAddress: { type: householdAddressSchema, required: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('Census', censusSchema);
