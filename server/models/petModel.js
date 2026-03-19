// A helper for generating unique IDs
let id = 1;
const getId = () => id++;
let currentId = 1;
// TODO: Create an in-memory "database" array with 2-3 starter pets.
// Each pet should have an id (from getId) and a name.
const pets = [
  { id: getId(), name: "One" },
  { id: getId(), name: "Two" },
  { id: getId(), name: "Three" },
];


// TODO: Create a new pet and add it to the array. Return the new pet.
module.exports.create = (name) => {
//const create(name) {
  const newPet = {
    id: getId(),
    name,
  };
  pets.push(newPet);
  return newPet;
}




// TODO: Return a copy of all pets.
module.exports.list = () => {
//const list() {
  return pets;
}


// TODO: Find and return a single pet by its ID.
module.exports.find = (id) => {
//const find(id) {
  return pets.find((pet) => pet.id === id);
}


// TODO: Update the name of a pet. Return the updated pet,
// or null if not found.
module.exports.update = (id, newName) => {
//const update(id, name) {
  const pet = find(id);
  if (!pet) return null;

  pet.name = name;
  return pet;
}



// TODO: Remove a pet from the array. Return the deleted pet,
// or null if not found.
module.exports.destroy = (id) => {
//const destroy(id) {
  const index = pets.findIndex((pet) => pet.id === id);
  if (index === -1) return null;

}


  const deleted = pets.splice(index, 1)[0];
  return deleted;


module.exports = {
  create,
  list,
  find,
  update,
  destroy,
};













// Delete

